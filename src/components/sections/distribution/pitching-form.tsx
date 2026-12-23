"use client";

import { ArrowUpRight } from "lucide-react";
import React, { useState } from "react";

import { SquareButton } from "@/components/ui/square-button";
import { submissionsService } from "@/services/submissions.service";

import type { PitchingFormValues } from "@/types/distribution";

export const PitchingForm: React.FC = () => {
  const [submitted, setSubmitted] = useState<boolean>(false);

  const handleSubmit = async (
    e: React.FormEvent<HTMLFormElement>
  ): Promise<void> => {
    e.preventDefault();

    const formData = new FormData(e.currentTarget);
    const values: PitchingFormValues = {
      artistAlias: String(formData.get("artistAlias") ?? ""),
      releaseTitle: String(formData.get("releaseTitle") ?? ""),
      genre: String(formData.get("genre") ?? ""),
      aboutArtist: String(formData.get("aboutArtist") ?? ""),
      streamingStats: String(formData.get("streamingStats") ?? ""),
    };

    await submissionsService.createPitchingSubmission(values);
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div className="max-w-2xl mx-auto my-24 p-10 border border-border-subtle bg-bg-surface text-center">
        <span className="text-xs uppercase tracking-widest text-brand font-medium block mb-2">
          Заявка отправлена
        </span>
        <h2 className="font-unbounded text-2xl font-bold uppercase text-white mb-4">
          Питчинг передан редакции
        </h2>
        <p className="text-neutral-400 text-sm max-w-md mx-auto mb-8 font-light leading-relaxed">
          Редакторы стриминговых сервисов рассмотрят заявку на включение в тематические плейлисты.
        </p>
        <button
          type="button"
          onClick={() => setSubmitted(false)}
          className="text-xs uppercase tracking-widest text-neutral-400 hover:text-white border-b border-border-subtle pb-1 transition-colors"
        >
          Заполнить еще одну заявку
        </button>
      </div>
    );
  }

  return (
    <section className="relative w-full bg-bg-main py-16 sm:py-24 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto">
        <div className="mb-14 pb-6 border-b border-border-subtle">
          <span className="text-[11px] font-mono uppercase tracking-[0.2em] text-brand block mb-2">
            EDITORIAL PITCHING
          </span>
          <h2 className="font-unbounded text-xl sm:text-3xl font-black uppercase text-white mb-2">
            Форма для питчинга
          </h2>
          <p className="text-neutral-400 text-xs sm:text-sm font-light leading-relaxed">
            Заявка на рассмотрение редакторами стриминговых сервисов для добавления в официальные плейлисты.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-10">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-x-10 gap-y-8">
            <div className="border-b border-border-subtle focus-within:border-white transition-colors pb-2">
              <label className="block text-xs uppercase tracking-wider text-neutral-500 mb-1">
                Псевдоним Артиста *
              </label>
              <input
                type="text"
                name="artistAlias"
                required
                placeholder="Имя артиста"
                className="w-full bg-transparent text-white placeholder-neutral-700 text-sm focus:outline-none"
              />
            </div>

            <div className="border-b border-border-subtle focus-within:border-white transition-colors pb-2">
              <label className="block text-xs uppercase tracking-wider text-neutral-500 mb-1">
                Название релиза *
              </label>
              <input
                type="text"
                name="releaseTitle"
                required
                placeholder="Название трека"
                className="w-full bg-transparent text-white placeholder-neutral-700 text-sm focus:outline-none"
              />
            </div>

            <div className="border-b border-border-subtle focus-within:border-white transition-colors pb-2">
              <label className="block text-xs uppercase tracking-wider text-neutral-500 mb-1">
                Жанр релиза *
              </label>
              <input
                type="text"
                name="genre"
                required
                placeholder="Жанр"
                className="w-full bg-transparent text-white placeholder-neutral-700 text-sm focus:outline-none"
              />
            </div>
          </div>

          <div className="border-b border-border-subtle focus-within:border-white transition-colors pb-2">
            <label className="block text-xs uppercase tracking-wider text-neutral-500 mb-1">
              Об артисте (команда, продюсеры) *
            </label>
            <textarea
              name="aboutArtist"
              rows={3}
              required
              placeholder="История создания трека, соавторы, ключевая концепция..."
              className="w-full bg-transparent text-white placeholder-neutral-700 text-sm focus:outline-none resize-none"
            />
          </div>

          <div className="border-b border-border-subtle focus-within:border-white transition-colors pb-2">
            <label className="block text-xs uppercase tracking-wider text-neutral-500 mb-1">
              Статистика прослушиваний и стримов
            </label>
            <textarea
              name="streamingStats"
              rows={3}
              placeholder="Слушатели в месяц, охваты, плейлисты, план продвижения..."
              className="w-full bg-transparent text-white placeholder-neutral-700 text-sm focus:outline-none resize-none"
            />
          </div>

          <div className="pt-4">
            <SquareButton type="submit" variant="primary">
              <span className="inline-flex items-center gap-2">
                <span>ОТПРАВИТЬ</span>
                <ArrowUpRight className="w-4 h-4" />
              </span>
            </SquareButton>
          </div>
        </form>
      </div>
    </section>
  );
};