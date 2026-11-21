"use client";

import React, { useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { Logo } from "./Logo";
import { Button } from "@components/ui/rounded-button";
import { UnderlineLink } from "@components/ui/UnderlineLink";

const NAV_LINKS = [
  { label: "Корпоративным клиентам", href: "/business" },
  { label: "Треки под ключ", href: "/track" },
  { label: "Музыкальный лейбл", href: "/label" },
  { label: "Дистрибуция", href: "/distribution" },
];

export const Header: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);

  // Варианты анимации для выпадающего мобильного меню
  const mobileMenuVariants = {
    closed: {
      opacity: 0,
      height: 0,
      transition: {
        duration: 0.25,
        ease: "easeInOut",
        when: "afterChildren",
      },
    },
    open: {
      opacity: 1,
      height: "auto",
      transition: {
        duration: 0.3,
        ease: "easeOut",
        when: "beforeChildren",
        staggerChildren: 0.05,
      },
    },
  };

  // Варианты для пунктов меню (появление со сдвигом)
  const itemVariants = {
    closed: { opacity: 0, x: -12 },
    open: { opacity: 1, x: 0 },
  };

  return (
    <header className="sticky top-0 z-50 w-full bg-black/95 backdrop-blur-md border-b border-neutral-900 transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 sm:h-20">

          {/* Левая часть: Адаптивный логотип с ховер-микроанимацией */}
          <motion.div
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className="h-10 sm:h-12 lg:h-14 flex items-center shrink-0"
          >
            <Link href="/" className="h-full flex items-center">
              <Logo />
            </Link>
          </motion.div>

          {/* Центральная часть: Десктоп-навигация */}
          <nav className="hidden lg:flex items-center gap-6 xl:gap-8">
            {NAV_LINKS.map((link) => (
              <UnderlineLink
                key={link.href}
                href={link.href}
                className="py-1 text-sm xl:text-base"
              >
                {link.label}
              </UnderlineLink>
            ))}
          </nav>

          {/* Правая часть: CTA-кнопка */}
          <motion.div
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
            className="hidden lg:flex items-center"
          >
            <Button href="https://iconrecords.taplink.ws/" size="md">
              Контакты
            </Button>
          </motion.div>

          {/* Анимированная кнопка бургера */}
          <div className="flex lg:hidden">
            <motion.button
              whileTap={{ scale: 0.9 }}
              onClick={() => setIsOpen(!isOpen)}
              type="button"
              className="p-2.5 rounded-lg text-neutral-400 hover:text-white hover:bg-neutral-900/80 focus:outline-none transition-colors"
              aria-label="Переключить меню"
            >
              <div className="w-6 h-5 relative flex flex-col justify-between items-center">
                <motion.span
                  animate={isOpen ? { rotate: 45, y: 9 } : { rotate: 0, y: 0 }}
                  transition={{ duration: 0.2 }}
                  className="w-full h-0.5 bg-current rounded-full origin-center"
                />
                <motion.span
                  animate={isOpen ? { opacity: 0 } : { opacity: 1 }}
                  transition={{ duration: 0.15 }}
                  className="w-full h-0.5 bg-current rounded-full"
                />
                <motion.span
                  animate={isOpen ? { rotate: -45, y: -9 } : { rotate: 0, y: 0 }}
                  transition={{ duration: 0.2 }}
                  className="w-full h-0.5 bg-current rounded-full origin-center"
                />
              </div>
            </motion.button>
          </div>
        </div>
      </div>

      {/* Мобильная выпадающая шторка с анимацией шторки и ссылок */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            key="mobile-menu"
            initial="closed"
            animate="open"
            exit="closed"
            // variants={mobileMenuVariants}
            className="lg:hidden overflow-hidden bg-black/98 border-t border-neutral-900 shadow-2xl backdrop-blur-xl"
          >
            <div className="px-5 pt-4 pb-6 space-y-4">
              <nav className="flex flex-col space-y-3">
                {NAV_LINKS.map((link) => (
                  <motion.div key={link.href} variants={itemVariants}>
                    <UnderlineLink
                      href={link.href}
                      onClick={() => setIsOpen(false)}
                      className="py-1.5 text-base block w-fit"
                    >
                      {link.label}
                    </UnderlineLink>
                  </motion.div>
                ))}
              </nav>

              <motion.div variants={itemVariants} className="pt-2">
                <Button
                  variant="primary"
                  href="/#contacts"
                  className="w-full justify-center"
                  onClick={() => setIsOpen(false)}
                >
                  Контакты
                </Button>
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};

export default Header;