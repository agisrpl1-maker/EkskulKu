import { Suspense } from "react";
import { type Metadata } from "next";
import KontenSaya from "@/components/KontenSaya";

export const metadata: Metadata = {
  title: "Ekskul Saya",
};

export default function PageSaya() {
  return (
    <div>
      <h1 className="mb-2 text-2xl font-bold">Ekskul Saya</h1>

      <Suspense
        fallback={
          <p className="text-sm text-slate-500 dark:text-slate-400">
            Memuat ekskul saya...
          </p>
        }
      >
        <KontenSaya />
      </Suspense>
    </div>
  );
}
