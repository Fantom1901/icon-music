import Image from "next/image";
import React from "react";

import type { BusinessCase } from "@/types/business";

export type CaseCardProps = BusinessCase;

export const CaseCard: React.FC<CaseCardProps> = ({
                                                    client,
                                                    task,
                                                    imageSrc,
                                                  }) => {
  return (
    <div className="group flex flex-col">
      {/* Квадратный медиа-контейнер (ассоциация с обложкой релиза / винила) */}
      <div className="relative w-full aspect-square bg-[#0f0f0f] border border-neutral-900/80 overflow-hidden mb-4">
        <Image
          src={imageSrc}
          alt={client}
          fill
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
          className="object-cover transition-opacity duration-300 group-hover:opacity-90"
        />
      </div>

      {/* Текстовый блок как кредитсы в релизе */}
      <div className="flex flex-col gap-1">
        <h3 className="font-unbounded text-base font-semibold text-white tracking-normal">
          {client}
        </h3>
        <p className="text-xs text-neutral-400 font-normal leading-relaxed">
          {task}
        </p>
      </div>
    </div>
  );
};