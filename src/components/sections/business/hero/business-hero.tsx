"use client";

import { motion } from "framer-motion";
import { Play } from "lucide-react";
import dynamic from "next/dynamic";
import React, { useState } from "react";

import { SquareButton } from "@/components/ui/square-button";

import { BusinessClients } from "./business-clients";
import { BusinessVideo } from "./business-video";

const BusinessVideoModal = dynamic(
  () =>
    import("./business-video-modal").then((module) => module.BusinessVideoModal),
  { ssr: false }
);

const VIDEO_ID = "nv3mP7MA5Z0";

export const BusinessHero: React.FC = () => {
  const [isModalOpen, setIsModalOpen] = useState<boolean>(false);
  const [hasOpenedModal, setHasOpenedModal] = useState<boolean>(false);

  const handleOpenModal = (): void => {
    setHasOpenedModal(true);
    setIsModalOpen(true);
  };

  const handleScrollToContact = (e: React.MouseEvent) => {
    e.preventDefault();
    const target = document.getElementById("contact");
    if (target) {
      target.scrollIntoView({ behavior: "smooth", block: "start" });
      window.history.pushState(null, "", "#contact");
    }
  };

  return (
    <section className="bg-black text-white pt-24 pb-16 sm:pt-32 sm:pb-24 border-b border-neutral-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">

          {/* Текстовый оффер */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7 flex flex-col justify-center"
          >
            <h1 className="font-unbounded text-3xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-white mb-6">
              Мы знаем, как должен звучать ваш бизнес
            </h1>

            <p className="text-sm sm:text-base text-neutral-400 font-light leading-relaxed max-w-xl mb-10">
              От официальных гимнов международных фестивалей до рекламных саундтреков
              для ТВ, кинотеатров и медиапространств. Полный цикл продакшна под задачи бренда.
            </p>

            {/* Блок кнопок */}
            <div className="flex flex-wrap items-center gap-4 mb-12">
              <div className="w-fit" onClick={handleScrollToContact}>
                <SquareButton href="#contact" variant="outline">
                  ОБСУДИТЬ ПРОЕКТ
                </SquareButton>
              </div>

              <button
                type="button"
                onClick={handleOpenModal}
                className="lg:hidden inline-flex items-center gap-2.5 px-5 py-3 text-xs font-mono tracking-wider text-neutral-300 border border-neutral-800 hover:border-neutral-600 bg-neutral-950 transition-colors"
              >
                <Play className="w-3.5 h-3.5 text-[#f4b339] fill-[#f4b339]" />
                <span>ШОУРИЛ (0:48)</span>
              </button>
            </div>

            <BusinessClients />
          </motion.div>

          {/* Видео: десктоп */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="hidden lg:flex lg:col-span-5 justify-end"
          >
            <BusinessVideo videoId={VIDEO_ID} />
          </motion.div>

        </div>
      </div>

      {hasOpenedModal && (
        <BusinessVideoModal
          isOpen={isModalOpen}
          onClose={() => setIsModalOpen(false)}
          videoId={VIDEO_ID}
        />
      )}
    </section>
  );
};