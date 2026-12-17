export default function Header({
  title,
  filters = [],
  activeFilter,
  onFilterChange,
  statsSlot,
}) {
  return (
    <header className="sticky top-0 z-10 flex flex-wrap items-center justify-between gap-4 px-6 py-4 bg-[#faf8f5] border-b border-stone-200">
      {/* Brand */}
      <div className="flex items-center gap-2.5">
        <span className="h-3 w-3 rounded-sm rotate-45 bg-orange-600" />
        <h1 className="text-lg font-bold tracking-tight text-stone-900">
          {title}
        </h1>
      </div>

      {/* State-Driven Filter Pills */}
      <nav className="flex items-center gap-1.5 bg-stone-200/70 p-1 rounded-lg">
        {filters.map((filter) => {
          const isActive = activeFilter === filter;
          return (
            <button
              key={filter}
              type="button"
              onClick={() => onFilterChange(filter)}
              className={`px-3 py-1 rounded-md text-xs font-semibold capitalize transition-all cursor-pointer ${
                isActive
                  ? "bg-white text-stone-900 shadow-xs"
                  : "text-stone-600 hover:text-stone-900"
              }`}
            >
              {filter}
            </button>
          );
        })}
      </nav>

      {/* Right Composition Slot */}
      <div>{statsSlot}</div>
    </header>
  );
}
