"use client";

import { useRef } from "react";
import SearchBar, { SearchSuggestion } from "./SearchBar";

type Props = {
  initialQuery: string;
  suggestions: SearchSuggestion[];
  industries: string[];
  solutions: string[];
  selectedIndustries: Set<string>;
  selectedSolutions: Set<string>;
};

export default function SearchAndFilterForm({
  initialQuery,
  suggestions,
  industries,
  solutions,
  selectedIndustries,
  selectedSolutions,
}: Props) {
  const formRef = useRef<HTMLFormElement>(null);

  function handleFilterChange() {
    formRef.current?.requestSubmit();
  }

  return (
    <form className="grid gap-4 md:grid-cols-[1fr_auto] md:items-end" id="filters-form" ref={formRef}>
      <SearchBar initialQuery={initialQuery} suggestions={suggestions} />
      {/* No Apply button for auto-submit */}
      <div className="md:col-span-2 grid gap-6 md:grid-cols-2">
        <fieldset>
          <legend className="text-sm font-semibold text-gray-700">Industries</legend>
          <div className="mt-2 flex flex-wrap gap-3">
            {industries.map((i) => (
              <label key={i} className="flex items-center gap-2 text-sm">
                <input
                  type="checkbox"
                  name="industry"
                  value={i}
                  defaultChecked={selectedIndustries.has(i)}
                  onChange={handleFilterChange}
                />
                <span>{i}</span>
              </label>
            ))}
          </div>
        </fieldset>
        <fieldset>
          <legend className="text-sm font-semibold text-gray-700">Solutions</legend>
          <div className="mt-2 flex flex-wrap gap-3">
            {solutions.map((s) => (
              <label key={s} className="flex items-center gap-2 text-sm">
                <input
                  type="checkbox"
                  name="solution"
                  value={s}
                  defaultChecked={selectedSolutions.has(s)}
                  onChange={handleFilterChange}
                />
                <span>{s}</span>
              </label>
            ))}
          </div>
        </fieldset>
      </div>
    </form>
  );
}
