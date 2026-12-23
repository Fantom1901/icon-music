"use client";

import { motion, type Variants } from "framer-motion";
import {
  Mic,
  Speaker,
  KeyboardMusic,
  Disc3,
  MicVocal,
  Megaphone,
} from "lucide-react";
import React from "react";

import { SectionHeader } from "@/components/ui/section-header";

import { ServiceCard, type ServiceCardProps } from "./service-card";

const SERVICES_DATA: ServiceCardProps[] = [
  {
    id: "01",
    title: "Запись вокала и инструментов",
    description:
      "Запись вокала, живых инструментов, подкастов. Несколько профессиональных микрофонов, чтобы подобрать индивидуальный звук специально для тебя.",
    icon: Mic,
  },
  {
    id: "02",
    title: "Сведение и мастеринг",
    description:
      "Работа на профессиональном оборудовании и в акустически подготовленной комнате позволяет достичь безупречного звучания твоих треков.",
    icon: Speaker,
  },
  {
    id: "03",
    title: "Написание аранжировок",
    description:
      "От танцевальной музыки и реп-битов до оркестровых гимнов. Мы работаем буквально во всех жанрах.",
    icon: KeyboardMusic,
  },
  {
    id: "04",
    title: 'Написание "треков под ключ"',
    description:
      "Хочешь собственный трек? Наша команда сделает все индивидуально под тебя — останется только прийти на запись.",
    icon: Disc3,
  },
  {
    id: "05",
    title: "Подготовка и оформление релизов, дистрибуция",
    description:
      "Графическое оформление обложек и анимация, написание пресс-релизов, загрузка треков на площадки.",
    icon: MicVocal,
  },
  {
    id: "06",
    title: "Менеджмент и продвижение артистов",
    description:
      "Настройка и запуск рекламы, продвижение по плейлистам, ведение социальных сетей артиста.",
    icon: Megaphone,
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

export const ServicesSection: React.FC = () => {
  return (
    <section className="relative w-full bg-[#0a0a0a] py-20 sm:py-28 px-4 sm:px-6 lg:px-8 border-t border-neutral-900">
      <div className="max-w-7xl mx-auto">
        <SectionHeader title="Что мы умеем" />

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6"
        >
          {SERVICES_DATA.map((service) => (
            <ServiceCard key={service.id} {...service} />
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default ServicesSection;