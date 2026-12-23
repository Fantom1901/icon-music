"use client";

import { motion, type Variants } from "framer-motion";
import React from "react";

import { SectionHeader } from "@/components/ui/section-header";
import { SquareButton } from "@/components/ui/square-button";

import { PricingItem, type PricingItemProps } from "./pricing-item";

// Пары элементов, которые должны находиться на одной линии
const PRICING_PAIRS: [PricingItemProps, PricingItemProps][] = [
  [
    {
      title: "Запись вокала и инструментов",
      subtitle: "Аренда тон-зала с профессиональным звукоинженером",
      price: "1 500 ₽",
      unit: "/ час",
    },
    {
      title: "Аранжировка / Бит на заказ",
      subtitle: "Эксклюзивный продакшн с передачей полных авторских прав",
      price: "от 8 000 ₽",
    },
  ],
  [
    {
      title: "Запись у ведущего звукоинженера",
      subtitle: "Сессия с главным саунд-продюсером студии",
      price: "2 000 ₽",
      unit: "/ час",
    },
    {
      title: "Трек под ключ",
      subtitle: "Полный цикл: от идеи и текста до готового радиоформата",
      price: "от 45 000 ₽",
    },
  ],
  [
    {
      title: "Сведение и мастеринг",
      subtitle: "Баланс, частотная обработка, тюнинг и финальный мастер",
      price: "от 5 000 ₽",
    },
    {
      title: "Дистрибуция на все площадки",
      subtitle: "Загрузка на стриминги, смартлинк и базовое промо",
      price: "от 1 000 ₽",
    },
  ],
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

export const PricingSection: React.FC = () => {
  return (
    <section className="relative w-full bg-[#0a0a0a] py-20 sm:py-28 px-4 sm:px-6 lg:px-8 border-t border-neutral-900">
      <div className="max-w-7xl mx-auto">
        <SectionHeader
          tag="Стоимость"
          title="Прайс-лист студии"
        />

        {/* Единая сетка: на десктопе пары идут строго в одной строке grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
          className="grid grid-cols-1 lg:grid-cols-2 lg:gap-x-16 mb-16 items-stretch"
        >
          {PRICING_PAIRS.map(([leftItem, rightItem], rowIdx) => (
            <React.Fragment key={rowIdx}>
              <div className="h-full">
                <PricingItem {...leftItem} />
              </div>
              <div className="h-full">
                <PricingItem {...rightItem} />
              </div>
            </React.Fragment>
          ))}
        </motion.div>

        {/* Конверсионный блок */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="flex flex-col sm:flex-row items-center justify-between gap-6 p-6 sm:p-8 bg-[#101010] border border-neutral-900"
        >
          <div className="flex flex-col text-center sm:text-left">
            <h4 className="font-unbounded text-lg font-bold text-white tracking-tight">
              Готов записать трек?
            </h4>
            <p className="text-sm text-neutral-400 font-light mt-1">
              Выбери подходящую дату и удобное время в онлайн-календаре студии.
            </p>
          </div>

          <SquareButton
            href="https://n751134.yclients.com/"
            variant="primary"
            className="w-full sm:w-auto"
          >
            Забронировать время
          </SquareButton>
        </motion.div>
      </div>
    </section>
  );
};

export default PricingSection;