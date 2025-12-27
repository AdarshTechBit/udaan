"use client"

import { Star } from "lucide-react"

interface RatingDisplayProps {
  rating: number
  totalReviews?: number
  size?: "sm" | "md" | "lg"
  showCount?: boolean
}

export function RatingDisplay({ rating, totalReviews = 0, size = "md", showCount = true }: RatingDisplayProps) {
  const starSize = size === "sm" ? "h-3 w-3" : size === "md" ? "h-4 w-4" : "h-5 w-5"
  const textSize = size === "sm" ? "text-xs" : size === "md" ? "text-sm" : "text-base"

  return (
    <div className="flex items-center gap-2">
      <div className="flex items-center gap-1">
        {[1, 2, 3, 4, 5].map((star) => (
          <Star
            key={star}
            className={`${starSize} ${
              star <= Math.round(rating) ? "fill-yellow-500 text-yellow-500" : "fill-gray-200 text-gray-200"
            }`}
          />
        ))}
      </div>
      <span className={`${textSize} font-semibold`}>{rating.toFixed(1)}</span>
      {showCount && totalReviews > 0 && <span className={`${textSize} text-muted-foreground`}>({totalReviews})</span>}
    </div>
  )
}
