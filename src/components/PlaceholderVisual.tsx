interface PlaceholderVisualProps {
  label: string;
  aspect?: "landscape" | "portrait";
  tag?: string;
  note?: string;
}

/**
 * Explicit, non-deceptive architectural placeholder for owner-supplied visuals
 * (genuine project screenshots or founder portrait).
 */
export function PlaceholderVisual({
  label,
  aspect = "landscape",
  tag = "Owner Asset Placeholder",
  note,
}: PlaceholderVisualProps) {
  const aspectClass =
    aspect === "portrait" ? "aspect-[4/5]" : "aspect-[16/10]";

  return (
    <div
      className={`relative flex ${aspectClass} w-full flex-col justify-between overflow-hidden border border-ivory/15 bg-graphite/60 p-6`}
      role="img"
      aria-label={`${tag}: ${label}`}
    >
      {/* Subtle architectural frame lines */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-4 border border-dashed border-champagne/25"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-6 top-6 h-14 w-14 rounded-full border border-slate/25"
      />

      <div className="relative z-10 flex items-center justify-between gap-2">
        <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-champagne">
          {tag}
        </span>
        <span className="font-mono text-[10px] text-soft-grey/70">
          OMD // ASSET
        </span>
      </div>

      <div className="relative z-10 max-w-md">
        <p className="font-serif text-xl leading-snug text-ivory sm:text-2xl">
          {label}
        </p>
        {note && (
          <p className="mt-2 text-xs leading-relaxed text-soft-grey">{note}</p>
        )}
      </div>
    </div>
  );
}
