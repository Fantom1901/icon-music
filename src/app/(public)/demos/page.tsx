import { ArrowLeft } from "lucide-react";
import Link from "next/link";
import React from "react";

import { DemoForm } from "@/components/forms/demo-form";
import { createPageMetadata } from "@/lib/seo";

import type { Metadata } from "next";

export const metadata: Metadata = createPageMetadata({
  title: "Отправка демо | ICON MUSIC",
  description:
    "Отправьте своё демо или готовый трек и получите бесплатную консультацию по исполнению, сведению и звучанию.",
  path: "/demos",
});

export default function DemoStandalonePage() {
  return (
    <div className="min-h-[80vh] flex items-center justify-center px-4 py-16">
      <div className="w-full max-w-md bg-[#f7f7f8] border border-neutral-300 p-8 text-neutral-900 shadow-2xl">
        <Link
          href="/"
          className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-neutral-500 hover:text-black mb-6 transition-colors"
        >
          <ArrowLeft className="w-3.5 h-3.5" /> На главную
        </Link>

        <h1 className="font-unbounded text-2xl font-bold tracking-tight text-neutral-900 mb-2">
          Отправка демо
        </h1>
        <p className="text-xs sm:text-sm text-neutral-600 leading-relaxed font-light mb-6">
          Пришли свое демо или готовый трек и получи от нас бесплатную
          консультацию по исполнению, сведению и общему звучанию трека.
        </p>

        <DemoForm />
      </div>
    </div>
  );
}
