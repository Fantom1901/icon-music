"use client";

import React from "react";

import { SectionHeader } from "@/components/ui/section-header";

import { CaseCard } from "./case-card";

import type { BusinessCase } from "@/types/business";

const CASES_DATA: BusinessCase[] = [
  {
    client: "Пятёрочка",
    task: "Запись корпоративной песни",
    imageSrc: "/images/clients/pyaterochka.jpg",
  },
  {
    client: "МФК «Бурный»",
    task: "Озвучка автоответчиков ресторанов комплекса",
    imageSrc: "/images/clients/burny.jpg",
  },
  {
    client: "РусГидро",
    task: "Запись и сведение песен для корпоратива",
    imageSrc: "/images/clients/rushydro.jpg",
  },
  {
    client: "ГАЗПРОМ",
    task: "Запись и сведение песен для корпоратива",
    imageSrc: "/images/clients/gazprom.jpg",
  },
  {
    client: "ТЦ «Манера»",
    task: "Написание двух рекламных треков под ключ",
    imageSrc: "/images/clients/manera.jpg",
  },
  {
    client: "Дети Приморья",
    task: "Музыкальное сопровождение и официальный гимн мероприятия",
    imageSrc: "/images/clients/deti-primorya.jpg",
  },
  {
    client: "Автошкола Driving School",
    task: "Написание двух рекламных треков под ключ",
    imageSrc: "/images/clients/driving-school.jpg",
  },
  {
    client: "Сеть отелей RODINA",
    task: "Аранжировка и саунд-дизайн для рекламного ролика",
    imageSrc: "/images/clients/rodina.jpeg",
  },
];

export const BusinessCases: React.FC = () => {
  return (
    <section className="relative w-full bg-black py-20 sm:py-28 px-4 sm:px-6 lg:px-8 border-t border-neutral-900">
      <div className="max-w-7xl mx-auto">
        <SectionHeader title="Нам доверили свой звук" />

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 sm:gap-8">
          {CASES_DATA.map((item) => (
            <CaseCard key={item.client} {...item} />
          ))}
        </div>
      </div>
    </section>
  );
};