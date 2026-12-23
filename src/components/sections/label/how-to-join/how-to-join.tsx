"use client";

import Image from "next/image";
import React from "react";

import { SquareButton } from "@/components/ui/square-button";

const REQUIREMENTS = [
  "Пару слов о себе, своём жанре и видении проекта",
  "Демозаписи или уже выпущенные треки (ссылки на Яндекс Диск, Облако, Soundcloud)",
  "Ссылки на активные соцсети и паблики",
];

export const HowToJoin: React.FC = () => {
  return (
    <section
      id="how-to-join"
      className="relative w-full bg-[#0a0a0a] text-white py-16 sm:py-24 lg:py-28 border-t border-neutral-900"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">

          {/* Текстовая колонка: адаптивное центрирование на мобилках/планшетах и левый край на десктопе */}
          <div className="col-span-1 lg:col-span-7 flex flex-col justify-center">
            <div className="w-full max-w-xl mx-auto lg:mx-0 text-left">
              <h2 className="font-unbounded text-3xl sm:text-4xl lg:text-5xl font-black tracking-tight mb-6 text-white text-left">
                Как попасть на наш лейбл?
              </h2>

              <p className="text-sm sm:text-base font-light text-neutral-300 leading-relaxed mb-8">
                Мы всегда открыты к работе с яркими и самобытными музыкантами. Слушаем
                все присланные демозаписи. Чтобы продюсеры могли быстрее оценить материал,
                прикрепите к заявке:
              </p>

              {/* Список требований */}
              <div className="space-y-4 mb-8">
                {REQUIREMENTS.map((item, index) => (
                  <div key={index} className="flex items-start gap-4">
                    <span className="text-xs font-mono pt-1 shrink-0 text-[#f4b339]">
                      0{index + 1}
                    </span>
                    <p className="text-sm sm:text-base font-light text-neutral-200 leading-relaxed">
                      {item}
                    </p>
                  </div>
                ))}
              </div>

              <p className="text-xs sm:text-sm font-light text-neutral-400 mb-8">
                Чем подробнее рассказ о проекте — тем выше шанс получить предложение о подписании релиза.
              </p>

              <div className="w-full sm:w-fit">
                <SquareButton href="/demos" variant="outline">
                  ОТПРАВИТЬ ДЕМО
                </SquareButton>
              </div>
            </div>
          </div>

          {/* Фотография: строго скрыта до десктопа (lg), на десктопе держит сетку */}
          <div className="hidden lg:block lg:col-span-5 relative w-full aspect-[4/5] bg-black border border-neutral-900 overflow-hidden">
            <Image
              src="/images/label/team-studio.jpg"
              alt="Команда лейбла ICON MUSIC"
              fill
              sizes="(max-width: 1280px) 40vw, 500px"
              className="object-cover object-center"
            />
          </div>

        </div>
      </div>
    </section>
  );
};