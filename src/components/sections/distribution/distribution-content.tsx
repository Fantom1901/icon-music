"use client";

import React, { useState } from "react";

import { DistributionHero } from "@/components/sections/distribution/distribution-hero";
import { PitchingForm } from "@/components/sections/distribution/pitching-form";
import { ReleaseForm } from "@/components/sections/distribution/release-form";

import type { DistributionTab } from "@/types/distribution";

export function DistributionContent() {
  const [activeTab, setActiveTab] = useState<DistributionTab>("release");

  return (
    <main className="min-h-screen bg-black text-white">
      <DistributionHero activeTab={activeTab} onTabChange={setActiveTab} />
      {activeTab === "release" ? <ReleaseForm /> : <PitchingForm />}
    </main>
  );
}
