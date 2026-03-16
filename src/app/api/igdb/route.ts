import { NextResponse } from "next/server";

let cachedToken: string | null = null;
let tokenExpiry = 0;

async function getAccessToken(): Promise<string> {
  if (cachedToken && Date.now() < tokenExpiry) {
    return cachedToken;
  }

  const res = await fetch("https://id.twitch.tv/oauth2/token", {
    method: "POST",
    headers: { "Content-Type": "application/x-www-form-urlencoded" },
    body: new URLSearchParams({
      client_id: process.env.TWITCH_CLIENT_ID!,
      client_secret: process.env.TWITCH_CLIENT_SECRET!,
      grant_type: "client_credentials",
    }),
  });

  if (!res.ok) {
    throw new Error(`Token request failed: ${res.status}`);
  }

  const data = await res.json();
  cachedToken = data.access_token;
  tokenExpiry = Date.now() + data.expires_in * 1000 - 60000;
  return cachedToken!;
}

async function fetchFromIGDB(endpoint: string, body: string) {
  const token = await getAccessToken();
  const res = await fetch(`https://api.igdb.com/v4/${endpoint}`, {
    method: "POST",
    headers: {
      "Client-ID": process.env.TWITCH_CLIENT_ID!,
      Authorization: `Bearer ${token}`,
      "Content-Type": "text/plain",
    },
    body,
  });

  if (!res.ok) {
    throw new Error(`IGDB API error: ${res.status}`);
  }

  return res.json();
}

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const action = searchParams.get("action") || "popular";
  const search = searchParams.get("search") || "";
  const limit = searchParams.get("limit") || "50";

  try {
    if (action === "search" && search) {
      const games = await fetchFromIGDB(
        "games",
        `search "${search}";
        fields name,summary,rating,total_rating,total_rating_count,
               genres.name,platforms.name,involved_companies.company.name,
               involved_companies.developer,
               cover.image_id,first_release_date,
               themes.name,game_modes.name;
        limit ${limit};`
      );
      return NextResponse.json(games);
    }

    // Default: fetch popular/highly rated games
    const games = await fetchFromIGDB(
      "games",
      `fields name,summary,rating,total_rating,total_rating_count,
              genres.name,platforms.name,involved_companies.company.name,
              involved_companies.developer,
              cover.image_id,first_release_date,
              themes.name,game_modes.name;
      where total_rating_count > 100 & total_rating > 70 & cover != null;
      sort total_rating desc;
      limit ${limit};`
    );

    return NextResponse.json(games);
  } catch (error) {
    console.error("IGDB API error:", error);
    return NextResponse.json(
      { error: "Failed to fetch from IGDB" },
      { status: 500 }
    );
  }
}
