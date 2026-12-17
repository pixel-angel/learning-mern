export default function Card({
  title,
  badge,
  tag,
  onTagClick,
  isCompleted = false,
  actions,
  children,
}) {
  return (
    <article
      className={`
        flex flex-col justify-between rounded-xl border p-5 transition-colors duration-150
        ${
          isCompleted
            ? "border-[var(--solved-button)]/45 bg-[#F5F8F5]"
            : "border-[var(--border)] bg-[var(--card-bg)] hover:border-[var(--highlights)]"
        }
      `}
    >
      <div>
        <div className="flex items-start justify-between gap-3">
          <h3 className="min-w-0 break-words font-display text-base font-bold leading-snug text-[var(--primary-text)] sm:text-lg">
            {title}
          </h3>

          {badge && (
            <span className="shrink-0 rounded-md border border-[var(--highlights)]/70 bg-[var(--highlights)]/25 px-2.5 py-1 font-mono text-xs font-semibold text-[var(--primary-text)] tabular-nums">
              {badge}
            </span>
          )}
        </div>

        <div className="mt-2.5 flex flex-wrap items-center gap-2">
          {tag &&
            (onTagClick ? (
              <button
                type="button"
                onClick={() => onTagClick(tag)}
                title={`Filter by ${tag}`}
                className="rounded-md border border-[var(--border)] bg-[var(--form-bg)] px-2.5 py-1 text-xs font-medium text-[var(--primary-text)] transition-colors cursor-pointer hover:bg-[var(--highlights)]/45"
              >
                {tag}
              </button>
            ) : (
              <span className="rounded-md border border-[var(--border)] bg-[var(--form-bg)] px-2.5 py-1 text-xs font-medium text-[var(--primary-text)]">
                {tag}
              </span>
            ))}

          {isCompleted && (
            <span className="rounded-md border border-[var(--solved-button)]/35 bg-[var(--solved-button)]/15 px-2.5 py-1 text-xs font-semibold text-[var(--solved-button)]">
              Upsolved
            </span>
          )}
        </div>

        <div className="mt-3 break-words text-sm leading-6 text-[var(--secondary-text)]">
          {children}
        </div>
      </div>

      {actions && (
        <div className="mt-4 flex flex-wrap items-center justify-end gap-2 border-t border-[var(--border)]/65 pt-3">
          {actions}
        </div>
      )}
    </article>
  );
}
