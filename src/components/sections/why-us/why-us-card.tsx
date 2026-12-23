"use client";

import React from "react";

import { Card } from "@/components/ui/card";

export interface WhyUsCardProps {
  id: string;
  title: string;
  description: string;
}

export const WhyUsCard: React.FC<WhyUsCardProps> = ({
                                                      id,
                                                      title,
                                                      description,
                                                    }) => {
  return (
    <Card className="flex flex-col p-5 sm:p-6">
      <div className="flex items-center justify-between mb-3">
        <h3 className="font-unbounded text-base sm:text-lg font-bold text-white tracking-tight">
          {title}
        </h3>
        <span className="text-xs font-mono text-[#f4b339] tracking-wider">
          {id}
        </span>
      </div>
      <p className="text-xs sm:text-sm text-neutral-400 font-light leading-relaxed">
        {description}
      </p>
    </Card>
  );
};

export default WhyUsCard;