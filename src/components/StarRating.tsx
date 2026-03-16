"use client";

import { useState } from "react";
import { Star } from "lucide-react";

interface StarRatingProps {
  rating: number;
  size?: "sm" | "md" | "lg";
  interactive?: boolean;
  onChange?: (rating: number) => void;
}

export default function StarRating({ rating, size = "md", interactive = false, onChange }: StarRatingProps) {
  const [hover, setHover] = useState(0);

  const sizeMap = { sm: "w-4 h-4", md: "w-5 h-5", lg: "w-8 h-8" };
  const gapMap = { sm: "gap-0.5", md: "gap-0.5", lg: "gap-1" };

  return (
    <div className={`flex items-center ${gapMap[size]}`}>
      {[1, 2, 3, 4, 5].map((star) => {
        const active = (interactive ? hover || rating : rating) >= star;
        return (
          <button
            key={star}
            type="button"
            disabled={!interactive}
            className={`${interactive ? "cursor-pointer hover:scale-110" : "cursor-default"} transition-transform`}
            onMouseEnter={() => interactive && setHover(star)}
            onMouseLeave={() => interactive && setHover(0)}
            onClick={() => interactive && onChange?.(star)}
          >
            <Star
              className={`${sizeMap[size]} ${
                active
                  ? "fill-[#ff6b2b] text-[#ff6b2b]"
                  : "fill-[#2a2a2a] text-[#2a2a2a]"
              } transition-colors`}
            />
          </button>
        );
      })}
    </div>
  );
}
