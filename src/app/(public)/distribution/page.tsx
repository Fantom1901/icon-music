"use client";

import React, { useState } from "react";
import { DistributionHero } from "@/components/sections/distribution/distribution-hero";
import { ReleaseForm } from "@/components/sections/distribution/release-form";
import { PitchingForm } from "@/components/sections/distribution/pitching-form";
// import { Contacts } from "@/components/sections/shared/contacts";

export default function DistributionPage() {
  const [activeTab, setActiveTab] = useState<"release" | "pitching">("release");

  return (
    <main className="min-h-screen bg-black text-white">
      <DistributionHero activeTab={activeTab} onTabChange={setActiveTab} />
      {activeTab === "release" ? <ReleaseForm /> : <PitchingForm />}
      {/*<Contacts />*/}
    </main>
  );
}