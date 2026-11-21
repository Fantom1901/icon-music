"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";

type ButtonVariant = "primary" | "outline" | "green";

interface SquareButtonProps {
  children: React.ReactNode;
  variant?: ButtonVariant;
  href?: string;
  onClick?: () => void;
  className?: string;
  type?: "button" | "submit" | "reset";
}

const variantStyles: Record<ButtonVariant, string> = {
  primary: "bg-[#f4b339] hover:bg-[#e09f26] text-black font-semibold",
  outline:
    "border border-neutral-700 hover:border-white text-white font-medium bg-black/40 backdrop-blur-sm hover:bg-white/10",
  green: "bg-[#00c853] hover:bg-[#00b248] text-black font-semibold",
};

export const SquareButton: React.FC<SquareButtonProps> = ({
                                                            children,
                                                            variant = "primary",
                                                            href,
                                                            onClick,
                                                            className = "",
                                                            type = "button",
                                                          }) => {
  const baseClasses = `inline-flex items-center justify-center px-8 py-3.5 text-xs sm:text-sm tracking-widest uppercase transition-colors rounded-none select-none text-center ${variantStyles[variant]} ${className}`;

  if (href) {
    return (
      <motion.div
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.98 }}
        className="w-full sm:w-auto"
      >
        <Link scroll={false} href={href} onClick={onClick} className={`${baseClasses} w-full sm:w-auto`}>
          {children}
        </Link>
      </motion.div>
    );
  }

  return (
    <motion.button
      type={type}
      onClick={onClick}
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
      className={baseClasses}
    >
      {children}
    </motion.button>
  );
};

export default SquareButton;