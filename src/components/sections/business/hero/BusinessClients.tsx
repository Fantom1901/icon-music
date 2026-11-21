import React from "react";

const CLIENTS = [
  "РусГидро",
  "Пятёрочка",
  "ТЦ «Манэра»",
  "Venta",
  "Ресторан «Улис»",
  "AM Автошкола",
];

export const BusinessClients: React.FC = () => {
  return (
    <div className="pt-8 border-t border-neutral-900">
      <span className="block text-xs font-mono tracking-widest uppercase text-neutral-600 mb-3">
        Клиенты студии
      </span>
      <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
        {CLIENTS.map((client) => (
          <span
            key={client}
            className="text-xs font-mono tracking-wider text-neutral-400"
          >
            {client}
          </span>
        ))}
      </div>
    </div>
  );
};