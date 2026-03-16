"use client";

interface DnaChartProps {
  genres: { name: string; percent: number }[];
}

const barColors = [
  "bg-[#ff6b2b]",
  "bg-[#ff8f5e]",
  "bg-[#ffb088]",
  "bg-[#ffd0b5]",
  "bg-[#ffe0cc]",
];

const trackColors = [
  "bg-[#ff6b2b]/10",
  "bg-[#ff8f5e]/10",
  "bg-[#ffb088]/10",
  "bg-[#ffd0b5]/10",
  "bg-[#ffe0cc]/10",
];

export default function DnaChart({ genres }: DnaChartProps) {
  return (
    <div className="space-y-3">
      {genres.map((genre, i) => (
        <div key={genre.name}>
          <div className="flex items-center justify-between mb-1.5">
            <span className="text-sm font-medium text-[#ccc]">{genre.name}</span>
            <span className="text-xs text-[#888] font-mono">{genre.percent}%</span>
          </div>
          <div className={`h-2 ${trackColors[i % trackColors.length]} rounded-full overflow-hidden`}>
            <div
              className={`h-full ${barColors[i % barColors.length]} rounded-full transition-all duration-1000 ease-out`}
              style={{ width: `${genre.percent}%` }}
            />
          </div>
        </div>
      ))}
    </div>
  );
}
