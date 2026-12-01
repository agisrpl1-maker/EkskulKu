export default function MemuatDetailEkskul() {
  return (
    <article
      aria-busy="true"
      aria-label="Memuat detail ekskul"
      className="rounded-xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900"
    >
      <div className="h-5 w-20 animate-pulse rounded bg-slate-200 dark:bg-slate-800" />
      <div className="mt-3 h-9 w-3/4 animate-pulse rounded bg-slate-200 dark:bg-slate-800" />
      <div className="mt-2 h-5 w-1/2 animate-pulse rounded bg-slate-200 dark:bg-slate-800" />
      <div className="mt-5 h-6 w-32 animate-pulse rounded bg-slate-200 dark:bg-slate-800" />
      <div className="mt-2 h-5 w-48 animate-pulse rounded bg-slate-200 dark:bg-slate-800" />

      <div className="mt-6 space-y-3 border-t border-slate-200 pt-4 dark:border-slate-800">
        <div className="h-6 w-32 animate-pulse rounded bg-slate-200 dark:bg-slate-800" />
        <div className="h-10 w-full animate-pulse rounded bg-slate-200 dark:bg-slate-800" />
        <div className="h-10 w-full animate-pulse rounded bg-slate-200 dark:bg-slate-800" />
        <div className="h-10 w-24 animate-pulse rounded bg-slate-200 dark:bg-slate-800" />
      </div>
    </article>
  );
}
