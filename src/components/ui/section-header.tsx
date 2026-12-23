"use client";

import { motion } from "framer-motion";
import React from "react";

interface SectionHeaderProps {
  title: string;
  subtitle?: string;
  tag?: string;
  align?: "center" | "left";
  className?: string;
}

export const SectionHeader: React.FC<SectionHeaderProps> = ({
                                                              title,
                                                              subtitle,
                                                              tag,
                                                              align = "center",
                                                              className = "",
                                                            }) => {
  const isCentered = align === "center";

  return (
    <div
      className={`flex flex-col mb-14 sm:mb-20 ${
        isCentered ? "items-center text-center" : "items-start text-left"
      } ${className}`}
    >
      {/* Опциональный маленький надзаголовок/тег */}
      {tag && (
        <motion.span
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 0.4 }}
          className="text-xs font-mono tracking-widest text-[#f4b339] uppercase mb-3"
        >
          {tag}
        </motion.span>
      )}

      {/* Основной заголовок */}
      <motion.h2
        initial={{ opacity: 0, y: 15 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-50px" }}
        transition={{ duration: 0.5 }}
        className="font-unbounded text-3xl sm:text-5xl font-extrabold text-white tracking-tight"
      >
        {title}
      </motion.h2>

      {/* Фирменная золотая полоса */}
      <motion.div
        initial={{ opacity: 0, scaleX: 0 }}
        whileInView={{ opacity: 1, scaleX: 1 }}
        viewport={{ once: true, margin: "-50px" }}
        transition={{ duration: 0.5, delay: 0.2 }}
        className={`h-1 w-16 bg-[#f4b339] mt-4 ${
          isCentered ? "origin-center" : "origin-left"
        }`}
      />

      {/* Опциональное пояснение под заголовком */}
      {subtitle && (
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="text-neutral-400 text-sm sm:text-base max-w-2xl font-light mt-4 leading-relaxed"
        >
          {subtitle}
        </motion.p>
      )}
    </div>
  );
};

export default SectionHeader;