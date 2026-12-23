"use client";

import { ArrowUpRight } from "lucide-react";
import Image from "next/image";
import React from "react";

import { SectionHeader } from "@/components/ui/section-header";

interface LabelArtist {
  name: string;
  image: string;
  yandexMusicUrl: string;
}

// База артистов: заполняй ссылки на Яндекс Музыку и пути к фото
const ARTISTS: LabelArtist[] = [
  {
    name: "Yasan",
    image: "/images/label/artists/yasan.jpg",
    yandexMusicUrl: "#",
  },
  {
    name: "Kasper",
    image: "/images/label/artists/kasper.jpg",
    yandexMusicUrl: "#",
  },
  {
    name: "DENSLASH",
    image: "/images/label/artists/denslash.jpg",
    yandexMusicUrl: "#",
  },
  {
    name: "Ваня Сэл",
    image: "/images/label/artists/vanya-sel.jpeg",
    yandexMusicUrl: "#",
  },
  {
    name: "Миха Пью",
    image: "/images/label/artists/miha-pyu.jpeg",
    yandexMusicUrl: "#",
  },
  {
    name: "Goodwin",
    image: "/images/label/artists/goodwin.jpg",
    yandexMusicUrl: "#",
  },
  {
    name: "Пэл",
    image: "/images/label/artists/pel.jpg",
    yandexMusicUrl: "#",
  },
  {
    name: "Герои Комиксов",
    image: "/images/label/artists/geroi-komiksov.jpg",
    yandexMusicUrl: "#",
  },
];

export const LabelArtists: React.FC = () => {
  return (
    <section
      id="artists"
      className="relative w-full bg-black text-white py-20 sm:py-28 border-t border-neutral-900"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader title="Артисты лейбла" />

        {/* Сетка артистов: 2 колонки на мобилках, 3 на планшетах, 4 на десктопе */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6 mt-12">
          {ARTISTS.map((artist, idx) => (
            <a
              key={idx}
              href={artist.yandexMusicUrl}
              target={artist.yandexMusicUrl !== "#" ? "_blank" : undefined}
              rel="noopener noreferrer"
              className="group relative flex flex-col justify-end aspect-[3/4] bg-neutral-950 border border-neutral-900 hover:border-neutral-700 transition-all duration-300 overflow-hidden"
            >
              {/* Фотография в оригинальных цветах */}
              <Image
                src={artist.image}
                alt={artist.name}
                fill
                sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
                className="object-cover object-center group-hover:scale-105 transition-transform duration-500 ease-out"
              />

              {/* Градиент снизу для читаемости текста */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/95 via-black/30 to-transparent pointer-events-none" />

              {/* Имя артиста и стрелка перехода */}
              <div className="relative z-10 p-4 sm:p-5 flex items-end justify-between gap-2">
                <span className="text-sm sm:text-base md:text-lg font-bold tracking-tight text-white group-hover:text-[#f4b339] transition-colors leading-snug">
                  {artist.name}
                </span>

                <div className="w-7 h-7 shrink-0 rounded-full bg-white/10 group-hover:bg-[#f4b339] group-hover:text-black text-white flex items-center justify-center transition-all duration-300">
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </div>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
};