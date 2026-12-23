"use client";

import { motion, AnimatePresence } from "framer-motion";
import { X } from "lucide-react";
import React, { useEffect } from "react";

interface BusinessVideoModalProps {
  isOpen: boolean;
  onClose: () => void;
  videoId: string;
}

export const BusinessVideoModal: React.FC<BusinessVideoModalProps> = ({
                                                                        isOpen,
                                                                        onClose,
                                                                        videoId,
                                                                      }) => {
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };

    if (isOpen) {
      document.body.style.overflow = "hidden";
      window.addEventListener("keydown", handleKeyDown);
    }

    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen, onClose]);

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 md:p-8">
          {/* Фон / Бэкдроп */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/90 backdrop-blur-md"
          />

          {/*
            Динамический контейнер 9:16:
            - Занимает 85% высоты экрана (85dvh с учетом мобильных панелей)
            - aspect-[9/16] сам вычисляет идеальную ширину
            - max-w-[calc(100vw-2rem)] гарантирует, что на узких экранах окно не вылезет за рамки
          */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.96 }}
            transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="relative z-10 h-[85dvh] max-h-[900px] w-auto aspect-[9/16] max-w-[calc(100vw-2rem)] bg-black border border-neutral-800 shadow-2xl overflow-hidden"
          >
            <button
              onClick={onClose}
              type="button"
              aria-label="Закрыть"
              className="absolute top-3 right-3 z-20 p-2 rounded-full bg-black/70 text-neutral-300 hover:text-white hover:bg-black transition-colors"
            >
              <X className="w-5 h-5" />
            </button>

            <iframe
              src={`https://www.youtube.com/embed/${videoId}?autoplay=1&rel=0&modestbranding=1&playsinline=1`}
              title="Презентация ICON MUSIC"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
              className="w-full h-full border-0"
            />
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};