"use client";

import React from "react";

import { Card } from "@/components/ui/card";

import type { LucideIcon } from "lucide-react";

export interface ServiceCardProps {
  id: string;
  title: string;
  description: string;
  icon: LucideIcon;
}

export const ServiceCard: React.FC<ServiceCardProps> = ({
                                                          id,
                                                          title,
                                                          description,
                                                          icon: Icon,
                                                        }) => {
  return (
    <Card className="flex flex-col justify-between p-6 sm:p-8">
      <div>
        {/* Верхняя строка: иконка и технический номер */}
        <div className="flex items-center justify-between mb-6">
          <div className="text-[#f4b339]">
            <Icon className="w-7 h-7 stroke-[1.5]" />
          </div>
          <span className="text-xs font-mono tracking-widest text-neutral-600">
            {id}
          </span>
        </div>

        {/* Заголовок услуги */}
        <h3 className="font-unbounded text-lg sm:text-xl font-bold text-white mb-3 tracking-tight">
          {title}
        </h3>

        {/* Описание */}
        <p className="text-neutral-400 text-sm leading-relaxed font-light">
          {description}
        </p>
      </div>
    </Card>
  );
};

export default ServiceCard;