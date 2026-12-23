"use client";

import React from "react";
import Link from "next/link";
import { Phone, Mail, MapPin } from "lucide-react";

const NAV_LINKS = [
  { label: "Музыкальный лейбл", href: "/label" },
  { label: "Дистрибуция", href: "/distribution" },
  { label: "Трек под ключ", href: "/turnkey" },
  { label: "Корпоративным клиентам", href: "/corporate" },
];

const SOCIAL_LINKS = [
  { name: "Telegram", href: "https://t.me/" },
  { name: "VK", href: "https://vk.com/" },
  { name: "WhatsApp", href: "https://wa.me/79020681728" },
  { name: "YouTube", href: "https://youtube.com/" },
];

export const Footer: React.FC = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="w-full bg-[#0a0a0a] border-t border-neutral-900 pt-16 pb-8 px-4 sm:px-6 lg:px-8 text-neutral-400">
      <div className="max-w-7xl mx-auto">
        {/* Ровно 12 колонок: 4 + 2 + 3 + 3 */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-8 lg:gap-8 pb-14">
          {/* 1. Бренд и позиционирование (4/12) */}
          <div className="lg:col-span-4 flex flex-col items-start pr-0 lg:pr-4">
            <Link
              href="/"
              className="text-xl font-bold tracking-wider text-white hover:text-[#f4b339] transition-colors duration-200"
            >
              ICON MUSIC
            </Link>
            <p className="mt-3 text-xs sm:text-sm text-neutral-500 font-light leading-relaxed max-w-sm">
              Студия звукозаписи и музыкальный лейбл полного цикла во Владивостоке. Создаем звук индустриального качества.
            </p>
          </div>

          {/* 2. Навигация по страницам (2/12) */}
          <div className="lg:col-span-2 flex flex-col">
            <h4 className="text-xs font-mono uppercase tracking-widest text-neutral-300 mb-4">
              Разделы
            </h4>
            <ul className="space-y-2.5 text-xs sm:text-sm font-light">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="hover:text-white transition-colors duration-200"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* 3. Прямые контакты (3/12) */}
          <div className="lg:col-span-3 flex flex-col">
            <h4 className="text-xs font-mono uppercase tracking-widest text-neutral-300 mb-4">
              Контакты
            </h4>
            <ul className="space-y-3 text-xs sm:text-sm font-light">
              <li>
                <a
                  href="tel:+79020681728"
                  className="flex items-center gap-2.5 text-white hover:text-[#f4b339] transition-colors duration-200"
                >
                  <Phone className="w-4 h-4 text-neutral-500 shrink-0" />
                  +7 (902) 068-17-28
                </a>
              </li>
              <li>
                <a
                  href="mailto:iconmuslab@gmail.com"
                  className="flex items-center gap-2.5 text-neutral-400 hover:text-white transition-colors duration-200"
                >
                  <Mail className="w-4 h-4 text-neutral-500 shrink-0" />
                  iconmuslab@gmail.com
                </a>
              </li>
              <li className="flex items-start gap-2.5 text-neutral-500">
                <MapPin className="w-4 h-4 text-neutral-500 shrink-0 mt-0.5" />
                <span>г. Владивосток, ул. Верхнепортовая, 38</span>
              </li>
            </ul>
          </div>

          {/* 4. Соцсети (3/12) */}
          <div className="lg:col-span-3 flex flex-col">
            <h4 className="text-xs font-mono uppercase tracking-widest text-neutral-300 mb-4">
              Медиа
            </h4>
            <div className="grid grid-cols-2 gap-2 w-full max-w-[220px]">
              {SOCIAL_LINKS.map((social) => (
                <a
                  key={social.name}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center py-2 px-3 text-xs font-medium bg-neutral-900 border border-neutral-800 text-neutral-300 hover:text-black hover:bg-[#f4b339] hover:border-[#f4b339] transition-all duration-200"
                >
                  {social.name}
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Нижняя ультратонкая полоса */}
        <div className="pt-8 border-t text-neutral-400 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs md:text-sm text-white/30 font-normal">
          <p>© {currentYear} ICON MUSIC. Все права защищены.</p>
          <p className="tracking-wide">
            Created by <span className="text-white/60 font-medium hover:text-white transition-colors cursor-default">Nixa</span>
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;