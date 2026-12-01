"use client";

export default function ErrorEkskul({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  const pesan =
    error instanceof Error ? error.message : "Terjadi kesalahan.";

  return (
    <div className="rounded-xl border border-red-200 bg-red-50 p-6 dark:border-red-900 dark:bg-red-950/30">
      <h2 className="text-lg font-semibold text-red-700 dark:text-red-400">
        Data ekskul gagal dimuat
      </h2>
      <p className="mt-1 text-sm text-red-600 dark:text-red-300">{pesan}</p>
      <button
        onClick={() => reset()}
        className="mt-4 rounded bg-red-600 px-4 py-2 text-white hover:bg-red-700"
      >
        Coba lagi
      </button>
    </div>
  );
}
