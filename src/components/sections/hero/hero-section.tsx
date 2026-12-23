"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import React from "react";

import { SquareButton } from "@/components/ui/square-button";

export const HeroSection: React.FC = () => {
  return (
    <section className="relative min-h-[calc(100vh-5rem)] flex flex-col justify-between items-center overflow-hidden bg-black px-4 sm:px-6 py-12 sm:py-16">
      {/* 1. Студийный бэкграунд */}
      <div className="absolute inset-0 z-0 pointer-events-none select-none">
        <Image
          src="/images/hero/hero.webp"
          alt="Студия звукозаписи ICON MUSIC Владивосток"
          fill
          priority
          sizes="100vw"
          className="object-cover object-center opacity-40 brightness-75 contrast-125"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/90 via-black/40 to-black" />
      </div>

      <div className="w-full h-4" />

      {/* 2. Контент */}
      <div className="relative z-10 max-w-5xl mx-auto flex flex-col items-center text-center">
        <motion.span
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-2xl sm:text-4xl md:text-5xl lg:text-6xl font-medium tracking-tight text-white mb-2 sm:mb-4"
        >
          Студия звукозаписи Владивосток
        </motion.span>

        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="font-unbounded text-4xl sm:text-6xl md:text-7xl lg:text-8xl font-black tracking-wider text-white uppercase mb-6 sm:mb-8"
        >
          ICON MUSIC
        </motion.h1>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="text-neutral-300 text-sm sm:text-base md:text-lg max-w-2xl font-light leading-relaxed mb-10 sm:mb-12 px-2"
        >
          Это креативное пространство для артистов, музыкантов и творческих людей.
          <br className="hidden sm:inline" /> Мы воплощаем любые твои творческие идеи в реальность.
        </motion.p>

        {/* 3. Кнопки с единым компонентом */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="flex flex-col sm:flex-row items-center gap-3 sm:gap-4 w-full sm:w-auto"
        >
          <SquareButton href="https://n751134.yclients.com/" variant="primary" >
            ЗАПИСАТЬСЯ ОНЛАЙН
          </SquareButton>

          <SquareButton href="/demos" variant="outline">
            ОТПРАВИТЬ ДЕМО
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
          href="/#about"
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