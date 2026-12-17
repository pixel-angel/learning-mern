import { useState } from "react";
import Header from "./components/Header";
import Form from "./components/Form";
import Card from "./components/Card";
import Button from "./components/Button";
import Footer from "./components/Footer";

const TRAP_OPTIONS = [
  "Greedy Counterexample",
  "Integer Overflow",
  "Off-by-One / Bounds",
  "DP State / Transition",
  "Graph / Edge Case",
];

const INITIAL_PROBLEMS = [
  {
    id: "p-1",
    problemCode: "1999D - Slavic's Exam",
    rating: 1100,
    trap: "Greedy Counterexample",
    lesson:
      "Match subsequence greedily from left to right; fill remaining '?' with 'a'.",
    solved: true,
  },
  {
    id: "p-2",
    problemCode: "2000C - Numeric String Template",
    rating: 1000,
    trap: "Off-by-One / Bounds",
    lesson:
      "Check both char->string and string->char bijection, plus string length equality.",
    solved: false,
  },
];

export default function App() {
  const [problems, setProblems] = useState(INITIAL_PROBLEMS);
  const [activeFilter, setActiveFilter] = useState("all");

  function handleAddProblem(newProblem) {
    // Immutable update: prepend new item without mutating state
    setProblems((prev) => [newProblem, ...prev]);
  }

  function handleToggleSolved(id) {
    setProblems((prev) =>
      prev.map((item) =>
        item.id === id ? { ...item, solved: !item.solved } : item,
      ),
    );
  }

  function handleDeleteProblem(id) {
    setProblems((prev) => prev.filter((item) => item.id !== id));
  }

  function handleClearSolved() {
    setProblems((prev) => prev.filter((item) => !item.solved));
  }

  // Derived state (computed during render—no extra useEffect needed)
  const visibleProblems = problems.filter((item) => {
    if (activeFilter === "pending") return !item.solved;
    if (activeFilter === "upsolved") return item.solved;
    return true;
  });

  const solvedCount = problems.filter((item) => item.solved).length;

  const topTrap = (() => {
    if (problems.length === 0) return null;
    const freq = {};
    for (const p of problems) {
      freq[p.trap] = (freq[p.trap] || 0) + 1;
    }
    return Object.entries(freq).sort((a, b) => b[1] - a[1])[0]?.[0] || null;
  })();

  return (
    <div className="min-h-screen flex flex-col bg-[#faf8f5] text-stone-900">
      <Header
        title="CF Upsolve Vault"
        filters={["all", "pending", "upsolved"]}
        activeFilter={activeFilter}
        onFilterChange={setActiveFilter}
        statsSlot={
          <span className="px-3 py-1 rounded-full text-xs font-semibold bg-orange-100 text-orange-800">
            {problems.length - solvedCount} Pending
          </span>
        }
      />

      <main className="flex-1 w-full max-w-5xl mx-auto px-6 py-8 space-y-8">
        <section>
          <h2 className="text-sm font-semibold uppercase tracking-wider text-stone-500 mb-3">
            Log New Mistake
          </h2>
          <Form traps={TRAP_OPTIONS} onAddProblem={handleAddProblem} />
        </section>

        <section>
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-sm font-semibold uppercase tracking-wider text-stone-500">
              Problems ({visibleProblems.length})
            </h2>
            {activeFilter !== "all" && (
              <Button
                variant="ghost"
                size="sm"
                onClick={() => setActiveFilter("all")}
              >
                Reset Filter
              </Button>
            )}
          </div>

          {visibleProblems.length === 0 ? (
            <div className="text-center py-12 px-4 rounded-xl border border-dashed border-stone-300 bg-white/60">
              <p className="text-sm text-stone-500">
                No problems match the{" "}
                <strong className="capitalize">{activeFilter}</strong> filter.
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {visibleProblems.map((problem) => (
                <Card
                  key={problem.id}
                  title={problem.problemCode}
                  badge={`Rated ${problem.rating}`}
                  tag={problem.trap}
                  isCompleted={problem.solved}
                  actions={
                    <>
                      <Button
                        variant={problem.solved ? "secondary" : "success"}
                        size="sm"
                        onClick={() => handleToggleSolved(problem.id)}
                      >
                        {problem.solved ? "Reopen" : "Mark Upsolved"}
                      </Button>
                      <Button
                        variant="danger"
                        size="sm"
                        onClick={() => handleDeleteProblem(problem.id)}
                      >
                        Delete
                      </Button>
                    </>
                  }
                >
                  <p>{problem.lesson}</p>
                </Card>
              ))}
            </div>
          )}
        </section>
      </main>

      <Footer
        totalCount={problems.length}
        solvedCount={solvedCount}
        topTrap={topTrap}
        onClearSolved={handleClearSolved}
      />
    </div>
  );
}
