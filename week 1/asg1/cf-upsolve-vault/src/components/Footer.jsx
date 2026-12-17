import Button from "./Button";

export default function Footer({
  totalCount = 0,
  solvedCount = 0,
  topTrap,
  onClearSolved,
}) {
  const solveRate =
    totalCount > 0 ? Math.round((solvedCount / totalCount) * 100) : 0;

  return (
    <footer className="sticky bottom-0 z-30 mt-auto border-t border-[var(--button-hover)] bg-[var(--footer-bg)] text-[var(--footer-text)] shadow-[0_-6px_20px_rgba(89,66,56,0.18)]">
      <div className="mx-auto flex max-w-5xl flex-wrap items-center justify-between gap-3 px-4 py-3.5 sm:px-6">
        <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
          <div className="flex items-center gap-3">
            <span className="rounded-md bg-[var(--footer-text)] px-2.5 py-1 font-mono text-xs font-bold text-[var(--footer-bg)] tabular-nums">
              {solveRate}%
            </span>

            <div className="flex items-center gap-2.5">
              <span className="text-xs font-medium text-[var(--footer-text)]/90 sm:text-sm">
                <strong className="font-mono font-bold text-[var(--footer-text)]">
                  {solvedCount}/{totalCount}
                </strong>{" "}
                upsolved
              </span>

              <div
                aria-hidden="true"
                className="hidden h-1.5 w-20 overflow-hidden rounded-full bg-[var(--button-hover)] sm:block"
              >
                <div
                  className="h-full rounded-full bg-[var(--highlights)] transition-all duration-300"
                  style={{ width: `${solveRate}%` }}
                />
              </div>
            </div>
          </div>

          {topTrap && (
            <div className="flex items-center gap-2 text-xs text-[var(--footer-text)]/80 sm:border-l sm:border-[var(--footer-text)]/20 sm:pl-5">
              <span className="hidden sm:inline">Top trap:</span>
              <span className="rounded-md bg-[var(--button-hover)] px-2.5 py-0.5 font-medium text-[var(--footer-text)]">
                {topTrap}
              </span>
            </div>
          )}
        </div>

        <div className="flex items-center gap-3">
          {solvedCount > 0 && (
            <Button variant="ghost-inverse" size="sm" onClick={onClearSolved}>
              Clear upsolved ({solvedCount})
            </Button>
          )}

          <span className="hidden font-display text-xs font-semibold tracking-wider text-[var(--footer-text)]/75 uppercase md:inline">
            CF Upsolve Vault
          </span>
        </div>
      </div>
    </footer>
  );
}
