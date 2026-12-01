"use client";

import { useActionState } from "react";
import { daftarEkskulAction, type ActionState } from "@/app/actions";
import { type Ekskul } from "@/data/ekskul";

type Props = {
  ekskul: Ekskul;
  sisa: number;
  namaAwal: string;
  kelasAwal?: string;
};

const initialState: ActionState = {};

export default function FormPendaftaran({
  ekskul,
  sisa,
  namaAwal,
  kelasAwal = "",
}: Props) {
  const actionWithId = daftarEkskulAction.bind(null, ekskul.id);
  const [state, formAction, isPending] = useActionState(
    actionWithId,
    initialState
  );

  const defaultNama = state?.values?.nama ?? namaAwal;
  const defaultKelas = state?.values?.kelas ?? kelasAwal;

  if (sisa === 0) {
    return (
      <p className="mt-6 font-medium text-red-600 dark:text-red-400">
        Kuota ekskul sudah penuh.
      </p>
    );
  }

  return (
    <form
      action={formAction}
      className="mt-6 space-y-3 border-t border-slate-200 pt-4 dark:border-slate-800"
    >
      <h2 className="text-lg font-semibold">Daftar ekskul</h2>

      <div>
        <input
          type="text"
          name="nama"
          defaultValue={defaultNama}
          placeholder="Nama lengkap"
          className="block w-full rounded border border-slate-300 bg-white px-3 py-2 text-slate-900 placeholder:text-slate-400 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100 dark:placeholder:text-slate-500"
        />
        {state?.errors?.nama && (
          <p className="text-sm text-red-600 dark:text-red-400">
            {state.errors.nama}
          </p>
        )}
      </div>

      <div>
        <input
          type="text"
          name="kelas"
          defaultValue={defaultKelas}
          placeholder="Kelas (contoh: XI RPL 1)"
          className="block w-full rounded border border-slate-300 bg-white px-3 py-2 text-slate-900 placeholder:text-slate-400 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100 dark:placeholder:text-slate-500"
        />
        {state?.errors?.kelas && (
          <p className="text-sm text-red-600 dark:text-red-400">
            {state.errors.kelas}
          </p>
        )}
      </div>

      {state?.message && (
        <p
          className={
            state.success
              ? "text-green-700 dark:text-green-400"
              : "text-red-600 dark:text-red-400"
          }
        >
          {state.message}
        </p>
      )}

      <button
        type="submit"
        disabled={isPending}
        className="rounded bg-blue-600 px-4 py-2 text-white hover:bg-blue-700 disabled:opacity-50"
      >
        {isPending ? "Memproses..." : "Daftar"}
      </button>
    </form>
  );
}
