import { type Metadata } from "next";
import { ambilSemuaEkskul } from "@/data/ambil";
import { pendaftar } from "@/data/ekskul";
import KartuEkskul from "@/components/KartuEkskul";
import KontrolKatalog from "@/components/KontrolKatalog";

export const metadata: Metadata = {
  title: "Katalog Ekskul",
};

type PageProps = {
  searchParams: Promise<{
    cari?: string;
    kategori?: string;
    hari?: string;
  }>;
};

export default async function PageEkskul({ searchParams }: PageProps) {
  const { cari, kategori, hari } = await searchParams;
  const semuaEkskul = await ambilSemuaEkskul();

  const hitungPendaftar = (id: number) =>
    pendaftar.filter((p) => p.ekskulId === id).length;

  const hasilFilter = semuaEkskul.filter((item) => {
    const matchCari =
      !cari ||
      item.nama.toLowerCase().includes(cari.toLowerCase()) ||
      item.pembina.toLowerCase().includes(cari.toLowerCase());
    const matchKategori =
      !kategori || kategori === "Semua" || item.kategori === kategori;
    const matchHari = !hari || hari === "Semua" || item.hari === hari;

    return matchCari && matchKategori && matchHari;
  });

  return (
    <div>
      <h1 className="mb-4 text-2xl font-bold">Katalog Ekskul</h1>

      <p className="mb-3 text-sm text-slate-500 dark:text-slate-400">
        {pendaftar.length} pendaftaran masuk lewat EkskulKu
      </p>

      <KontrolKatalog cari={cari} kategori={kategori} hari={hari} />

      <p className="mb-3 text-sm text-slate-500 dark:text-slate-400">
        {hasilFilter.length} ekskul ditemukan
      </p>

      {hasilFilter.length === 0 ? (
        <p className="text-slate-500 dark:text-slate-400">
          Tidak ada ekskul yang cocok.
        </p>
      ) : (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {hasilFilter.map((item) => (
            <KartuEkskul
              key={item.id}
              ekskul={item}
              jumlahPendaftar={hitungPendaftar(item.id)}
            />
          ))}
        </div>
      )}
    </div>
  );
}
