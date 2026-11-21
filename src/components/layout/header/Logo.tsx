// Logo.tsx
import React from "react";
import Image from "next/image";
import logoImg from "../../../../public/images/icon.png";

export const Logo: React.FC = () => {
  return (
    <Image
      src={logoImg}
      alt="Логотип"
      priority
      className="h-full w-auto object-contain"
    />
  );
};