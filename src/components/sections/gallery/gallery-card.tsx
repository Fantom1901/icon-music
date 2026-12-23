"use client";

import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import Image from "next/image";
import React, { useRef } from "react";

interface GalleryCardProps {
  title: string;
  category: string;
  src: string;
  alt?: string;
  className?: string;
  priority?: boolean;
  objectPosition?: string;
}

export const GalleryCard: React.FC<GalleryCardProps> = ({
                                                          title,
                                                          category,
                                                          src,
                                                          alt,
                                                          className = "",
                                                          priority = false,
                                                          objectPosition = "center",

                                                        }) => {
  const cardRef = useRef<HTMLDivElement>(null);

  // Координаты мыши от -0.5 до 0.5 относительно центра карточки
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  // Плавная физика смещения (пружина)
  const springConfig = { damping: 25, stiffness: 180, mass: 0.6 };
  const smoothX = useSpring(mouseX, springConfig);
  const smoothY = useSpring(mouseY, springConfig);

  // Амплитуда движения картинки (микросдвиг на 14px)
  const imageX = useTransform(smoothX, [-0.5, 0.5], [14, -14]);
  const imageY = useTransform(smoothY, [-0.5, 0.5], [14, -14]);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const xPct = (e.clientX - rect.left) / rect.width - 0.5;
    const yPct = (e.clientY - rect.top) / rect.height - 0.5;
    mouseX.set(xPct);
    mouseY.set(yPct);
  };

  const handleMouseLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
  };

  return (
    <div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className={`group relative overflow-hidden bg-neutral-950 border border-neutral-800/80 cursor-default select-none ${className}`}
    >
      <motion.div
        style={{ x: imageX, y: imageY }}
        className="absolute inset-[-5%] w-[110%] h-[110%]"
      >
        <Image
          src={src}
          alt={alt || title}
          fill
          priority={priority}
          sizes="(max-width: 768px) 100vw, 50vw"
          style={{ objectPosition }}
          className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
        />
      </motion.div>

      {/* затемнение и текст остаются без изменений */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-transparent pointer-events-none" />
      <div className="absolute inset-x-0 bottom-0 p-5 sm:p-6 z-10 pointer-events-none flex flex-col justify-end">
        <span className="text-[11px] font-mono tracking-widest text-[#f4b339] uppercase mb-1">
          {category}
        </span>
        <h3 className="font-unbounded text-lg sm:text-xl font-bold text-white tracking-tight">
          {title}
        </h3>
      </div>
    </div>
  );
};

export default GalleryCard;