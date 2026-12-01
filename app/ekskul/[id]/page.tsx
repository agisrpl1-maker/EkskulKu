import { Suspense } from "react";
import { notFound } from "next/navigation";
import { cookies } from "next/headers";
import { ekskul, JAM_SESI, pendaftar } from "@/data/ekskul";
import { ambilEkskul } from "@/data/ambil";
import FormPendaftaran from "@/components/FormPendaftaran";
import DaftarAnggota from "@/components/DaftarAnggota";
import { type Metadata } from "next";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>;
}): Promise<Metadata> {
  const { id } = await params;
  const item = ekskul.find((e) => e.id === Number(id));
  if (!item) return { title: "Ekskul tidak ditemukan" };
  return {
    title: item.nama,
    description: `${item.kategori} setiap ${item.hari} sesi ${item.sesi} (${JAM_SESI[item.sesi]}) bersama ${item.pembina}.`,
  };
}

export default async function DetailEkskul({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const ekskulId = Number(id);
  if (isNaN(ekskulId)) {
    notFound();
  }

  const item = await ambilEkskul(ekskulId);
  if (!item) notFound();

  const jumlahPendaftar = pendaftar.filter((p) => p.ekskulId === item.id).length;
  const sisa = Math.max(0, item.kuota - jumlahPendaftar);

  const cookieStore = await cookies();
  const namaAwal = cookieStore.get("nama")?.value ?? "";
  const kelasAwal = cookieStore.get("kelas")?.value ?? "";

  return (
    <article className="rounded-xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900">
      <span className="rounded bg-blue-100 px-2 py-0.5 text-xs text-blue-700 dark:bg-blue-950 dark:text-blue-300">
        {item.kategori}
      </span>
      <h1 className="mt-2 text-3xl font-bold">{item.nama}</h1>
      <p className="mt-1 text-slate-500 dark:text-slate-400">
        {item.hari} · Sesi {item.sesi} ({JAM_SESI[item.sesi]})
      </p>
      <p className="mt-4 text-xl font-semibold">{item.pembina}</p>
      <p className="text-slate-600 dark:text-slate-300">
        Sisa {sisa} dari {item.kuota} kuota
      </p>
      <p className="text-sm text-slate-500 dark:text-slate-400">
        {jumlahPendaftar} pendaftaran masuk lewat EkskulKu
      </p>

      <FormPendaftaran
        ekskul={item}
        sisa={sisa}
        namaAwal={namaAwal}
        kelasAwal={kelasAwal}
      />

      <section className="mt-6 border-t border-slate-200 pt-4 dark:border-slate-800">
        <h2 className="mb-3 font-semibold">Anggota terdaftar</h2>
        <Suspense
          fallback={
            <p className="text-sm text-slate-500 dark:text-slate-400">
              Memuat anggota terdaftar...
            </p>
          }
        >
          <DaftarAnggota ekskulId={item.id} />
        </Suspense>
      </section>
    </article>
  );
}
