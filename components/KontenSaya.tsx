import { cookies } from "next/headers";
import Link from "next/link";
import { ekskul, JAM_SESI, pendaftar } from "@/data/ekskul";
import { batalkanPendaftaranAction } from "@/app/actions";

export default async function KontenSaya() {
  const cookieStore = await cookies();
  const nama = cookieStore.get("nama")?.value ?? "";
  const kelas = cookieStore.get("kelas")?.value ?? "";

  if (!nama || !kelas) {
    return (
      <p className="text-slate-500 dark:text-slate-400">
        Belum ada ekskul yang diikuti.{" "}
        <Link
          href="/ekskul"
          className="text-blue-600 hover:underline dark:text-blue-400"
        >
          Pilih ekskul
        </Link>
      </p>
    );
  }

  const pendaftaranSaya = pendaftar.filter(
    (p) =>
      p.nama.toLowerCase() === nama.toLowerCase() &&
      p.kelas.toLowerCase() === kelas.toLowerCase()
  );

  const ekskulSayaList = pendaftaranSaya
    .map((p) => {
      const item = ekskul.find((e) => e.id === p.ekskulId);
      return item ? { ...item, pendaftarId: p.nomor } : null;
    })
    .filter((item): item is NonNullable<typeof item> => item !== null);

  return (
    <div>
      <p className="mb-4 font-medium text-slate-700 dark:text-slate-300">
        Halo, {nama} ({kelas})!
      </p>

      {ekskulSayaList.length === 0 ? (
        <p className="text-slate-500 dark:text-slate-400">
          Belum ada ekskul yang diikuti.{" "}
          <Link
            href="/ekskul"
            className="text-blue-600 hover:underline dark:text-blue-400"
          >
            Pilih ekskul
          </Link>
        </p>
      ) : (
        <>
          <p className="mb-3 text-sm text-slate-500 dark:text-slate-400">
            {ekskulSayaList.length} ekskul diikuti
          </p>
          <table className="w-full overflow-hidden rounded-xl border border-slate-200 bg-white text-sm dark:border-slate-800 dark:bg-slate-900">
            <thead className="bg-slate-100 text-left dark:bg-slate-800">
              <tr>
                <th className="p-2">#</th>
                <th className="p-2">Ekskul</th>
                <th className="p-2">Kategori</th>
                <th className="p-2">Jadwal</th>
                <th className="p-2">Pembina</th>
                <th className="p-2"></th>
              </tr>
            </thead>
            <tbody>
              {ekskulSayaList.map((item) => (
                <tr
                  key={item.pendaftarId}
                  className="border-t border-slate-200 dark:border-slate-800"
                >
                  <td className="p-2">{item.pendaftarId}</td>
                  <td className="p-2">
                    <Link
                      href={`/ekskul/${item.id}`}
                      className="text-blue-600 hover:underline dark:text-blue-400"
                    >
                      {item.nama}
                    </Link>
                  </td>
                  <td className="p-2">{item.kategori}</td>
                  <td className="p-2">
                    {item.hari} · Sesi {item.sesi} ({JAM_SESI[item.sesi]})
                  </td>
                  <td className="p-2">{item.pembina}</td>
                  <td className="p-2">
                    <form
                      action={batalkanPendaftaranAction.bind(
                        null,
                        item.pendaftarId
                      )}
                    >
                      <button
                        type="submit"
                        className="text-xs text-red-600 underline dark:text-red-400"
                      >
                        Batalkan
                      </button>
                    </form>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </>
      )}
    </div>
  );
}
