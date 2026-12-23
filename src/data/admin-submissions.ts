import type { DemoSubmission } from "@/types/demo";
import type { LabelApplication } from "@/types/label";
import type { GeneralSubmission } from "@/types/submission";

export const demoSubmissions: DemoSubmission[] = [
  {
    id: "demo-001",
    name: "Пример артиста",
    phone: "+7 (900) 000-00-01",
    submittedAt: "02.11.2026",
    demos: [{ name: "demo-track.mp3" }],
  },
];

export const generalSubmissions: GeneralSubmission[] = [
  {
    id: "request-001",
    name: "Пример обращения",
    phone: "+7 (900) 000-00-02",
    email: "hello@example.com",
    message: "Демонстрационное сообщение из формы в футере.",
    submittedAt: "02.11.2026",
  },
];

export const labelApplications: LabelApplication[] = [
  {
    id: "label-001",
    artistName: "Пример артиста / проекта",
    about: "Демонстрационный рассказ об артисте и его проекте.",
    location: "Город, страна",
    pastProjects: "Описание предыдущих проектов и опыта работы.",
    streamingLinks: ["https://example.com/artist"],
    releaseAchievements: "Пример достижений релизов на музыкальных площадках.",
    promoVisuals: [{ name: "promo-visual.jpg" }],
    releaseSchedule: "Январь — сингл «Название»\nМарт — EP «Название»",
    plannedMusic: "Описание музыки, которую артист планирует выпускать.",
    demos: [{ name: "label-demo.mp3" }],
    collaboration: "Ожидания артиста от сотрудничества с лейблом.",
    socialLinks: ["https://example.com/social"],
    phone: "+7 (900) 000-00-03",
    email: "artist@example.com",
    submittedAt: "02.11.2026",
  },
];
