"use client";

import { motion, type Variants } from "framer-motion";
import { Play, Pause, ExternalLink } from "lucide-react";
import React from "react";

import type { Track } from "@/types/portfolio";

interface TrackItemProps {
  track: Track;
  index: number;
  isPlaying: boolean;
  onTogglePlay: (id: string) => void;
}

export const trackVariants: Variants = {
  hidden: { opacity: 0, y: 14 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.45,
      ease: [0.16, 1, 0.3, 1],
    },
  },
};

export const TrackItem: React.FC<TrackItemProps> = ({
                                                      track,
                                                      index,
                                                      isPlaying,
                                                      onTogglePlay,
                                                    }) => {
  const formattedIndex = String(index + 1).padStart(2, "0");

  return (
    <motion.div
      variants={trackVariants}
      className={`group relative flex items-center justify-between p-4 sm:p-5 border transition-colors duration-300 ${
        isPlaying
          ? "bg-[#141414] border-[#f4b339]/40"
          : "bg-[#101010] border-neutral-900 hover:border-neutral-800"
      }`}
    >
      <div className="flex items-center gap-4 sm:gap-5 min-w-0 pr-4">
        {/* Кнопка Play/Pause */}
        <button
          type="button"
          onClick={() => onTogglePlay(track.id)}
          aria-label={isPlaying ? "Пауза" : "Воспроизвести"}
          className={`shrink-0 w-10 h-10 flex items-center justify-center transition-colors duration-200 ${
            isPlaying
              ? "bg-[#f4b339] text-black"
              : "bg-neutral-900 text-white hover:bg-[#f4b339] hover:text-black"
          }`}
        >
          {isPlaying ? (
            <Pause className="w-4 h-4 fill-current" />
          ) : (
            <Play className="w-4 h-4 fill-current translate-x-0.5" />
          )}
        </button>

        {/* Номер трека */}
        <span className="hidden sm:inline-block font-mono text-xs text-neutral-600 tracking-wider shrink-0">
          {formattedIndex}
        </span>

        {/* Метаданные трека */}
        <div className="flex flex-col min-w-0">
          <span className="text-sm sm:text-base font-bold text-white truncate tracking-tight">
            {track.title}
          </span>
          <span className="text-xs sm:text-sm text-neutral-400 truncate font-light">
            {track.artist}
          </span>
        </div>
      </div>

      {/* Правая часть: тайминг и ссылка на Яндекс Музыку */}
      <div className="flex items-center gap-4 shrink-0">
        <span className="text-xs sm:text-sm font-mono text-neutral-500">
          {track.duration}
        </span>

        <a
          href={track.yandexMusicUrl}
          target="_blank"
          rel="noopener noreferrer"
          title="Слушать на Яндекс Музыке"
          aria-label={`Слушать ${track.title} на Яндекс Музыке`}
          className="text-neutral-600 hover:text-[#f4b339] transition-colors duration-200 p-1"
        >
          <ExternalLink className="w-4 h-4 stroke-[1.75]" />
        </a>
      </div>

      {/* Индикатор активности трека */}
      {isPlaying && (
        <div className="absolute left-0 top-0 bottom-0 w-[2px] bg-[#f4b339]" />
      )}
    </motion.div>
  );
};

export default TrackItem;