"use client";

import { useRouter } from "next/navigation";
import React from "react";

import { DemoForm } from "@/components/forms/demo-form";
import { Modal } from "@/components/ui/modal";

export default function DemoModalPage() {
  const router = useRouter();

  return (
    <Modal className="bg-[#f7f7f8] border-neutral-300 text-neutral-900 !max-w-md shadow-2xl">
      <div className="mb-6">
        <h2 className="font-unbounded text-2xl font-bold tracking-tight text-neutral-900 mb-2">
          Отправка демо
        </h2>
        <p className="text-xs sm:text-sm text-neutral-600 leading-relaxed font-light">
          Пришли свое демо или готовый трек и получи от нас бесплатную
          консультацию по исполнению, сведению и общему звучанию трека.
        </p>
      </div>

      <DemoForm onSuccess={() => router.back()} />
    </Modal>
  );
}