import Form from "next/form";
import { DAFTAR_KATEGORI, DAFTAR_HARI } from "@/data/ekskul";

type Props = {
  cari?: string;
  kategori?: string;
  hari?: string;
};

export default function KontrolKatalog({
  cari = "",
  kategori = "Semua",
  hari = "Semua",
}: Props) {
  return (
    <Form action="/ekskul" className="mb-4 flex flex-wrap items-center gap-3">
      <input
        name="cari"
        defaultValue={cari}
        placeholder="Cari ekskul..."
        className="rounded border border-slate-300 bg-white px-3 py-2 text-slate-900 placeholder:text-slate-400 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100 dark:placeholder:text-slate-500"
      />
      <select
        name="kategori"
        defaultValue={kategori}
        className="rounded border border-slate-300 bg-white px-3 py-2 text-slate-900 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100"
      >
        <option value="Semua">Semua</option>
        {DAFTAR_KATEGORI.map((k) => (
          <option key={k} value={k}>
            {k}
          </option>
        ))}
      </select>
      <select
        name="hari"
        defaultValue={hari}
        className="rounded border border-slate-300 bg-white px-3 py-2 text-slate-900 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100"
      >
        <option value="Semua">Semua hari</option>
        {DAFTAR_HARI.map((h) => (
          <option key={h} value={h}>
            {h}
          </option>
        ))}
      </select>
      <button className="rounded bg-blue-600 px-4 py-2 text-white hover:bg-blue-700">
        Terapkan
      </button>
    </Form>
  );
}
