"use client";

import { motion, type HTMLMotionProps, type Variants } from "framer-motion";
import React from "react";

import { cn } from "@/lib/utils";

export const defaultCardVariants: Variants = {
  hidden: { opacity: 0, y: 14 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.45,
      ease: [0.16, 1, 0.3, 1],
    },
  },
};

export interface CardProps extends HTMLMotionProps<"div"> {
  children: React.ReactNode;
  animated?: boolean;
}

export const Card = React.forwardRef<HTMLDivElement, CardProps>(
  ({ children, className, animated = true, variants, ...props }, ref) => {
    const baseClassName = cn(
      "cursor-default select-text bg-[#101010] border border-neutral-900 hover:border-neutral-800 transition-colors duration-300",
      className
    );

    if (!animated) {
      return (
        <div ref={ref} className={baseClassName} {...(props as React.HTMLAttributes<HTMLDivElement>)}>
          {children}
        </div>
      );
    }

    return (
      <motion.div
        ref={ref}
        variants={variants || defaultCardVariants}
        className={baseClassName}
        {...props}
      >
        {children}
      </motion.div>
    );
  }
);

Card.displayName = "Card";