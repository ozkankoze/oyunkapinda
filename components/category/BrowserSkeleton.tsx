/** Filtre araç çubuğu ve ürün gridi için yükleme iskeleti */
export function BrowserSkeleton() {
  return (
    <div aria-hidden="true">
      <div className="h-[132px] rounded-2xl border border-line bg-surface" />
      <div className="mb-5 mt-4 h-4 w-28 rounded bg-surface-2" />
      <div className="grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5">
        {Array.from({ length: 10 }).map((_, i) => (
          <div
            key={i}
            className="h-[360px] rounded-2xl border border-line bg-surface-2/60"
          />
        ))}
      </div>
    </div>
  );
}
