"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const menu = [
  { href: "/", teks: "Beranda" },
  { href: "/ekskul", teks: "Ekskul" },
  { href: "/saya", teks: "Saya" },
];

export default function Navbar() {
  const pathname = usePathname();
  return (
    <nav className="flex flex-wrap items-center gap-6 border-b border-slate-200 bg-white px-6 py-3 dark:border-slate-800 dark:bg-slate-900">
      <span className="text-lg font-bold text-blue-600 dark:text-blue-400">
        EkskulKu
      </span>
      {menu.map((m) => (
        <Link
          key={m.href}
          href={m.href}
          className={
            pathname === m.href
              ? "font-semibold text-blue-600 dark:text-blue-400"
              : "text-slate-600 hover:text-blue-600 dark:text-slate-300 dark:hover:text-blue-400"
          }
        >
          {m.teks}
        </Link>
      ))}
    </nav>
  );
}
