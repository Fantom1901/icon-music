"use client";

import { motion, type Variants } from "framer-motion";
import React, { useState } from "react";

import { SectionHeader } from "@/components/ui/section-header";

import { TrackItem } from "./track-item";

import type { Track } from "@/types/portfolio";

const TRACKS_DATA: Track[] = [
  {
    id: "kasper-nevynosimo",
    artist: "Kasper",
    title: "Невыносимо",
    duration: "2:48",
    yandexMusicUrl: "https://music.yandex.ru/track/128186361",
  },
  {
    id: "yasan-plen",
    artist: "Yasan",
    title: "Плен",
    duration: "2:34",
    yandexMusicUrl: "https://music.yandex.ru/track/110030127",
  },
  {
    id: "keepa-tnf",
    artist: "Keep’a",
    title: "TNF",
    duration: "2:15",
    yandexMusicUrl: "https://music.yandex.ru/track/119296206",
  },
  {
    id: "your-daddy-privychka",
    artist: "Your Daddy",
    title: "Привычка",
    duration: "2:52",
    yandexMusicUrl: "https://music.yandex.ru/track/107515946",
  },
  {
    id: "wize-pust",
    artist: "WIZE",
    title: "Пусть",
    duration: "3:01",
    yandexMusicUrl: "https://music.yandex.ru/track/122058148",
  },
  {
    id: "your-daddy-retrogradnaya",
    artist: "Your Daddy",
    title: "Ретроградная",
    duration: "2:20",
    yandexMusicUrl: "https://music.yandex.ru/track/119868751",
  },
  {
    id: "denslash-nad-moey-lunoy",
    artist: "DENSLASH",
    title: "Над моей луной",
    duration: "3:12",
    yandexMusicUrl: "https://music.yandex.ru/track/93195252",
  },
  {
    id: "eva-star-moya-zvezda",
    artist: "Eva Star",
    title: "Моя звезда",
    duration: "2:40",
    yandexMusicUrl: "https://music.yandex.ru/track/115831406",
  },
];

const containerVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.06,
    },
  },
};

export const PortfolioSection: React.FC = () => {
  const [activeTrackId, setActiveTrackId] = useState<string | null>(null);

  const handleTogglePlay = (id: string) => {
    setActiveTrackId((prev) => (prev === id ? null : id));
  };

  return (
    <section className="relative w-full bg-black py-20 sm:py-28 px-4 sm:px-6 lg:px-8 border-t border-neutral-900">
      <div className="max-w-7xl mx-auto">
        <SectionHeader
          tag="Портфолио"
          title="Наши работы"
        />

        {/* Сетка треков 2x4 */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
          className="grid grid-cols-1 lg:grid-cols-2 gap-3 sm:gap-4"
        >
          {TRACKS_DATA.map((track, index) => (
            <TrackItem
              key={track.id}
              track={track}
              index={index}
              isPlaying={activeTrackId === track.id}
              onTogglePlay={handleTogglePlay}
            />
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default PortfolioSection;