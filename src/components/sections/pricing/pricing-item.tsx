"use client";

import { motion, type Variants } from "framer-motion";
import React from "react";

export interface PricingItemProps {
  title: string;
  subtitle: string;
  price: string;
  unit?: string;
}

export const itemVariants: Variants = {
  hidden: { opacity: 0, y: 16 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.5,
      ease: [0.16, 1, 0.3, 1],
    },
  },
};

export const PricingItem: React.FC<PricingItemProps> = ({
                                                          title,
                                                          subtitle,
                                                          price,
                                                          unit,
                                                        }) => {
  return (
    <motion.div
      variants={itemVariants}
      className="cursor-default select-text flex items-center justify-between h-full py-5 border-b border-neutral-900 hover:border-neutral-800 transition-colors duration-300"
    >
      {/* Левая часть */}
      <div className="flex flex-col justify-center pr-4 sm:pr-6 max-w-[68%]">
        <h3 className="font-unbounded text-base sm:text-lg font-bold text-white tracking-tight leading-snug transition-colors duration-200">
          {title}
        </h3>
        <p className="text-xs sm:text-sm text-neutral-500 font-light mt-1 leading-relaxed">
          {subtitle}
        </p>
      </div>

      {/* Правая часть */}
      <div className="flex items-baseline gap-1 text-right shrink-0">
        <span className="text-lg sm:text-2xl font-mono font-bold text-white">
          {price}
        </span>
        {unit && (
          <span className="text-xs sm:text-sm font-light text-neutral-500">
            {unit}
          </span>
        )}
      </div>
    </motion.div>
  );
};

export default PricingItem;