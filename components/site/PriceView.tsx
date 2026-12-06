"use client";

import { useState, type ReactNode } from "react";
import { ChevronLeft, ChevronRight, LayoutGrid, List } from "lucide-react";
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
        className="scroll-mt-24 text-xl font-bold text-slate-900"
      >
        {selected?.title ?? (en ? "All prices" : "Teljes árlista")}
      </h2>
      <div className="mb-5 mt-3 flex flex-wrap items-center justify-between gap-3">
      <p className="text-sm tabular-nums text-slate-600" aria-live="polite">
        {en
          ? `${start + 1}–${end} of ${items.length} services`
          : `${start + 1}–${end}. tétel · Összesen ${items.length}`}
      </p>
      {pageCount > 1 && (
        <nav
          aria-label={en ? "Price list pages" : "Árlista lapozása"}
          className={styles.pagination}
        >
          <button
            type="button"
            disabled={page === 1}
            className={pageButtonClass}
            aria-label={en ? "Previous page" : "Előző oldal"}
            onClick={() => setPage(page - 1)}
          >
            <ChevronLeft className="size-4" aria-hidden="true" />
          </button>
          {Array.from({ length: pageCount }, (_, index) => index + 1).map(
            (number) => (
              <button
                type="button"
                key={number}
                aria-label={en ? `Page ${number}` : `${number}. oldal`}
                aria-current={page === number ? "page" : undefined}
                onClick={() => setPage(number)}
                className={pageButtonClass}
              >
                {number}
              </button>
            ),
          )}
          <button
            type="button"
            disabled={page === pageCount}
            className={pageButtonClass}
            aria-label={en ? "Next page" : "Következő oldal"}
            onClick={() => setPage(page + 1)}
          >
            <ChevronRight className="size-4" aria-hidden="true" />
          </button>
        </nav>
      )}
      </div>
      <div data-price-grid className="grid gap-5 md:grid-cols-2">
        {items.slice(start, end)}
      </div>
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

const pageButtonClass = styles.pageButton;
