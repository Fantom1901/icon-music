"use client";

import { ArrowUpRight } from "lucide-react";
import React, { useState } from "react";

import { submissionsService } from "@/services/submissions.service";
import { SectionHeader } from "@components/ui/section-header";


import type { ContactFormValues } from "@/types/submission";

export const Contacts: React.FC = () => {
  const [formData, setFormData] = useState<ContactFormValues>({
    name: "",
    contact: "",
    message: "",
  });

  const handleSubmit = async (
    e: React.FormEvent<HTMLFormElement>
  ): Promise<void> => {
    e.preventDefault();
    await submissionsService.createGeneralSubmission(formData);
  };

  return (
    <section
      id="contact"
      className="relative w-full bg-[#0a0a0a] py-20 sm:py-28 px-4 sm:px-6 lg:px-8 border-t border-neutral-900 scroll-mt-6"
    >
      <div className="max-w-7xl mx-auto">
        <SectionHeader title="Связаться с нами" />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start mt-8">

          {/* Левая колонка: лаконично, только самое важное */}
          <div className="lg:col-span-5 flex flex-col gap-6">
            <div>
              <a
                href="tel:+79020681728"
                className="text-2xl sm:text-3xl font-bold text-white tracking-tight hover:text-[#f4b339] transition-colors"
              >
                +7 (902) 068-17-28
              </a>
              <div className="mt-2">
                <a
                  href="mailto:iconmuslab@gmail.com"
                  className="text-neutral-400 hover:text-white text-sm sm:text-base transition-colors"
                >
                  iconmuslab@gmail.com
                </a>
              </div>
            </div>

            <p className="text-xs sm:text-sm text-neutral-500 font-light">
              Владивосток, Верхнепортовая 38
            </p>

            <div className="flex items-center gap-5 pt-2 text-xs uppercase tracking-wider text-neutral-400">
              <a
                href="https://t.me/iconmusic"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-white transition-colors"
              >
                Telegram
              </a>
              <span className="text-neutral-800">/</span>
              <a
                href="https://wa.me/79020681728"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-white transition-colors"
              >
                WhatsApp
              </a>
              <span className="text-neutral-800">/</span>
              <a
                href="https://vk.com/iconmusic"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-white transition-colors"
              >
                VK
              </a>
            </div>
          </div>

          {/* Правая колонка: форма на чистых линиях */}
          <div className="lg:col-span-7">
            <form onSubmit={handleSubmit} className="space-y-8">
              <div className="border-b border-neutral-800 focus-within:border-white transition-colors pb-2">
                <input
                  type="text"
                  required
                  placeholder="Как к вам обращаться"
                  value={formData.name}
                  onChange={(e) =>
                    setFormData({ ...formData, name: e.target.value })
                  }
                  className="w-full bg-transparent text-white placeholder-neutral-600 text-sm sm:text-base focus:outline-none"
                />
              </div>

              <div className="border-b border-neutral-800 focus-within:border-white transition-colors pb-2">
                <input
                  type="text"
                  required
                  placeholder="Телефон или почта"
                  value={formData.contact}
                  onChange={(e) =>
                    setFormData({ ...formData, contact: e.target.value })
                  }
                  className="w-full bg-transparent text-white placeholder-neutral-600 text-sm sm:text-base focus:outline-none"
                />
              </div>

              <div className="border-b border-neutral-800 focus-within:border-white transition-colors pb-2">
                <textarea
                  rows={2}
                  required
                  placeholder="Ваш запрос (формат трека, гимн, озвучка, дедлайн...)"
                  value={formData.message}
                  onChange={(e) =>
                    setFormData({ ...formData, message: e.target.value })
                  }
                  className="w-full bg-transparent text-white placeholder-neutral-600 text-sm sm:text-base focus:outline-none resize-none"
                />
              </div>

              <div className="pt-2">
                <button
                  type="submit"
                  className="inline-flex items-center gap-3 px-7 py-3.5 border border-neutral-700 hover:border-white text-white text-xs font-semibold tracking-widest uppercase transition-colors"
                >
                  <span>Отправить</span>
                  <ArrowUpRight className="w-4 h-4" />
                </button>
              </div>
            </form>
          </div>

        </div>
      </div>
    </section>
  );
};

export default Contacts;