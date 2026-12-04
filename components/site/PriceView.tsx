"use client";

import { useRef, useState, type ReactNode } from "react";
import { LayoutGrid, List } from "lucide-react";
import styles from "./PriceView.module.css";

export function PriceView({
  en,
  groups,
  initialCategory,
  travel,
}: {
  en: boolean;
  groups: { id: string; title: string; label: string; items: ReactNode[] }[];
  initialCategory?: string;
  travel: string;
}) {
  const [view, setView] = useState<"cards" | "list">("cards");
  const [category, setCategory] = useState(
    groups.some((group) => group.id === initialCategory)
      ? initialCategory
      : undefined,
  );
  const [page, setPage] = useState(1);
  const heading = useRef<HTMLHeadingElement>(null);
  const selected = groups.find((group) => group.id === category);
  const items = selected?.items ?? groups.flatMap((group) => group.items);
  const pageSize = 6;
  const pageCount = Math.ceil(items.length / pageSize);
  const start = (page - 1) * pageSize;
  const end = Math.min(start + pageSize, items.length);

  function chooseCategory(id?: string) {
    setCategory(id);
    setPage(1);
  }

  function goToPage(nextPage: number) {
    setPage(nextPage);
    heading.current?.focus();
    heading.current?.scrollIntoView({ block: "start" });
  }

  return (
    <div className={styles.view} data-view={view}>
      <div
        role="group"
        aria-label={en ? "Filter by service" : "Szűrés szolgáltatás szerint"}
        className="mb-4 flex flex-wrap gap-2"
      >
        <button
          type="button"
          onClick={() => chooseCategory()}
          aria-pressed={!category}
          className={filterClass}
        >
          {en ? "All services" : "Összes szolgáltatás"}
        </button>
        {groups.map((group) => (
          <button
            key={group.id}
            type="button"
            onClick={() => chooseCategory(group.id)}
            aria-pressed={category === group.id}
            className={filterClass}
          >
            {group.label}
          </button>
        ))}
      </div>
      <div
        role="group"
        aria-label={en ? "Price display" : "Árlista nézete"}
        className="mb-5 inline-flex flex-wrap gap-1 rounded-xl border border-slate-200 bg-slate-50 p-1"
      >
        {(
          [
            ["cards", LayoutGrid, en ? "Cards" : "Kártyák"],
            ["list", List, en ? "List" : "Lista"],
          ] as const
        ).map(([id, Icon, label]) => (
          <button
            key={id}
            type="button"
            aria-pressed={view === id}
            onClick={() => setView(id)}
            className={
              styles.viewToggle +
              " inline-flex min-h-11 items-center gap-2 rounded-lg px-4 text-sm font-semibold"
            }
          >
            <Icon aria-hidden="true" className="size-4" />
            {label}
          </button>
        ))}
      </div>
      <h2
        id={selected ? `pricing-${selected.id}` : "all-prices"}
        ref={heading}
        tabIndex={-1}
        className="scroll-mt-24 text-xl font-bold text-slate-900"
      >
        {selected?.title ?? (en ? "All prices" : "Teljes árlista")}
      </h2>
      <p className="mb-4 mt-2 text-sm text-slate-600" aria-live="polite">
        {en
          ? `${start + 1}–${end} of ${items.length} services`
          : `${start + 1}–${end}. tétel · Összesen ${items.length}`}
      </p>
      <div data-price-grid className="grid gap-5 md:grid-cols-2">
        {items.slice(start, end)}
      </div>
      {pageCount > 1 && (
        <nav
          aria-label={en ? "Price list pages" : "Árlista lapozása"}
          className="mt-6 flex flex-wrap items-center gap-2"
        >
          <button
            type="button"
            disabled={page === 1}
            className={filterClass}
            onClick={() => goToPage(page - 1)}
          >
            {en ? "Previous" : "Előző"}
          </button>
          {Array.from({ length: pageCount }, (_, index) => index + 1).map(
            (number) => (
              <button
                type="button"
                key={number}
                aria-label={en ? `Page ${number}` : `${number}. oldal`}
                aria-current={page === number ? "page" : undefined}
                onClick={() => goToPage(number)}
                className={filterClass}
              >
                {number}
              </button>
            ),
          )}
          <button
            type="button"
            disabled={page === pageCount}
            className={filterClass}
            onClick={() => goToPage(page + 1)}
          >
            {en ? "Next" : "Következő"}
          </button>
        </nav>
      )}
      {(!category || category === "hardware") && (
        <p className="mt-6 rounded-xl bg-slate-50 p-5 text-sm leading-7 text-slate-600">
          {travel}
        </p>
      )}
    </div>
  );
}

const filterClass =
  "inline-flex min-h-11 items-center rounded-lg border border-slate-200 bg-white px-3 text-sm font-semibold text-slate-900 hover:bg-blue-50 dark:hover:bg-blue-950 aria-pressed:border-blue-500 aria-pressed:underline aria-current:border-blue-500 aria-current:underline disabled:opacity-45";
