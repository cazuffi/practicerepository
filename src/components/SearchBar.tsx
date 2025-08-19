"use client";

import { useEffect, useMemo, useRef, useState } from "react";

export type SearchSuggestion = { title: string; slug: string };

type Props = {
  initialQuery: string;
  suggestions: SearchSuggestion[];
};

export default function SearchBar({ initialQuery, suggestions }: Props) {
  const [value, setValue] = useState(initialQuery);
  const [isOpen, setIsOpen] = useState(false);
  const [highlightedIndex, setHighlightedIndex] = useState(0);
  const containerRef = useRef<HTMLDivElement | null>(null);

  const filtered = useMemo(() => {
    const q = value.trim().toLowerCase();
    if (!q) return [] as SearchSuggestion[];
    return suggestions
      .filter((s) => s.title.toLowerCase().includes(q))
      .slice(0, 6);
  }, [suggestions, value]);

  useEffect(() => {
    function handleClickOutside(e: MouseEvent) {
      if (!containerRef.current) return;
      if (!containerRef.current.contains(e.target as Node)) setIsOpen(false);
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  function handleKeyDown(e: React.KeyboardEvent<HTMLInputElement>) {
    if (!isOpen && (e.key === "ArrowDown" || e.key === "ArrowUp")) {
      setIsOpen(true);
      return;
    }
    if (!filtered.length) return;
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setHighlightedIndex((i) => (i + 1) % filtered.length);
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setHighlightedIndex((i) => (i - 1 + filtered.length) % filtered.length);
    } else if (e.key === "Enter") {
      if (isOpen && filtered[highlightedIndex]) {
        e.preventDefault();
        setValue(filtered[highlightedIndex].title);
        setIsOpen(false);
      }
    } else if (e.key === "Escape") {
      setIsOpen(false);
    }
  }

  return (
    <div className="relative" ref={containerRef}>
      <input
        name="q"
        value={value}
        onChange={(e) => {
          setValue(e.target.value);
          setIsOpen(true);
          setHighlightedIndex(0);
        }}
        onKeyDown={handleKeyDown}
        placeholder="Search whitepapers..."
        autoComplete="off"
        className="w-full rounded border px-3 py-2 outline-none focus:ring"
      />
      {isOpen && filtered.length > 0 && (
        <ul className="absolute z-10 mt-1 w-full overflow-hidden rounded-md border bg-white shadow-lg">
          {filtered.map((s, idx) => (
            <li
              key={s.slug}
              className={`cursor-pointer px-3 py-2 text-sm text-black ${idx === highlightedIndex ? "bg-gray-100" : ""}`}
              onMouseEnter={() => setHighlightedIndex(idx)}
              onMouseDown={(e) => {
                e.preventDefault();
                setValue(s.title);
                setIsOpen(false);
              }}
            >
              {s.title}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}


