"use client";

export function QuickReplies({
  suggestions,
  onSelect,
  disabled,
}: {
  suggestions: string[];
  onSelect: (text: string) => void;
  disabled?: boolean;
}) {
  if (suggestions.length === 0) return null;
  return (
    <div className="flex flex-wrap gap-2" role="group" aria-label="Suggestions de questions">
      {suggestions.map((s) => (
        <button
          key={s}
          type="button"
          disabled={disabled}
          onClick={() => onSelect(s)}
          className="rounded-full border border-ink/15 bg-white/80 px-3 py-1.5 text-xs font-semibold text-ink transition hover:border-ink hover:bg-white disabled:opacity-50"
        >
          {s}
        </button>
      ))}
    </div>
  );
}
