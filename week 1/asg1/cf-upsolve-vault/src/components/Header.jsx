export default function Header({
  title,
  filters = [],
  activeFilter,
  filterCounts = {},
  onFilterChange,
}) {
  return (
    <header className="sticky top-0 z-30 border-b border-[var(--border)] bg-[var(--bg)]/90 backdrop-blur-md">
      <div className="mx-auto flex max-w-5xl flex-wrap items-center justify-between gap-3 px-4 py-3.5 sm:px-6">
        {/* Brand + Custom Emblem */}
        <div className="flex items-center gap-3">
          <div
            aria-hidden="true"
            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[var(--logo)] shadow-xs"
          >
            <svg width="21" height="21" viewBox="0 0 24 24" fill="none">
              <rect
                x="3"
                y="3"
                width="18"
                height="18"
                rx="5"
                stroke="#FDF0DE"
                strokeOpacity="0.45"
                strokeWidth="1.5"
              />
              <rect x="7.2" y="11" width="2.4" height="6" rx="1.2" fill="#DDB998" />
              <rect x="10.8" y="7" width="2.4" height="10" rx="1.2" fill="#FDF0DE" />
              <rect x="14.4" y="9.5" width="2.4" height="7.5" rx="1.2" fill="#DDB998" />
            </svg>
          </div>

          <h1 className="font-display text-lg font-bold tracking-tight text-[var(--primary-text)]">
            {title}
          </h1>
        </div>

        {/* Segmented Filter Tabs */}
        {filters.length > 0 && (
          <nav
            aria-label="Filter problems"
            className="flex w-full items-center gap-1 rounded-lg border border-[var(--border)] bg-[var(--form-bg)] p-1 sm:w-auto"
          >
            {filters.map((filter) => {
              const isActive = activeFilter === filter;
              const count = filterCounts[filter];

              return (
                <button
                  key={filter}
                  type="button"
                  onClick={() => onFilterChange(filter)}
                  aria-pressed={isActive}
                  className={`
                    flex-1 whitespace-nowrap rounded-md px-3 py-1.5 text-xs font-medium capitalize transition-colors cursor-pointer sm:flex-initial sm:text-sm
                    ${
                      isActive
                        ? "bg-[var(--filter-active)] text-[var(--footer-text)] shadow-xs"
                        : "text-[var(--secondary-text)] hover:bg-[var(--filter-inactive)]/40 hover:text-[var(--primary-text)]"
                    }
                  `}
                >
                  {filter}
                  {typeof count === "number" ? ` (${count})` : ""}
                </button>
              );
            })}
          </nav>
        )}
      </div>
    </header>
  );
}
