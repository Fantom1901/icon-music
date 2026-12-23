// Logo.tsx
import Image from "next/image";
import React from "react";

import logoImg from "../../../../public/images/icon.png";

export const Logo: React.FC = () => {
  return (
    <Image
      src={logoImg}
      alt="Логотип"
      sizes="40px"
      priority
      className="h-full w-auto object-contain"
    />
  );
};