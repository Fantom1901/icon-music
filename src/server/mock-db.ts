/**
 * In-memory mock store implementing `docs/api-contract.md`.
 * Заменяется реальным бэкендом через NEXT_PUBLIC_API_URL.
 */

export type MockRow = { id: string } & Record<string, unknown>;

export type SubmissionStatus = "new" | "in_progress" | "done" | "rejected";

type Store = Record<string, MockRow[]>;

const seed: Store = {
  demos: [
    {
      id: "demo-001",
      name: "Пример артиста",
      phone: "+7 (900) 000-00-01",
      status: "new",
      submittedAt: "2026-11-02T10:00:00Z",
      demos: [{ name: "demo-track.mp3", url: "/uploads/demo-track.mp3" }],
    },
  ],
  requests: [
    {
      id: "request-001",
      name: "Пример обращения",
      phone: "",
      email: "hello@example.com",
      message: "Демонстрационное сообщение из формы в футере.",
      status: "new",
      submittedAt: "2026-11-02T10:00:00Z",
    },
  ],
  "label-applications": [
    {
      id: "label-001",
      artistName: "Пример артиста / проекта",
      location: "Владивосток",
      phone: "+7 (900) 000-00-03",
      email: "artist@example.com",
      about: "Демонстрационный рассказ об артисте и его проекте.",
      pastProjects: "Описание предыдущих проектов и опыта работы.",
      streamingLinks: ["https://example.com/artist"],
      releaseAchievements: "Пример достижений релизов.",
      releaseSchedule: "Январь — сингл «Название»\nМарт — EP «Название»",
      plannedMusic: "Описание музыки, которую планирует выпускать артист.",
      collaboration: "Ожидания от сотрудничества с лейблом.",
      socialLinks: ["https://example.com/social"],
      promoVisuals: [{ name: "promo-visual.jpg", url: "/uploads/promo-visual.jpg" }],
      demos: [{ name: "label-demo.mp3", url: "/uploads/label-demo.mp3" }],
      status: "new",
      submittedAt: "2026-11-02T10:00:00Z",
    },
  ],
  "distribution-submissions": [
    {
      id: "release-001",
      type: "release",
      status: "new",
      submittedAt: "2026-11-02T10:00:00Z",
      release: {
        email: "artist@example.com",
        phone: "+7 (900) 000-00-00",
        artistName: "Yasan",
        releaseTitle: "Плен",
        genre: "Рэп",
        version: "Original",
        distributionType: "Базовая",
        releaseType: "Single",
        tracks: ["Плен"],
        trackUrl: "https://example.com/track",
        releaseDate: "2026-12-01",
        musicAuthor: "Yasan",
        lyricsAuthor: "Yasan",
        hasExplicitLyrics: false,
        coverFile: { name: "cover.jpg", url: "/uploads/cover.jpg" },
        docFile: { name: "release.pdf", url: "/uploads/release.pdf" },
      },
    },
  ],
  tracks: [
    {
      id: "kasper-nevynosimo",
      artist: "Kasper",
      title: "Невыносимо",
      duration: "2:48",
      yandexMusicUrl: "https://music.yandex.ru/track/128186361",
      order: 1,
    },
    {
      id: "yasan-plen",
      artist: "Yasan",
      title: "Плен",
      duration: "2:34",
      yandexMusicUrl: "https://music.yandex.ru/track/110030127",
      order: 2,
    },
  ],
  reviews: [
    {
      id: "hollyflame",
      name: "HOLLYFLAME",
      role: "Музыкальный артист",
      badge: "2 млн прослушиваний в месяц на Яндекс Музыке",
      avatar: "/images/reviews/hollyflame.jpeg",
      text: "Спасибо за тёплый приём и помощь с записью!",
      order: 1,
    },
    {
      id: "kolya-marina",
      name: "Коля «Женат на Марине»",
      role: "Инфлюенсер, автор контента",
      badge: "2 млн подписчиков",
      avatar: "/images/reviews/zhena-na-marine.jpeg",
      text: "Работать комфортно, атмосфера топ.",
      order: 2,
    },
  ],
  services: [
    {
      id: "01",
      title: "Запись вокала и инструментов",
      description: "Запись вокала, живых инструментов, подкастов.",
      icon: "Mic",
      audience: "studio",
      order: 1,
    },
    {
      id: "b01",
      title: "Озвучка роликов и автоответчиков",
      description: "Озвучка рекламы профессиональным дикторским голосом.",
      icon: "Mic",
      audience: "business",
      order: 1,
    },
  ],
  pricing: [
    {
      id: "p1",
      title: "Запись вокала и инструментов",
      subtitle: "Аренда тон-зала с профессиональным звукоинженером",
      price: "1 500 ₽",
      unit: "/ час",
      order: 1,
    },
    {
      id: "p2",
      title: "Аранжировка / Бит на заказ",
      subtitle: "Эксклюзивный продакшн с передачей полных авторских прав",
      price: "от 8 000 ₽",
      order: 2,
    },
  ],
  gallery: [
    {
      id: "control-room",
      title: "Главная аппаратная",
      category: "Control Room A",
      src: "/images/gallery/studia-zvukozapisi-vladivostok-apparatnaya-icon-music.jpg",
      alt: "Главная аппаратная студии ICON MUSIC",
      className: "lg:col-span-7",
      order: 1,
    },
    {
      id: "vocal-booth",
      title: "Вокальная комната",
      category: "Acoustic Booth",
      src: "/images/gallery/vokalnaya-komnata-ton-zal-vladivostok-icon-music.jpg",
      alt: "Акустическая вокальная кабина ICON MUSIC",
      className: "lg:col-span-5",
      order: 2,
    },
  ],
};

const globalStore = globalThis as typeof globalThis & { __iconMockDb?: Store };

if (!globalStore.__iconMockDb) {
  globalStore.__iconMockDb = structuredClone(seed);
}

const store: Store = globalStore.__iconMockDb;

export const RESOURCES = Object.keys(seed);

export function isResource(resource: string): boolean {
  return resource in store;
}

export function listResource(resource: string): MockRow[] {
  return store[resource] ?? [];
}

export function getResource(resource: string, id: string): MockRow | undefined {
  return listResource(resource).find((row) => row.id === id);
}

export function createResource(
  resource: string,
  data: Record<string, unknown>
): MockRow {
  const rows = store[resource];

  if (!rows) {
    throw new Error(`Unknown resource: ${resource}`);
  }

  const row: MockRow = {
    id: String(data.id ?? `${resource}-${Date.now()}`),
    ...data,
  };

  rows.push(row);

  return row;
}

export function updateResource(
  resource: string,
  id: string,
  data: Record<string, unknown>
): MockRow | undefined {
  const rows = store[resource];
  const index = rows?.findIndex((row) => row.id === id) ?? -1;

  if (!rows || index < 0) {
    return undefined;
  }

  rows[index] = { ...rows[index], ...data, id };

  return rows[index];
}

export function deleteResource(resource: string, id: string): boolean {
  const rows = store[resource];

  if (!rows) {
    return false;
  }

  const index = rows.findIndex((row) => row.id === id);

  if (index < 0) {
    return false;
  }

  rows.splice(index, 1);

  return true;
}
