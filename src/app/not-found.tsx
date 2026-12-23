// src/app/not-found.tsx
import Link from "next/link";

// globals.css больше не подключён в корневом layout (чтобы Tailwind не ломал
// AntD в /admin), поэтому для 404 подключаем его локально.
import "./globals.css";

export default function NotFound() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-black text-white px-4 text-center">
      <h1 className="text-7xl font-bold tracking-tight mb-4">404</h1>
      <p className="text-lg text-neutral-400 mb-8 max-w-md">
        Страница не найдена или была перемещена.
      </p>
      <Link
        href="/"
        className="px-6 py-3 bg-white text-black font-medium rounded-lg hover:bg-neutral-200 transition-colors"
      >
        Вернуться на главную
      </Link>
    </div>
  );
}