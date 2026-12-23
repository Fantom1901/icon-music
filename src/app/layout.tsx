// src/app/layout.tsx
import type { Metadata } from "next";
import { Inter, Unbounded } from "next/font/google";
import React from "react";
import "./globals.css";

export const metadata: Metadata = {
  title: "ICON Music",
  description: "ICON Music — музыкальный лейбл и дистрибуция",
};

const inter = Inter({
  subsets: ["latin", "cyrillic"],
  variable: "--font-inter",
  display: "swap",
});

const unbounded = Unbounded({
  subsets: ["latin", "cyrillic"],
  variable: "--font-unbounded",
  display: "swap",
});

export default function RootLayout({
                                     children,
                                   }: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ru" className={`${inter.variable} ${unbounded.variable}`}>
      <body className="antialiased bg-black text-white">{children}</body>
    </html>
  );
}