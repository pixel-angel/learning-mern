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
    <footer className="mt-auto px-6 py-4 bg-[#faf8f5] border-t border-stone-200 text-xs text-stone-600">
      <div className="max-w-5xl mx-auto flex flex-wrap items-center justify-between gap-4">
        {/* Live Progress Metrics */}
        <div className="flex flex-wrap items-center gap-4">
          <span>
            Upsolved:{" "}
            <strong className="text-stone-900">
              {solvedCount}/{totalCount}
            </strong>{" "}
            ({solveRate}%)
          </span>

          {topTrap && (
            <span>
              Most Frequent Trap:{" "}
              <strong className="text-orange-700">#{topTrap}</strong>
            </span>
          )}
        </div>

        {/* Conditional Bulk Cleanup Action */}
        <div className="flex items-center gap-3">
          {solvedCount > 0 && (
            <Button variant="ghost" size="sm" onClick={onClearSolved}>
              Clear Upsolved ({solvedCount})
            </Button>
          )}
          <span className="text-stone-400">CF Upsolve Vault</span>
        </div>
      </div>
    </footer>
  );
}
