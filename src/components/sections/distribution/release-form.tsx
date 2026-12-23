"use client";

import { ArrowUpRight, Upload, Plus, Trash2, AlertCircle, Check, Info } from "lucide-react";
import React, { useState, useMemo } from "react";

import { SquareButton } from "@/components/ui/square-button";
import { submissionsService } from "@/services/submissions.service";

import type {
  DistributionPlan,
  ReleaseFormValues,
  ReleaseType,
  ReleaseVersion,
} from "@/types/distribution";

const RELEASE_VERSIONS: ReleaseVersion[] = [
  "Original",
  "Live",
  "Cover",
  "Remix",
  "Instrumental",
];

const DISTRIBUTION_PLANS: DistributionPlan[] = [
  "Базовая",
  "Расширенная",
  "Профессиональная",
];

function parseReleaseVersion(value: string): ReleaseVersion {
  return RELEASE_VERSIONS.find((version) => version === value) ?? "Original";
}

function parseDistributionPlan(value: string): DistributionPlan {
  return DISTRIBUTION_PLANS.find((plan) => plan === value) ?? "Базовая";
}

function getFormValue(formData: FormData, fieldName: string): string {
  return String(formData.get(fieldName) ?? "");
}

export const ReleaseForm: React.FC = () => {
  const [releaseType, setReleaseType] = useState<ReleaseType>("Single");
  const [releaseDate, setReleaseDate] = useState<string>("");
  const [tracks, setTracks] = useState<string[]>(["", ""]);
  const [coverFile, setCoverFile] = useState<File | null>(null);
  const [docFile, setDocFile] = useState<File | null>(null);
  const [submitted, setSubmitted] = useState<boolean>(false);

  const minRecommendedDate = useMemo<string>(() => {
    const d = new Date();
    d.setDate(d.getDate() + 20);
    return d.toISOString().split("T")[0];
  }, []);

  const isDateTooEarly: boolean =
    releaseDate !== "" && releaseDate < minRecommendedDate;

  const handleTrackChange = (index: number, value: string): void => {
    const updated = [...tracks];
    updated[index] = value;
    setTracks(updated);
  };

  const addTrack = (): void => setTracks([...tracks, ""]);

  const removeTrack = (index: number): void => {
    if (tracks.length > 2) {
      setTracks(tracks.filter((_, i) => i !== index));
    }
  };

  const handleReleaseDateChange = (
    e: React.ChangeEvent<HTMLInputElement>
  ): void => {
    setReleaseDate(e.target.value);
  };

  const handleCoverFileChange = (
    e: React.ChangeEvent<HTMLInputElement>
  ): void => {
    setCoverFile(e.target.files?.[0] ?? null);
  };

  const handleDocFileChange = (
    e: React.ChangeEvent<HTMLInputElement>
  ): void => {
    setDocFile(e.target.files?.[0] ?? null);
  };

  const handleSubmit = async (
    e: React.FormEvent<HTMLFormElement>
  ): Promise<void> => {
    e.preventDefault();

    const formData = new FormData(e.currentTarget);
    const releasePayload: ReleaseFormValues = {
      email: getFormValue(formData, "email"),
      phone: getFormValue(formData, "phone"),
      artistName: getFormValue(formData, "artistName"),
      releaseTitle: getFormValue(formData, "releaseTitle"),
      titleNotes: getFormValue(formData, "titleNotes") || undefined,
      genre: getFormValue(formData, "genre"),
      version: parseReleaseVersion(getFormValue(formData, "version")),
      distributionType: parseDistributionPlan(
        getFormValue(formData, "distributionType")
      ),
      releaseType,
      tracks:
        releaseType === "Single"
          ? []
          : tracks.filter((track) => track.trim() !== ""),
      trackUrl: getFormValue(formData, "trackUrl"),
      releaseDate,
      creationDate: getFormValue(formData, "creationDate") || undefined,
      musicAuthor: getFormValue(formData, "musicAuthor"),
      lyricsAuthor: getFormValue(formData, "lyricsAuthor"),
      tiktokTimestamp: getFormValue(formData, "tiktokTimestamp") || undefined,
      ringtoneTimestamp:
        getFormValue(formData, "ringtoneTimestamp") || undefined,
      hasExplicitLyrics: formData.get("hasExplicitLyrics") === "on",
      coverFileName: coverFile?.name,
      docFileName: docFile?.name,
    };

    await submissionsService.createReleaseSubmission(releasePayload);
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div className="max-w-2xl mx-auto my-24 p-10 border border-border-subtle bg-bg-surface text-center">
        <span className="text-xs uppercase tracking-widest text-brand font-medium block mb-2">
          Заявка отправлена
        </span>
        <h2 className="font-unbounded text-2xl font-bold uppercase text-white mb-4">
          Релиз принят на модерацию
        </h2>
        <p className="text-neutral-400 text-sm max-w-md mx-auto mb-8 font-light leading-relaxed">
          Материал принят в работу. Проверка метаданных и файлов занимает до 48 часов.
        </p>
        <button
          type="button"
          onClick={() => setSubmitted(false)}
          className="text-xs uppercase tracking-widest text-neutral-400 hover:text-white border-b border-border-subtle pb-1 transition-colors"
        >
          Заполнить форму повторно
        </button>
      </div>
    );
  }

  return (
    <section className="relative w-full bg-bg-main py-16 sm:py-24 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto">
        <div className="mb-16 pb-8 border-b border-border-subtle flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="max-w-2xl">
            <span className="text-[11px] font-mono uppercase tracking-[0.2em] text-brand block mb-2">
              DISTRIBUTION PIPELINE
            </span>
            <h2 className="font-unbounded text-2xl sm:text-4xl font-black uppercase text-white tracking-tight leading-tight">
              Форма для загрузки релиза на дистрибьюцию
            </h2>
            <p className="text-neutral-500 text-xs sm:text-sm font-light mt-3 leading-relaxed">
              Для того, чтобы отгрузить Ваш материал на площадки требуется придерживаться технических требований, поэтому к каждому блоку будет приложено их описание.
            </p>
          </div>

          <div className="border border-border-subtle bg-bg-surface p-4 shrink-0 max-w-xs">
            <span className="block text-[10px] font-mono text-neutral-400 uppercase tracking-widest mb-1">
              Регламент площадок
            </span>
            <p className="text-xs text-brand font-medium leading-snug">
              Материал принимается строго за 20 дней до релиза.
            </p>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="space-y-16">
          {/* 01. Метаданные */}
          <div className="space-y-8">
            <div className="flex items-baseline justify-between border-b border-border-subtle pb-3">
              <div className="flex items-center gap-3">
                <span className="font-mono text-xs text-brand">01</span>
                <span className="text-xs uppercase tracking-widest font-semibold text-white">
                  Метаданные релиза
                </span>
              </div>
              <span className="text-[11px] text-neutral-500 font-light">Основные данные</span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-10 gap-y-8">
              <div className="border-b border-border-subtle focus-within:border-white transition-colors pb-2">
                <label className="block text-xs uppercase tracking-wider text-neutral-500 mb-1">
                  Электронная почта *
                </label>
                <input
                  type="email"
                  required
                  name="email"
                  placeholder="artist@example.com"
                  className="w-full bg-transparent text-white placeholder-neutral-700 text-sm focus:outline-none"
                />
              </div>

              <div className="border-b border-border-subtle focus-within:border-white transition-colors pb-2">
                <label className="block text-xs uppercase tracking-wider text-neutral-500 mb-1">
                  Контактный номер телефона *
                </label>
                <input
                  type="tel"
                  required
                  name="phone"
                  placeholder="+7 (___) ___-__-__"
                  className="w-full bg-transparent text-white placeholder-neutral-700 text-sm focus:outline-none"
                />
              </div>

              <div className="border-b border-border-subtle focus-within:border-white transition-colors pb-2">
                <label className="block text-xs uppercase tracking-wider text-neutral-500 mb-1">
                  Псевдоним Артиста *
                </label>
                <input
                  type="text"
                  required
                  name="artistName"
                  placeholder="Как указано на витринах"
                  className="w-full bg-transparent text-white placeholder-neutral-700 text-sm focus:outline-none"
                />
              </div>

              <div className="border-b border-border-subtle focus-within:border-white transition-colors pb-2">
                <label className="block text-xs uppercase tracking-wider text-neutral-500 mb-1">
                  Название релиза *
                </label>
                <input
                  type="text"
                  required
                  name="releaseTitle"
                  placeholder="Оригинальное название"
                  className="w-full bg-transparent text-white placeholder-neutral-700 text-sm focus:outline-none"
                />
              </div>

              <div className="border-b border-border-subtle focus-within:border-white transition-colors pb-2">
                <label className="block text-xs uppercase tracking-wider text-neutral-500 mb-1">
                  Особые отметки в названии
                </label>
                <input
                  type="text"
                  name="titleNotes"
                  placeholder="(feat/prod.)"
                  className="w-full bg-transparent text-white placeholder-neutral-700 text-sm focus:outline-none"
                />
              </div>

              <div className="border-b border-border-subtle focus-within:border-white transition-colors pb-2">
                <label className="block text-xs uppercase tracking-wider text-neutral-500 mb-1">
                  Жанр релиза *
                </label>
                <input
                  type="text"
                  required
                  name="genre"
                  placeholder="Поп / Реп / Рок и тд."
                  className="w-full bg-transparent text-white placeholder-neutral-700 text-sm focus:outline-none"
                />
              </div>

              <div className="border-b border-border-subtle focus-within:border-white transition-colors pb-2">
                <label className="block text-xs uppercase tracking-wider text-neutral-500 mb-1">
                  Версия трека
                </label>
                <select name="version" className="w-full bg-transparent text-white text-sm focus:outline-none cursor-pointer [&>option]:bg-bg-surface [&>option]:text-white">
                  <option value="Original">Original</option>
                  <option value="Live">Live</option>
                  <option value="Cover">Cover</option>
                  <option value="Remix">Remix</option>
                  <option value="Instrumental">Instrumental</option>
                </select>
              </div>

              <div className="border-b border-border-subtle focus-within:border-white transition-colors pb-2">
                <label className="block text-xs uppercase tracking-wider text-neutral-500 mb-1">
                  Тип дистрибьюции
                </label>
                <select name="distributionType" className="w-full bg-transparent text-white text-sm focus:outline-none cursor-pointer [&>option]:bg-bg-surface [&>option]:text-white">
                  <option value="Базовая">Базовая</option>
                  <option value="Расширенная">Расширенная</option>
                  <option value="Профессиональная">Профессиональная</option>
                </select>
              </div>
            </div>

            <div className="pt-2">
              <label className="block text-xs uppercase tracking-wider text-neutral-500 mb-3">
                Тип релиза
              </label>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                {(["Single", "EP", "Album", "Mixtape"] as const).map((type) => (
                  <button
                    key={type}
                    type="button"
                    onClick={() => setReleaseType(type)}
                    className={`p-3 text-left border transition-all ${
                      releaseType === type
                        ? "border-brand bg-brand/5 text-white"
                        : "border-border-subtle bg-bg-surface text-neutral-400 hover:border-border-hover"
                    }`}
                  >
                    <span className="block text-xs uppercase tracking-wider font-semibold">
                      {type}
                    </span>
                    <span className="text-[10px] text-neutral-500 mt-0.5 block font-mono">
                      {type === "Single" ? "1 композиция" : "Мультитрек"}
                    </span>
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* 02. Аудио и файлы */}
          <div className="space-y-8">
            <div className="flex items-baseline justify-between border-b border-border-subtle pb-3">
              <div className="flex items-center gap-3">
                <span className="font-mono text-xs text-brand">02</span>
                <span className="text-xs uppercase tracking-widest font-semibold text-white">
                  Аудиоматериалы и файлы
                </span>
              </div>
              <span className="text-[11px] text-neutral-500 font-light">Файлы и структура</span>
            </div>

            {releaseType !== "Single" ? (
              <div className="p-6 border border-border-subtle bg-bg-surface space-y-4">
                <div className="flex items-center justify-between pb-2 border-b border-border-subtle">
                  <div>
                    <span className="text-xs uppercase tracking-wider font-semibold text-white block">
                      Треклист
                    </span>
                    <span className="text-[11px] text-neutral-500 font-light">
                      Для EP или Альбомов (автонумерация порядка)
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={addTrack}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 border border-border-subtle hover:border-brand text-brand text-xs uppercase tracking-wider transition-colors"
                  >
                    <Plus className="w-3.5 h-3.5" />
                    <span>Добавить позицию</span>
                  </button>
                </div>

                <div className="space-y-3 pt-2">
                  {tracks.map((track, idx) => (
                    <div key={idx} className="flex items-center gap-3">
                      <span className="font-mono text-xs text-brand w-6 shrink-0">
                        {String(idx + 1).padStart(2, "0")}
                      </span>
                      <input
                        type="text"
                        required
                        value={track}
                        onChange={(e) => handleTrackChange(idx, e.target.value)}
                        placeholder={`Название трека ${idx + 1}`}
                        className="flex-1 bg-transparent border-b border-border-subtle focus:border-white text-white text-sm py-1.5 focus:outline-none"
                      />
                      {tracks.length > 2 && (
                        <button
                          type="button"
                          onClick={() => removeTrack(idx)}
                          className="text-neutral-600 hover:text-red-400 p-1 transition-colors"
                          title="Удалить"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            ) : (
              <div className="flex items-center gap-3 p-4 border border-border-subtle bg-bg-surface text-xs text-neutral-400">
                <Info className="w-4 h-4 text-brand shrink-0" />
                <span>Для типа Single используется единый мастер-файл по ссылке ниже.</span>
              </div>
            )}

            <div className="border-b border-border-subtle focus-within:border-white transition-colors pb-2">
              <label className="block text-xs uppercase tracking-wider text-neutral-500 mb-1">
                Загрузка трека *
              </label>
              <span className="block text-[11px] text-neutral-500 font-light leading-relaxed mb-2">
                Необходимо прикрепить ссылку на трек с любого файлообменника (Яндекс.Диск, Google Drive и т.д.) Тех. требования: • Формат: wav, flac • Максимальный размер: 1 ГБ • До 10 песен 44.100 hz, 16-bit или 24-bit.
              </span>
              <input
                type="url"
                required
                name="trackUrl"
                placeholder="https://disk.yandex.ru/..."
                className="w-full bg-transparent text-white placeholder-neutral-700 text-sm focus:outline-none"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
              {/* Обложка */}
              <div className="border border-border-subtle p-5 bg-bg-surface flex flex-col justify-between">
                <div>
                  <div className="flex items-start justify-between mb-2">
                    <label className="block text-xs uppercase tracking-wider text-neutral-300 font-medium">
                      Загрузка обложки *
                    </label>
                    {coverFile && <Check className="w-4 h-4 text-brand" />}
                  </div>
                  <p className="text-[11px] text-neutral-500 font-light leading-relaxed mb-4 max-h-36 overflow-y-auto">
                    Рекомендации по обложке: • Не используйте изображения, авторские права на которые принадлежат другим лицам, без их письменного разрешения; • Не используйте чужие обложки или бесплатные картинки со стоков, а также обложки, которые уже использовали ранее для своих релизов; • Не вводите в заблуждение. Например, нельзя использовать изображение артиста, если его нет на вашем релизе; • Не используйте изображения плохого качества. Изображения не должны быть размытыми, пиксельными, смещенными и т.д.; • Не используйте белую рамку вокруг обложки; • Не размещайте сайты, логотипы, бейджи стриминговых сервисов, штрих-коды; • Не указывайте год релиза и вообще какие-либо даты; • Не размещайте цены или бейджи, как «Сниженная цена», «Для использования в рекламных целях»; • Не размещайте на обложке ссылки на розничные или онлайн-магазины и продавцов; • Не размещайте порнографию или URL-адрес веб-сайта, который содержит порнографию или ссылки на неё; • Обложка не должна выражать или поощрять ненависть по признаку расы, религии, пола, сексуальной ориентации, национального или этнического происхождения, или другой идентичности; • В случае нецензурной лексики на обложке нужно &quot;заблюрить&quot; хотя бы один символ или закрывать «звездочками». Тех. требования: • Формат: .jpg, .png • Минимальный размер: 1400x1400px • Максимальный размер: 6000x6000px • Разрешение: не менее 72 dpi
                  </p>
                </div>
                <label className="inline-flex items-center gap-3 px-4 py-2 border border-border-subtle hover:border-border-hover text-xs uppercase tracking-wider cursor-pointer transition-colors text-white w-fit">
                  <Upload className="w-3.5 h-3.5 text-brand" />
                  <span className="truncate max-w-[200px]">
                    {coverFile ? coverFile.name : "Загрузить файл"}
                  </span>
                  <input
                    type="file"
                    required
                    accept=".jpg,.jpeg,.png"
                    onChange={handleCoverFileChange}
                    className="hidden"
                  />
                </label>
              </div>

              {/* Текст трека */}
              <div className="border border-border-subtle p-5 bg-bg-surface flex flex-col justify-between">
                <div>
                  <div className="flex items-start justify-between mb-2">
                    <label className="block text-xs uppercase tracking-wider text-neutral-300 font-medium">
                      Текст трека
                    </label>
                    {docFile && <Check className="w-4 h-4 text-brand" />}
                  </div>
                  <p className="text-[11px] text-neutral-500 font-light mb-4">
                    В формате .doc (для караоке и отображения на цифровых витринах).
                  </p>
                </div>
                <label className="inline-flex items-center gap-3 px-4 py-2 border border-border-subtle hover:border-border-hover text-xs uppercase tracking-wider cursor-pointer transition-colors text-white w-fit">
                  <Upload className="w-3.5 h-3.5 text-brand" />
                  <span className="truncate max-w-[200px]">
                    {docFile ? docFile.name : "Загрузить файл"}
                  </span>
                  <input
                    type="file"
                    accept=".doc,.docx"
                    onChange={handleDocFileChange}
                    className="hidden"
                  />
                </label>
              </div>
            </div>
          </div>

          {/* 03. Даты и авторы */}
          <div className="space-y-8">
            <div className="flex items-baseline justify-between border-b border-border-subtle pb-3">
              <div className="flex items-center gap-3">
                <span className="font-mono text-xs text-brand">03</span>
                <span className="text-xs uppercase tracking-widest font-semibold text-white">
                  Даты и авторские права
                </span>
              </div>
              <span className="text-[11px] text-neutral-500 font-light">Юридический реестр</span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-10 gap-y-8">
              <div className="border-b border-border-subtle focus-within:border-white transition-colors pb-2">
                <label className="block text-xs uppercase tracking-wider text-neutral-500 mb-1">
                  Дата создания материала
                </label>
                <input
                  type="date"
                  name="creationDate"
                  className="w-full bg-transparent text-white text-sm focus:outline-none scheme-dark"
                />
              </div>

              <div className="border-b border-border-subtle focus-within:border-white transition-colors pb-2">
                <div className="flex items-center justify-between">
                  <label className="block text-xs uppercase tracking-wider text-neutral-500 mb-1">
                    Желаемая дата релиза *
                  </label>
                  {isDateTooEarly && (
                    <span className="inline-flex items-center gap-1 text-[10px] text-brand font-mono">
                      <AlertCircle className="w-3 h-3" />
                      Менее 20 дней
                    </span>
                  )}
                </div>
                <input
                  type="date"
                  name="releaseDate"
                  required
                  value={releaseDate}
                  onChange={handleReleaseDateChange}
                  className="w-full bg-transparent text-white text-sm focus:outline-none scheme-dark"
                />
              </div>

              <div className="sm:col-span-2 border-b border-border-subtle focus-within:border-white transition-colors pb-2">
                <label className="block text-xs uppercase tracking-wider text-neutral-500 mb-1">
                  Автор музыки *
                </label>
                <span className="block text-[11px] text-neutral-500 font-light mb-2">
                  Полное настоящее имя (при наличии нескольких авторов указать через /)
                </span>
                <input
                  type="text"
                  name="musicAuthor"
                  required
                  className="w-full bg-transparent text-white placeholder-neutral-700 text-sm focus:outline-none"
                />
              </div>

              <div className="sm:col-span-2 border-b border-border-subtle focus-within:border-white transition-colors pb-2">
                <label className="block text-xs uppercase tracking-wider text-neutral-500 mb-1">
                  Автор слов *
                </label>
                <span className="block text-[11px] text-neutral-500 font-light mb-2">
                  Полное настоящее имя (при наличии нескольких авторов указать через /)
                </span>
                <input
                  type="text"
                  name="lyricsAuthor"
                  required
                  className="w-full bg-transparent text-white placeholder-neutral-700 text-sm focus:outline-none"
                />
              </div>
            </div>
          </div>

          {/* 04. Промо и гарантии */}
          <div className="space-y-8">
            <div className="flex items-baseline justify-between border-b border-border-subtle pb-3">
              <div className="flex items-center gap-3">
                <span className="font-mono text-xs text-brand">04</span>
                <span className="text-xs uppercase tracking-widest font-semibold text-white">
                  Промо и гарантии
                </span>
              </div>
              <span className="text-[11px] text-neutral-500 font-light">Финальный блок</span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-10 gap-y-8">
              <div className="border-b border-border-subtle focus-within:border-white transition-colors pb-2">
                <label className="block text-xs uppercase tracking-wider text-neutral-500 mb-1">
                  Таймкод отрывка для TikTok
                </label>
                <input
                  type="text"
                  name="tiktokTimestamp"
                  placeholder="0:45 - 1:15"
                  className="w-full bg-transparent text-white placeholder-neutral-700 text-sm focus:outline-none"
                />
              </div>

              <div className="border-b border-border-subtle focus-within:border-white transition-colors pb-2">
                <label className="block text-xs uppercase tracking-wider text-neutral-500 mb-1">
                  Таймкод рингтона
                </label>
                <input
                  type="text"
                  name="ringtoneTimestamp"
                  placeholder="0:00 - 0:30"
                  className="w-full bg-transparent text-white placeholder-neutral-700 text-sm focus:outline-none"
                />
              </div>
            </div>

            <div className="pt-2">
              <label className="flex items-center gap-3 cursor-pointer group">
                <input
                  type="checkbox"
                  name="hasExplicitLyrics"
                  className="w-4 h-4 bg-transparent border border-border-subtle accent-brand rounded-none cursor-pointer"
                />
                <span className="text-xs text-neutral-400 group-hover:text-white transition-colors">
                  Текст содержит нецензурную лексику
                </span>
              </label>
            </div>

            <div className="space-y-4 pt-6 border-t border-border-subtle">
              <span className="block text-xs uppercase tracking-wider text-neutral-300 font-medium">
                Подтверждение
              </span>
              <p className="text-[11px] text-neutral-500 font-light leading-relaxed">
                Автор и исполнитель музыкального произведения гарантирует, что произведение не содержит пропаганду незаконных деяний и/или антиобщественного поведения, экстремизма; не дискредитирует, оскорбляет, порочит честь и достоинство или деловую репутацию третьих лиц; не описывает средства и/или способы суицида или подстрекательству к совершению таких действий.
              </p>
              <label className="flex items-center gap-3 cursor-pointer group pt-1">
                <input
                  type="checkbox"
                  required
                  className="w-4 h-4 bg-transparent border border-border-subtle accent-brand rounded-none cursor-pointer"
                />
                <span className="text-xs text-neutral-400 group-hover:text-white transition-colors">
                  Подтверждаю
                </span>
              </label>
            </div>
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