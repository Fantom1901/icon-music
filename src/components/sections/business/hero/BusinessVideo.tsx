"use client";

import React, { useState } from "react";
import { Play, ExternalLink } from "lucide-react";

interface BusinessVideoProps {
  videoId: string;
}

export const BusinessVideo: React.FC<BusinessVideoProps> = ({ videoId }) => {
  const [hasError, setHasError] = useState(false);

  return (
    <div className="relative w-full max-w-[320px] sm:max-w-[360px] aspect-[9/16] bg-[#101010] border border-neutral-900 overflow-hidden">
      {!hasError ? (
        <iframe
          src={`https://www.youtube.com/embed/${videoId}?rel=0&modestbranding=1&playsinline=1`}
          title="Презентация ICON MUSIC"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
          loading="lazy"
          onError={() => setHasError(true)}
          className="w-full h-full border-0"
        />
      ) : (
        <div className="w-full h-full flex flex-col items-center justify-center p-6 text-center bg-[#0d0d0d]">
          <div className="w-12 h-12 rounded-full bg-neutral-900 flex items-center justify-center text-neutral-400 mb-4">
            <Play className="w-5 h-5 ml-0.5" />
          </div>
          <p className="text-sm font-medium text-white mb-2">Видео недоступно</p>
          <p className="text-xs text-neutral-500 mb-6">
            Не удалось загрузить плеер. Возможно, соединение блокируется сетью.
          </p>
          <a
            href={`https://youtube.com/shorts/${videoId}`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-4 py-2 bg-neutral-900 hover:bg-neutral-800 text-xs font-mono text-neutral-300 border border-neutral-800 transition-colors"
          >
            <span>Смотреть на YouTube</span>
            <ExternalLink className="w-3.5 h-3.5" />
          </a>
        </div>
      )}
    </div>
  );
};