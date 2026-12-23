"use client";

import { Quote } from "lucide-react";
import Image from "next/image";
import React from "react";

import { Card } from "@/components/ui/card";

import type { Review } from "@/types/review";

interface ReviewCardProps {
  review: Review;
}

export const ReviewCard: React.FC<ReviewCardProps> = ({ review }) => {
  return (
    <Card className="flex flex-col justify-between p-6 sm:p-7">
      <div>
        {/* Шапка отзыва: Аватарка + Инфо об авторе + Кавычка */}
        <div className="flex items-start justify-between gap-4 mb-5">
          <div className="flex items-center gap-3.5 min-w-0">
            <div className="relative w-11 h-11 shrink-0 overflow-hidden rounded-full border border-neutral-800 bg-neutral-900">
              <Image
                src={review.avatar}
                alt={review.name}
                fill
                sizes="44px"
                className="object-cover"
              />
            </div>

            <div className="flex flex-col min-w-0">
              <h3 className="font-unbounded text-base font-bold text-white tracking-tight truncate">
                {review.name}
              </h3>
              <p className="text-xs text-neutral-400 font-light truncate">
                {review.role}
              </p>
            </div>
          </div>

          <Quote className="w-5 h-5 text-neutral-700 shrink-0 rotate-180" />
        </div>

        {/* Текст отзыва */}
        <p className="text-xs sm:text-sm text-neutral-300 font-light leading-relaxed">
          «{review.text}»
        </p>
      </div>

      {/* Бейдж статуса/охватов, если есть */}
      {review.badge && (
        <div className="mt-5 pt-4 border-t border-neutral-900/80 flex items-center">
          <span className="text-[11px] font-mono tracking-wider text-[#f4b339] bg-[#f4b339]/10 px-2.5 py-1">
            {review.badge}
          </span>
        </div>
      )}
    </Card>
  );
};

export default ReviewCard;