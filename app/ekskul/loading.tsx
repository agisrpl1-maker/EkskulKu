export default function LoadingEkskul() {
  return (
    <div aria-busy="true" aria-label="Memuat katalog ekskul">
      <div className="mb-4 h-8 w-48 animate-pulse rounded bg-slate-200 dark:bg-slate-800" />
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {[1, 2, 3, 4, 5, 6].map((id) => (
          <div
            key={id}
            className="h-44 animate-pulse rounded-xl border border-slate-200 bg-slate-200 dark:border-slate-800 dark:bg-slate-800"
          />
        ))}
      </div>
    </div>
  );
}
