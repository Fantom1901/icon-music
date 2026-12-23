"use client";

import { motion, type Variants } from "framer-motion";
import { Mic, Waves, KeyboardMusic, Disc3 } from "lucide-react";
import React from "react";

import { ServiceCard } from "@/components/sections/services/service-card";
import { SectionHeader } from "@/components/ui/section-header";

import type { BusinessService } from "@/types/business";

const BUSINESS_SERVICES_DATA: BusinessService[] = [
  {
    id: "01",
    title: "Озвучка роликов и автоответчиков",
    description:
      "Озвучка рекламы и автоответчиков профессиональным дикторским голосом под тональность вашего бренда.",
    icon: Mic,
  },
  {
    id: "02",
    title: "Саунд-дизайн",
    description:
      "Саунд-дизайн рекламных роликов, обработка голоса, воссоздание пространства и кинематографичной атмосферы.",
    icon: Waves,
  },
  {
    id: "03",
    title: "Написание аранжировок",
    description:
      "Музыка в любом жанре: джинглы для YouTube, саундтреки для видеоигр, фоновая музыка и темы для кино.",
    icon: KeyboardMusic,
  },
  {
    id: "04",
    title: 'Написание "треков под ключ"',
    description:
      "Подготовка композиции с нуля: от коротких рекламных треков до официального гимна мероприятий всероссийского масштаба.",
    icon: Disc3,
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

export const BusinessServices: React.FC = () => {
  return (
    <section className="relative w-full bg-[#0a0a0a] py-20 sm:py-28 px-4 sm:px-6 lg:px-8 border-t border-neutral-900">
      <div className="max-w-7xl mx-auto">
        <SectionHeader title="Услуги для бизнеса" />

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
          className="grid grid-cols-1 md:grid-cols-2 gap-5 sm:gap-6"
        >
          {BUSINESS_SERVICES_DATA.map((service) => (
            <ServiceCard key={service.id} {...service} />
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default BusinessServices;