import { cookies } from "next/headers";
import { ambilAnggota } from "@/data/ambil";

export default async function DaftarAnggota({
  ekskulId,
}: {
  ekskulId: number;
}) {
  const anggotaList = await ambilAnggota(ekskulId);

  const cookieStore = await cookies();
  const namaCookie = cookieStore.get("nama")?.value ?? "";

  if (anggotaList.length === 0) {
    return (
      <p className="text-sm text-slate-500 dark:text-slate-400">
        Belum ada anggota terdaftar.
      </p>
    );
  }

  return (
    <table className="w-full overflow-hidden rounded-xl border border-slate-200 bg-white text-sm dark:border-slate-800 dark:bg-slate-900">
      <thead className="bg-slate-100 text-left dark:bg-slate-800">
        <tr>
          <th className="p-2">#</th>
          <th className="p-2">Nama</th>
          <th className="p-2">Kelas</th>
        </tr>
      </thead>
      <tbody>
        {anggotaList.map((p) => {
          const isKamu =
            namaCookie && p.nama.toLowerCase() === namaCookie.toLowerCase();
          return (
            <tr
              key={p.nomor}
              className="border-t border-slate-200 dark:border-slate-800"
            >
              <td className="p-2">{p.nomor}</td>
              <td className="flex items-center gap-2 p-2">
                {p.nama}
                {isKamu && (
                  <span className="rounded bg-green-100 px-1.5 py-0.5 text-xs font-semibold text-green-700 dark:bg-green-950 dark:text-green-300">
                    Kamu
                  </span>
                )}
              </td>
              <td className="p-2">{p.kelas}</td>
            </tr>
          );
        })}
      </tbody>
    </table>
  );
}
