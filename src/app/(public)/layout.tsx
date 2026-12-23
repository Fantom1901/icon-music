import React from "react";

import { Footer } from "@components/layout/footer";
import { Header } from "@components/layout/header";
import "@/app/globals.css";

interface PublicLayoutProps {
  children: React.ReactNode;
  modal: React.ReactNode;
}

export default function PublicLayout({
                                       children,
                                       modal,
                                     }: PublicLayoutProps) {
  return (
    <div className="min-h-screen bg-black text-white flex flex-col">
      <Header />
      <main className="flex-1">{children}</main>
      {modal}
      <Footer />
    </div>
  );
}