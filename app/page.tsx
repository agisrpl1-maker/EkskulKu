import Link from "next/link";
import { ekskul, pendaftar } from "@/data/ekskul";
import KartuEkskul from "@/components/KartuEkskul";

export default function Beranda() {
  const terdekat = ekskul.slice(0, 3);

  const hitungPendaftar = (id: number) =>
    pendaftar.filter((p) => p.ekskulId === id).length;

  return (
    <div>
      <section className="py-12 text-center">
        <h1 className="text-4xl font-bold">Temukan ekskul seru di sekolahmu</h1>
        <p className="mt-3 text-slate-600 dark:text-slate-400">
          Olahraga, seni, akademik, dan teknologi. Daftar kegiatannya di sini.
        </p>
        <Link
          href="/ekskul"
          className="mt-6 inline-block rounded-lg bg-blue-600 px-5 py-2.5 font-medium text-white hover:bg-blue-700"
        >
          Lihat semua ekskul
        </Link>
      </section>
      <h2 className="mb-3 text-xl font-semibold">Ekskul pilihan</h2>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {terdekat.map((e) => (
          <KartuEkskul
            key={e.id}
            ekskul={e}
            jumlahPendaftar={hitungPendaftar(e.id)}
          />
        ))}
      </div>
    </div>
  );
}
