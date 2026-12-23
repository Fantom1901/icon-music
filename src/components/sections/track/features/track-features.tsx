"use client";

import React from "react";

import { Card } from "@/components/ui/card";
import { SectionHeader } from "@/components/ui/section-header";

interface TrackFeature {
  number: string;
  title: string;
  description: string;
}

const FEATURES: TrackFeature[] = [
  {
    number: "01",
    title: "Уникальность",
    description:
      "Пишем трек с нуля под ваши пожелания и тембр. Музыка, текст и мотив полностью оригинальны, а все авторские права официально передаются вам.",
  },
  {
    number: "02",
    title: "Фирменный стиль",
    description:
      "Многолетний опыт продюсеров студии в коммерческой музыке. Мы точно знаем, как сделать звучание плотным, трендовым и готовым к стримингам.",
  },
  {
    number: "03",
    title: "Всё включено",
    description:
      "Полный цикл: от первой гармонии до финального мастеринга. Вам не нужно искать сессионщиков или звукорежиссёра — достаточно просто прийти на запись вокала.",
  },
];

export const TrackFeatures: React.FC = () => {
  return (
    <section
      id="features"
      className="relative w-full bg-[#0a0a0a] text-white py-20 sm:py-28 border-t border-neutral-900 scroll-mt-6"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader title="Формат работы" />

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8 mt-12">
          {FEATURES.map((feat) => (
            <Card key={feat.number} className="p-8 flex flex-col justify-between">
              <div>
                <span className="text-xs font-mono text-[#f4b339] tracking-wider block mb-6">
                  {feat.number}
                </span>
                <h3 className="font-unbounded text-xl font-bold tracking-tight text-white mb-3">
                  {feat.title}
                </h3>
                <p className="text-sm text-neutral-400 font-light leading-relaxed">
                  {feat.description}
                </p>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};