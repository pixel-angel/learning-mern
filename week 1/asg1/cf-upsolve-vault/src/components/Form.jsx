import { useState } from "react";
import Button from "./Button";

const INITIAL_FORM = {
  problemCode: "",
  rating: "1200",
  trap: "Greedy Counterexample",
  lesson: "",
};

function createId() {
  if (typeof crypto !== "undefined" && typeof crypto.randomUUID === "function") {
    return crypto.randomUUID();
  }
  return `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
}

export default function Form({ traps = [], onAddProblem }) {
  const [formData, setFormData] = useState(INITIAL_FORM);
  const [error, setError] = useState("");

  function handleChange(e) {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (error) setError("");
  }

  function submitProblem() {
    const trimmedCode = formData.problemCode.trim();
    const trimmedTrap = formData.trap.trim();
    const trimmedLesson = formData.lesson.trim();

    if (!trimmedCode || !trimmedTrap || !trimmedLesson) {
      setError("Please fill in the problem, mistake type, and takeaway.");
      return;
    }

    onAddProblem({
      id: createId(),
      problemCode: trimmedCode,
      rating: Number(formData.rating) || 800,
      trap: trimmedTrap,
      lesson: trimmedLesson,
      solved: false,
    });

    setFormData((prev) => ({
      ...INITIAL_FORM,
      rating: prev.rating,
      trap: trimmedTrap,
    }));
  }

  function handleSubmit(e) {
    e.preventDefault();
    submitProblem();
  }

  function handleLessonKeyDown(e) {
    if ((e.metaKey || e.ctrlKey) && e.key === "Enter") {
      e.preventDefault();
      submitProblem();
    }
  }

  const inputStyle = `
    w-full rounded-lg border border-[var(--border)] bg-[var(--card-bg)]
    px-3.5 py-2.5 text-sm text-[var(--primary-text)]
    placeholder:text-[var(--placeholder)]
    transition-colors duration-150
    focus:border-[var(--form-submit)] focus:outline-none
  `;

  return (
    <form
      onSubmit={handleSubmit}
      className="rounded-xl border border-[var(--border)] bg-[var(--form-bg)] p-5 sm:p-6"
    >
      <h2 className="font-display text-lg font-bold tracking-tight text-[var(--primary-text)]">
        Log a problem
      </h2>
      <p className="mt-1 text-xs text-[var(--secondary-text)]">
        Save what tripped you up while it&apos;s still fresh.
      </p>

      <div className="mt-5 space-y-4">
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
          <div className="sm:col-span-2">
            <label
              htmlFor="problemCode"
              className="mb-1.5 block text-xs font-medium text-[var(--primary-text)]"
            >
              Problem
            </label>
            <input
              id="problemCode"
              name="problemCode"
              type="text"
              value={formData.problemCode}
              onChange={handleChange}
              placeholder="e.g. 1985D - Manhattan Circle"
              className={inputStyle}
            />
          </div>

          <div>
            <label
              htmlFor="rating"
              className="mb-1.5 block text-xs font-medium text-[var(--primary-text)]"
            >
              Rating
            </label>
            <input
              id="rating"
              name="rating"
              type="number"
              inputMode="numeric"
              step="100"
              min="800"
              max="3500"
              value={formData.rating}
              onChange={handleChange}
              className={`${inputStyle} font-mono`}
            />
          </div>
        </div>

        <div>
          <label
            htmlFor="trap"
            className="mb-1.5 block text-xs font-medium text-[var(--primary-text)]"
          >
            Mistake type
          </label>
          <input
            id="trap"
            name="trap"
            type="text"
            list="trap-suggestions"
            value={formData.trap}
            onChange={handleChange}
            placeholder="Pick one below or type a new one"
            className={inputStyle}
          />
          <datalist id="trap-suggestions">
            {traps.map((trapOption) => (
              <option key={trapOption} value={trapOption} />
            ))}
          </datalist>

          {traps.length > 0 && (
            <div className="mt-2 flex flex-wrap gap-1.5">
              {traps.map((trapOption) => {
                const isSelected =
                  formData.trap.trim().toLowerCase() ===
                  trapOption.toLowerCase();

                return (
                  <button
                    key={trapOption}
                    type="button"
                    onClick={() => {
                      setFormData((prev) => ({ ...prev, trap: trapOption }));
                      if (error) setError("");
                    }}
                    className={`
                      rounded-md border px-2 py-1 text-xs transition-colors cursor-pointer
                      ${
                        isSelected
                          ? "border-[var(--form-submit)] bg-[var(--form-submit)] font-medium text-[var(--footer-text)]"
                          : "border-[var(--border)] bg-[var(--card-bg)] text-[var(--primary-text)] hover:bg-[var(--highlights)]/35"
                      }
                    `}
                  >
                    {trapOption}
                  </button>
                );
              })}
            </div>
          )}
        </div>

        <div>
          <label
            htmlFor="lesson"
            className="mb-1.5 block text-xs font-medium text-[var(--primary-text)]"
          >
            Takeaway
          </label>
          <textarea
            id="lesson"
            name="lesson"
            rows="3"
            value={formData.lesson}
            onChange={handleChange}
            onKeyDown={handleLessonKeyDown}
            placeholder="What went wrong, and what was the fix?"
            className={`${inputStyle} min-h-[92px] resize-y leading-relaxed`}
          />
        </div>

        {error && (
          <p className="rounded-lg border border-[var(--delete-button)]/35 bg-[var(--card-bg)] px-3 py-2 text-xs font-medium text-[var(--delete-button)]">
            {error}
          </p>
        )}

        <Button type="submit" variant="primary" size="lg" className="w-full">
          Add problem
        </Button>
      </div>
    </form>
  );
}
