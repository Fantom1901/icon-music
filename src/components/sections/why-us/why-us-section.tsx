"use client";

import { motion, type Variants } from "framer-motion";
import Image from "next/image";
import React from "react";

import { SectionHeader } from "@/components/ui/section-header";

import { WhyUsCard, type WhyUsCardProps } from "./why-us-card";

const ADVANTAGES: WhyUsCardProps[] = [
  {
    id: "01",
    title: "Оборудование",
    description:
      "Мы работаем на профессиональном оборудовании топового уровня, что позволяет нам достичь качества мирового стандарта звукозаписи.",
  },
  {
    id: "02",
    title: "Атмосфера",
    description:
      "Интерьер нашей студии создан в уютном домашнем стиле, что часто подчеркивают наши гости. У нас ты будешь чувствовать себя максимально комфортно.",
  },
  {
    id: "03",
    title: "Команда",
    description:
      "Наша команда — это не просто звукоинженеры. В первую очередь это талантливые музыканты и артисты, которые любят и знают свое дело.",
  },
  {
    id: "04",
    title: "Индивидуальный подход",
    description:
      "Опытный ты артист или только начинаешь свой путь — мы поможем на всех этапах работы и поспособствуем максимальной продуктивности.",
  },
];

const containerVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.08,
    },
  },
};

export const WhyUsSection: React.FC = () => {
  return (
    <section className="relative w-full bg-[#0a0a0a] py-16 sm:py-20 lg:py-28 px-4 sm:px-6 lg:px-8 border-t border-neutral-900">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
          {/* Контентная колонка: на телефонах и планшетах занимает 100% ширины */}
          <div className="w-full lg:col-span-7 flex flex-col justify-between">
            <div>
              <SectionHeader
                tag="Стандарты"
                title="Почему мы?"
                align="left"
                className="mb-5 sm:mb-6"
              />

              <motion.div
                variants={containerVariants}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: "-50px" }}
                className="grid grid-cols-1 sm:grid-cols-2 gap-3.5"
              >
                {ADVANTAGES.map((item) => (
                  <WhyUsCard key={item.id} {...item} />
                ))}
              </motion.div>
            </div>

            {/* Финальный слоган студии */}
            <div className="mt-6 sm:mt-8 border-l-2 border-[#f4b339] pl-4 py-0.5 text-neutral-400 text-sm sm:text-base font-light leading-relaxed">
              Мы долго можем перечислять наши преимущества.
              <span className="block text-white font-medium">
                Но лучше прийти и услышать всё самому.
              </span>
            </div>
          </div>

          {/* Фотография: отображается строго начиная с десктопа (lg:block) */}
          <div className="hidden lg:block lg:col-span-5 relative w-full h-full min-h-[460px] bg-neutral-950 border border-neutral-900 overflow-hidden">
            <Image
              src="/images/why-us/vocalist-studio-recording.jpg"
              alt="Запись вокала в студии ICON MUSIC Владивосток"
              fill
              sizes="(max-width: 1024px) 0px, 40vw"
              className="object-cover object-center filter grayscale-[20%] contrast-[1.05]"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0a] via-transparent to-transparent opacity-80 pointer-events-none" />
            <div className="absolute inset-0 bg-gradient-to-r from-[#0a0a0a]/30 via-transparent to-transparent pointer-events-none" />
          </div>
        </div>
      </div>
    </section>
  );
};

export default WhyUsSection;