"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import React from "react";

import { SquareButton } from "@/components/ui/square-button";

export const TrackHero: React.FC = () => {
  return (
    <section className="relative min-h-[calc(100vh-5rem)] flex flex-col justify-between items-center overflow-hidden bg-black px-4 sm:px-6 py-12 sm:py-16">
      {/* 1. Фон: студия видна четко, но синева мягко приглушена */}
      <div className="absolute inset-0 z-0 pointer-events-none select-none">
        <Image
          src="/images/track/hero.webp"
          alt="Создание трека под ключ ICON MUSIC"
          fill
          priority
          className="object-cover object-center opacity-65 contrast-110 brightness-90 saturate-50"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/80 via-black/25 to-black" />
      </div>

      <div className="w-full h-4" />

      {/* 2. Контент */}
      <div className="relative z-10 max-w-4xl mx-auto flex flex-col items-center text-center">
        <motion.span
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-xs sm:text-sm font-mono uppercase tracking-widest text-[#f4b339] mb-4"
        >
          Полный цикл продакшна
        </motion.span>

        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="font-unbounded text-4xl sm:text-6xl md:text-7xl lg:text-8xl font-black tracking-tight text-white uppercase mb-6 sm:mb-8"
        >
          Трек под ключ
        </motion.h1>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="text-neutral-300 text-sm sm:text-base md:text-lg max-w-2xl font-light leading-relaxed mb-10 sm:mb-12 px-2"
        >
          Создание авторской песни с нуля под ваш голос и стиль. От текста и бита
          до студийной записи, тюнинга, сведения и передачи всех исключительных прав.
        </motion.p>

        {/* 3. Кнопка по дизайн-системе */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="flex items-center justify-center w-full sm:w-auto"
        >
          <SquareButton href="#features" variant="primary">
            ОБСУДИТЬ ПРОЕКТ
          </SquareButton>
        </motion.div>
      </div>

      {/* 4. Стрелка вниз */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.6, duration: 0.8 }}
        className="relative z-10 pt-8"
      >
        <motion.a
          href="#features"
          animate={{ y: [0, 6, 0] }}
          transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
          className="text-neutral-400 hover:text-white transition-colors p-2 inline-block"
          aria-label="Листать вниз"
        >
          <svg
            className="w-6 h-6 stroke-current stroke-2"
            fill="none"
            viewBox="0 0 24 24"
          >
            <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
          </svg>
        </motion.a>
      </motion.div>
    </section>
  );
};