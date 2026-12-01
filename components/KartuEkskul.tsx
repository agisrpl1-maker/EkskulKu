import Link from "next/link";
import { type Ekskul, JAM_SESI } from "@/data/ekskul";

type Props = {
  ekskul: Ekskul;
  jumlahPendaftar: number;
};

export default function KartuEkskul({ ekskul, jumlahPendaftar }: Props) {
  const sisa = ekskul.kuota - jumlahPendaftar;
  const laris = sisa > 0 && jumlahPendaftar / ekskul.kuota >= 0.5;

  return (
    <div className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm dark:border-slate-800 dark:bg-slate-900">
      <span className="rounded bg-blue-100 px-2 py-0.5 text-xs text-blue-700 dark:bg-blue-950 dark:text-blue-300">
        {ekskul.kategori}
      </span>
      {laris && (
        <span className="ml-2 rounded bg-amber-100 px-2 py-0.5 text-xs font-medium text-amber-700 dark:bg-amber-950 dark:text-amber-300">
          Laris
        </span>
      )}
      <h3 className="mt-2 text-lg font-semibold">{ekskul.nama}</h3>
      <p className="text-sm text-slate-500 dark:text-slate-400">
        {ekskul.hari} • Sesi {ekskul.sesi} ({JAM_SESI[ekskul.sesi]})
      </p>
      <p className="mt-2 font-medium">{ekskul.pembina}</p>
      <p
        className={
          sisa <= 0
            ? "text-sm text-red-600 dark:text-red-400"
            : "text-sm text-green-700 dark:text-green-400"
        }
      >
        {sisa <= 0 ? "Kuota Habis" : `Sisa ${sisa} kuota`}
      </p>
      <Link
        href={`/ekskul/${ekskul.id}`}
        className="mt-3 inline-block rounded bg-blue-600 px-3 py-1.5 text-sm text-white hover:bg-blue-700"
      >
        Lihat Detail
      </Link>
    </div>
  );
}
