"use client";

import { Upload, Music, ArrowRight } from "lucide-react";
import React, { useState, useRef } from "react";

import { submissionsService } from "@/services/submissions.service";

interface DemoFormProps {
  onSuccess?: () => void;
}

export const DemoForm: React.FC<DemoFormProps> = ({ onSuccess }) => {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [file, setFile] = useState<File | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = (
    e: React.ChangeEvent<HTMLInputElement>
  ): void => {
    if (e.target.files && e.target.files[0]) {
      setFile(e.target.files[0]);
    }
  };

  const handleSubmit = async (
    e: React.FormEvent<HTMLFormElement>
  ): Promise<void> => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      await submissionsService.createDemoSubmission({
        name,
        phone,
        demos: file ? [{ name: file.name }] : [],
      });
    } finally {
      setIsSubmitting(false);
      if (onSuccess) onSuccess();
    }
  };

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-5 text-neutral-900">
      <div>
        <label className="block text-xs font-mono uppercase tracking-wider text-neutral-600 mb-2">
          Твое имя
        </label>
        <input
          type="text"
          required
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Как к тебе обращаться"
          className="w-full px-4 py-3 bg-white border border-neutral-300 text-neutral-900 placeholder-neutral-400 text-sm focus:outline-none focus:border-black transition-colors"
        />
      </div>

      <div>
        <label className="block text-xs font-mono uppercase tracking-wider text-neutral-600 mb-2">
          Телефон для связи
        </label>
        <input
          type="tel"
          required
          value={phone}
          onChange={(e) => setPhone(e.target.value)}
          placeholder="+7 (___) ___-__-__"
          className="w-full px-4 py-3 bg-white border border-neutral-300 text-neutral-900 placeholder-neutral-400 text-sm focus:outline-none focus:border-black transition-colors"
        />
      </div>

      <div>
        <label className="block text-xs font-mono uppercase tracking-wider text-neutral-600 mb-2">
          Прикрепи свой трек (.mp3)
        </label>
        <input
          ref={fileInputRef}
          type="file"
          accept=".mp3,audio/mpeg"
          onChange={handleFileChange}
          className="hidden"
        />
        <div
          onClick={() => fileInputRef.current?.click()}
          className="flex items-center justify-between p-3.5 bg-white border border-dashed border-neutral-400 hover:border-black cursor-pointer transition-colors"
        >
          <div className="flex items-center gap-2.5 truncate pr-2">
            {file ? (
              <Music className="w-4 h-4 text-emerald-600 shrink-0" />
            ) : (
              <Upload className="w-4 h-4 text-neutral-500 shrink-0" />
            )}
            <span className="text-xs text-neutral-700 truncate font-medium">
              {file ? file.name : "Выбрать аудиофайл"}
            </span>
          </div>
          <span className="px-3 py-1 bg-black text-white text-xs shrink-0 font-medium">
            {file ? "Заменить" : "Обзор"}
          </span>
        </div>
      </div>

      <button
        type="submit"
        disabled={isSubmitting}
        className="mt-2 w-full py-4 bg-black text-white text-xs font-mono uppercase tracking-widest hover:bg-[#f4b339] hover:text-black transition-colors duration-200 flex items-center justify-center gap-2 font-semibold"
      >
        {isSubmitting ? (
          "Отправка..."
        ) : (
          <>
            Отправить демо <ArrowRight className="w-4 h-4" />
          </>
        )}
      </button>
    </form>
  );
};