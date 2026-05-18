export default function Loading() {
  return (
    <div
      role="status"
      aria-live="polite"
      className="flex min-h-[60vh] items-center justify-center bg-parchment"
    >
      <div className="flex flex-col items-center gap-5">
        <span
          aria-hidden="true"
          className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-evergreen text-bg font-display text-base"
        >
          MD
        </span>
        <span className="inline-block h-px w-16 origin-left animate-pulse bg-border-strong" />
        <span className="text-[10px] uppercase tracking-[0.32em] text-ink-faint">
          Loading
        </span>
      </div>
    </div>
  );
}
