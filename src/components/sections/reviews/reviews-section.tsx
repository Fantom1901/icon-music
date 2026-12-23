"use client";

import { motion, type Variants } from "framer-motion";
import React from "react";

import { SectionHeader } from "@/components/ui/section-header";

import { ReviewCard } from "./review-card";

import type { Review } from "@/types/review";

const REVIEWS_DATA: Review[] = [
  {
    id: "hollyflame",
    name: "HOLLYFLAME",
    role: "Музыкальный артист",
    badge: "2 млн прослушиваний в месяц на Яндекс Музыке",
    avatar: "/images/reviews/hollyflame.jpeg",
    text: "Залетел во Владивосток на несколько недель после концертов, искал студию, чтобы доделать пару деталей к альбому! Ребята оперативно нашли для меня местечко, помогли с записью и техничкой! Спасибо за такой теплый прием!",
  },
  {
    id: "kolya-marina",
    name: "Коля «Женат на Марине»",
    role: "Инфлюенсер, автор контента",
    badge: "2 млн подписчиков",
    avatar: "/images/reviews/zhena-na-marine.jpeg",
    text: "Записывал и сводил несколько треков на студии ICON MUSIC, ребята очень крутые, работать комфортно, атмосфера топ.",
  },
  {
    id: "tatyana-edwin",
    name: "Татьяна",
    role: "Проектный менеджер компании «Эдвин Групп»",
    avatar: "/images/reviews/tatyana.jpg",
    text: "Хотели бы поблагодарить команду ICON Music за удобство спектра услуг, которое они предоставляют. Хотим отметить оперативность и качество работы. Красивая и современная студия подходит под съемку записи, если на выходе планируется клип. Также можно отметить бонусную систему для корпоративных клиентов.",
  },
  {
    id: "bessarab-alexandra",
    name: "Бессараб Александра",
    role: "Маркетолог ресторана «Дело в мясе»",
    avatar: "/images/reviews/bessarab.jpg",
    text: "Удобная форма для записи, комфортная студия, дружелюбный и отзывчивый персонал, качественно выполненная работа звукоинженера.",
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

export const ReviewsSection: React.FC = () => {
  return (
    <section className="relative w-full bg-black py-20 sm:py-28 px-4 sm:px-6 lg:px-8 border-t border-neutral-900">
      <div className="max-w-7xl mx-auto">
        <SectionHeader
          tag="Репутация"
          title="Отзывы артистов и клиентов"
        />

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
          className="grid grid-cols-1 md:grid-cols-2 gap-4"
        >
          {REVIEWS_DATA.map((review) => (
            <ReviewCard key={review.id} review={review} />
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default ReviewsSection;