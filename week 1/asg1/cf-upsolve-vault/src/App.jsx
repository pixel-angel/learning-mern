import { useEffect, useState } from "react";
import BackgroundShapes from "./components/BackgroundShapes";
import Header from "./components/Header";
import Form from "./components/Form";
import Card from "./components/Card";
import Button from "./components/Button";
import Footer from "./components/Footer";

const STORAGE_KEY = "cf-upsolve-vault:problems";
const TRAPS_STORAGE_KEY = "cf-upsolve-vault:traps";

const DEFAULT_TRAPS = [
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

function mergeUniqueTraps(...lists) {
  const seen = new Set();
  const result = [];

  for (const list of lists) {
    for (const item of list) {
      const cleaned = typeof item === "string" ? item.trim() : "";
      if (!cleaned) continue;
      const key = cleaned.toLowerCase();
      if (!seen.has(key)) {
        seen.add(key);
        result.push(cleaned);
      }
    }
  }

  return result;
}

function loadSavedProblems() {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (raw === null) return INITIAL_PROBLEMS;
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : INITIAL_PROBLEMS;
  } catch {
    return INITIAL_PROBLEMS;
  }
}

function loadSavedTraps(initialProblems) {
  const problemTraps = initialProblems.map((p) => p.trap);
  try {
    const raw = window.localStorage.getItem(TRAPS_STORAGE_KEY);
    const parsed = raw ? JSON.parse(raw) : [];
    return mergeUniqueTraps(
      DEFAULT_TRAPS,
      Array.isArray(parsed) ? parsed : [],
      problemTraps
    );
  } catch {
    return mergeUniqueTraps(DEFAULT_TRAPS, problemTraps);
  }
}

export default function App() {
  const [problems, setProblems] = useState(loadSavedProblems);
  const [traps, setTraps] = useState(() => loadSavedTraps(problems));
  const [activeFilter, setActiveFilter] = useState("all");
  const [searchQuery, setSearchQuery] = useState("");

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(problems));
    } catch {
      // Ignore storage quota or private-browsing write errors
    }
  }, [problems]);

  useEffect(() => {
    try {
      window.localStorage.setItem(TRAPS_STORAGE_KEY, JSON.stringify(traps));
    } catch {
      // Ignore storage quota or private-browsing write errors
    }
  }, [traps]);

  function handleAddProblem(newProblem) {
    setProblems((prev) => [newProblem, ...prev]);
    setTraps((prev) => mergeUniqueTraps(prev, [newProblem.trap]));
  }

  function handleToggleSolved(id) {
    setProblems((prev) =>
      prev.map((item) =>
        item.id === id ? { ...item, solved: !item.solved } : item
      )
    );
  }

  function handleDeleteProblem(id) {
    setProblems((prev) => prev.filter((item) => item.id !== id));
  }

  function handleClearSolved() {
    setProblems((prev) => prev.filter((item) => !item.solved));
  }

  const normalizedQuery = searchQuery.trim().toLowerCase();

  const visibleProblems = problems.filter((item) => {
    if (activeFilter === "pending" && item.solved) return false;
    if (activeFilter === "upsolved" && !item.solved) return false;

    if (!normalizedQuery) return true;

    return (
      item.problemCode.toLowerCase().includes(normalizedQuery) ||
      item.trap.toLowerCase().includes(normalizedQuery) ||
      item.lesson.toLowerCase().includes(normalizedQuery) ||
      String(item.rating).includes(normalizedQuery)
    );
  });

  const solvedCount = problems.filter((item) => item.solved).length;
  const pendingCount = problems.length - solvedCount;

  const topTrap = (() => {
    if (problems.length === 0) return null;

    const freq = {};
    for (const p of problems) {
      if (!p.trap) continue;
      freq[p.trap] = (freq[p.trap] || 0) + 1;
    }

    return (
      Object.entries(freq).sort((a, b) => b[1] - a[1])[0]?.[0] || null
    );
  })();

  return (
    <div className="relative flex min-h-screen flex-col text-[var(--primary-text)]">
      <BackgroundShapes />

      <Header
        title="CF Upsolve Vault"
        filters={["all", "pending", "upsolved"]}
        activeFilter={activeFilter}
        filterCounts={{
          all: problems.length,
          pending: pendingCount,
          upsolved: solvedCount,
        }}
        onFilterChange={setActiveFilter}
      />

      <main className="relative z-10 mx-auto w-full max-w-5xl flex-1 px-4 py-7 sm:px-6 sm:py-10">
        {/* Intro */}
        <section className="mb-8 flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h2 className="font-display text-2xl font-bold tracking-tight text-[var(--primary-text)] sm:text-3xl">
              Contest mistakes &amp; notes
            </h2>
            <p className="mt-1 text-sm text-[var(--secondary-text)]">
              Keep track of problems you missed and the ideas that solved them.
            </p>
          </div>

          <p className="font-mono text-xs text-[var(--secondary-text)] tabular-nums">
            {problems.length} total &middot; {solvedCount} upsolved &middot;{" "}
            {pendingCount} pending
          </p>
        </section>

        {/* 2-Column */}
        <section className="grid grid-cols-1 items-start gap-7 lg:grid-cols-12">
          <div className="lg:sticky lg:top-20 lg:col-span-5">
            <Form traps={traps} onAddProblem={handleAddProblem} />
          </div>

          <div className="lg:col-span-7">
            <div className="mb-4 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <h2 className="font-display text-lg font-bold text-[var(--primary-text)]">
                Archive ({visibleProblems.length})
              </h2>

              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search problems..."
                aria-label="Search problems"
                className="w-full rounded-lg border border-[var(--search-border)] bg-[var(--search-bg)] px-3 py-1.5 text-sm text-[var(--primary-text)] placeholder:text-[var(--placeholder)] focus:border-[var(--primary-text)] focus:outline-none sm:w-56"
              />
            </div>

            {visibleProblems.length === 0 ? (
              <div className="rounded-xl border border-dashed border-[var(--border)] bg-[var(--card-bg)]/85 px-6 py-12 text-center">
                <p className="font-display text-base font-semibold text-[var(--primary-text)]">
                  {problems.length === 0
                    ? "No problems logged yet"
                    : "No matching problems"}
                </p>
                <p className="mt-1 text-sm text-[var(--secondary-text)]">
                  {problems.length === 0
                    ? "Add your first problem using the form."
                    : "Try clearing the search or filter."}
                </p>
                {problems.length > 0 && (
                  <Button
                    variant="secondary"
                    size="sm"
                    className="mt-4"
                    onClick={() => {
                      setActiveFilter("all");
                      setSearchQuery("");
                    }}
                  >
                    Show all
                  </Button>
                )}
              </div>
            ) : (
              <div className="space-y-3">
                {visibleProblems.map((problem) => (
                  <Card
                    key={problem.id}
                    title={problem.problemCode}
                    badge={`${problem.rating}`}
                    tag={problem.trap}
                    onTagClick={(clickedTag) =>
                      setSearchQuery((prev) =>
                        prev === clickedTag ? "" : clickedTag
                      )
                    }
                    isCompleted={problem.solved}
                    actions={
                      <>
                        <Button
                          variant={problem.solved ? "secondary" : "success"}
                          size="sm"
                          onClick={() => handleToggleSolved(problem.id)}
                        >
                          {problem.solved ? "Reopen" : "Mark upsolved"}
                        </Button>

                        <Button
                          variant="danger"
                          size="sm"
                          onClick={() => handleDeleteProblem(problem.id)}
                          aria-label={`Delete ${problem.problemCode}`}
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
          </div>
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
