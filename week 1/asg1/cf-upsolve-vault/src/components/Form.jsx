import { useState } from "react";
import Button from "./Button";

const INITIAL_FORM = {
  problemCode: "",
  rating: "1200",
  trap: "Greedy Counterexample",
  lesson: "",
};

export default function Form({ traps = [], onAddProblem }) {
  const [formData, setFormData] = useState(INITIAL_FORM);
  const [error, setError] = useState("");

  // Trick: Computed property name [name] updates any field cleanly
  function handleChange(e) {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (error) setError("");
  }

  function handleSubmit(e) {
    e.preventDefault();
    const trimmedCode = formData.problemCode.trim();
    const trimmedLesson = formData.lesson.trim();

    if (!trimmedCode || !trimmedLesson) {
      setError("Enter both a problem code/name and the core takeaway.");
      return;
    }

    onAddProblem({
      id: crypto.randomUUID(),
      problemCode: trimmedCode,
      rating: Number(formData.rating) || 800,
      trap: formData.trap,
      lesson: trimmedLesson,
      solved: false,
    });

    setFormData((prev) => ({
      ...INITIAL_FORM,
      rating: prev.rating,
      trap: prev.trap,
    }));
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="bg-white border border-stone-200 rounded-xl p-5 shadow-xs space-y-4"
    >
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        {/* Problem Code / Title */}
        <div className="sm:col-span-2">
          <label
            htmlFor="problemCode"
            className="block text-xs font-semibold uppercase tracking-wider text-stone-600 mb-1"
          >
            Problem (e.g. 1985D - Manhattan Circle)
          </label>
          <input
            id="problemCode"
            name="problemCode"
            type="text"
            value={formData.problemCode}
            onChange={handleChange}
            placeholder="Enter problem code & name"
            className="w-full px-3 py-2 text-sm rounded-lg border border-stone-300 bg-[#faf8f5] focus:outline-none focus:border-orange-600"
          />
        </div>

        {/* Rating */}
        <div>
          <label
            htmlFor="rating"
            className="block text-xs font-semibold uppercase tracking-wider text-stone-600 mb-1"
          >
            Rating
          </label>
          <input
            id="rating"
            name="rating"
            type="number"
            step="100"
            min="800"
            max="3500"
            value={formData.rating}
            onChange={handleChange}
            className="w-full px-3 py-2 text-sm rounded-lg border border-stone-300 bg-[#faf8f5] focus:outline-none focus:border-orange-600"
          />
        </div>
      </div>

      {/* Trap Category */}
      <div>
        <label
          htmlFor="trap"
          className="block text-xs font-semibold uppercase tracking-wider text-stone-600 mb-1"
        >
          Mistake / Trap Tag
        </label>
        <select
          id="trap"
          name="trap"
          value={formData.trap}
          onChange={handleChange}
          className="w-full px-3 py-2 text-sm rounded-lg border border-stone-300 bg-[#faf8f5] focus:outline-none focus:border-orange-600"
        >
          {traps.map((trapOption) => (
            <option key={trapOption} value={trapOption}>
              {trapOption}
            </option>
          ))}
        </select>
      </div>

      {/* Core Lesson */}
      <div>
        <label
          htmlFor="lesson"
          className="block text-xs font-semibold uppercase tracking-wider text-stone-600 mb-1"
        >
          Why It Failed / Upsolve Trick
        </label>
        <textarea
          id="lesson"
          name="lesson"
          rows="2"
          value={formData.lesson}
          onChange={handleChange}
          placeholder="e.g. Used 32-bit int before multiplying; fix bounds or check boundary cases."
          className="w-full px-3 py-2 text-sm rounded-lg border border-stone-300 bg-[#faf8f5] focus:outline-none focus:border-orange-600"
        />
      </div>

      {error && <p className="text-xs font-medium text-red-600">{error}</p>}

      <div className="flex justify-end">
        <Button type="submit" variant="primary">
          Log Mistake
        </Button>
      </div>
    </form>
  );
}
