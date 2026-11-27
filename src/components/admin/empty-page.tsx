/** Placeholder body for admin pages that are not built yet. */
export function EmptyPage({ name }: { name: string }) {
  return (
    <div className="flex min-h-[420px] items-center justify-center rounded-[20px] border-2 border-dashed border-line bg-white/60 p-8 text-center">
      <p className="text-sm text-muted">
        <b className="block text-base font-semibold text-ink-soft">{name}</b>
        This page is empty for now.
      </p>
    </div>
  );
}
