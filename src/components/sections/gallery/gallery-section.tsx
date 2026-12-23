"use client";

import React from "react";

import { SectionHeader } from "@/components/ui/section-header";

import { GalleryCard } from "./gallery-card";

interface GalleryItem {
  id: string;
  title: string;
  category: string;
  src: string;
  alt: string;
  className: string;
  objectPosition?: string;
}

const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: "control-room",
    title: "Главная аппаратная",
    category: "Control Room A",
    src: "/images/gallery/studia-zvukozapisi-vladivostok-apparatnaya-icon-music.jpg",
    alt: "Главная аппаратная и контрольная комната студии звукозаписи ICON MUSIC во Владивостоке",
    className: "h-[300px] sm:h-[400px] lg:h-auto lg:col-span-7 lg:row-span-2 lg:min-h-[580px]",
  },
  {
    id: "vocal-booth",
    title: "Вокальная комната",
    category: "Acoustic Booth",
    src: "/images/gallery/vokalnaya-komnata-ton-zal-vladivostok-icon-music.jpg",
    alt: "Акустически подготовленная вокальная кабина для записи голоса в студии ICON MUSIC",
    className: "h-[300px] sm:h-[400px] lg:h-auto lg:col-span-5 lg:min-h-[280px]",
  },
  {
    id: "instruments",
    title: "Инструментальный корнер",
    category: "Gear & Instruments",
    src: "/images/gallery/gitary-i-oborudovanie-dlya-zapisi-vladivostok-icon-music.jpg",
    alt: "Парк музыкальных инструментов и гитарная стойка студии звукозаписи ICON MUSIC Владивосток",
    className: "h-[300px] sm:h-[400px] lg:h-auto lg:col-span-5 lg:min-h-[280px]",
  },
  {
    id: "live-session",
    title: "Пространство звукозаписи",
    category: "Live Room & Lounge",
    src: "/images/gallery/sessiya-zapisi-treka-s-gitaroy-vladivostok-icon-music.jpg",
    alt: "Запись акустической гитары и сессия в лаундж-пространстве ICON MUSIC Владивосток",
    className: "h-[300px] sm:h-[400px] lg:h-auto lg:col-span-12 lg:min-h-[460px]",
    objectPosition: "center 55%",
  },
];

export const GallerySection: React.FC = () => {
  return (
    <section className="relative w-full bg-black py-20 sm:py-28 px-4 sm:px-6 lg:px-8 border-t border-neutral-900">
      <div className="max-w-7xl mx-auto">
        <SectionHeader
          tag="Атмосфера"
          title="Студийное пространство"
        />

        {/* Bento Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 sm:gap-6">
          {GALLERY_ITEMS.map((item) => (
            <GalleryCard
              key={item.id}
              title={item.title}
              category={item.category}
              src={item.src}
              alt={item.alt}
              className={item.className}
              // priority={item.priority}
              objectPosition={item.objectPosition}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default GallerySection;