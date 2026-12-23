"use client";

import { motion } from "framer-motion";
import React from "react";

import type { DistributionTab } from "@/types/distribution";

interface DistributionHeroProps {
  activeTab: DistributionTab;
  onTabChange: (tab: DistributionTab) => void;
}

export const DistributionHero: React.FC<DistributionHeroProps> = ({
                                                                    activeTab,
                                                                    onTabChange,
                                                                  }) => {
  return (
    <section className="relative w-full bg-bg-surface pt-28 pb-14 px-4 sm:px-6 lg:px-8 border-b border-border-subtle">
      <div className="max-w-5xl mx-auto flex flex-col items-center text-center">
        <motion.span
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="text-xs uppercase tracking-widest text-brand font-medium mb-4"
        >
          Прием материала за 20 дней до релиза
        </motion.span>

        <motion.h1
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="font-unbounded text-3xl sm:text-5xl lg:text-6xl font-black uppercase tracking-tight text-white mb-6"
        >
          Дистрибуция
        </motion.h1>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="text-neutral-400 text-sm sm:text-base max-w-2xl font-light leading-relaxed mb-10"
        >
          Доставка релизов на более чем 55 российских и зарубежных стриминг-площадок,
          полная финансовая отчетность, оформление и редакторский питчинг.
        </motion.p>

        {/* Переключатель */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.3 }}
          className="inline-flex border border-border-subtle bg-bg-main"
        >
          <button
            type="button"
            onClick={() => onTabChange("release")}
            className={`px-6 sm:px-8 py-3 text-xs uppercase tracking-widest font-semibold transition-colors ${
              activeTab === "release"
                ? "bg-brand text-black"
                : "text-neutral-400 hover:text-white"
            }`}
          >
            Загрузка релиза
          </button>
          <button
            type="button"
            onClick={() => onTabChange("pitching")}
            className={`px-6 sm:px-8 py-3 text-xs uppercase tracking-widest font-semibold transition-colors border-l border-border-subtle ${
              activeTab === "pitching"
                ? "bg-brand text-black"
                : "text-neutral-400 hover:text-white"
            }`}
          >
            Заявка на питчинг
          </button>
        </motion.div>
      </div>
    </section>
  );
};