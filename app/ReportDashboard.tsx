"use client";

import { useState } from "react";

const weeks = [
  {
    label: "Nov. 16–22.",
    orders: [12, 16, 10, 22, 18],
    revenue: 1248000,
    review: 3,
  },
  {
    label: "Nov. 23–29.",
    orders: [17, 20, 15, 26, 19],
    revenue: 1564000,
    review: 2,
  },
];

export function ReportDashboard({ en }: { en: boolean }) {
  const [selected, setSelected] = useState(1);
  const week = weeks[selected];
  const days = en
    ? ["Mon", "Tue", "Wed", "Thu", "Fri"]
    : ["Hét", "Kedd", "Sze", "Csüt", "Pén"];
  const currency = new Intl.NumberFormat(en ? "en-GB" : "hu-HU", {
    style: "currency",
    currency: "HUF",
    maximumFractionDigits: 0,
  });
  const stats = [
    [
      en ? "Orders" : "Rendelések",
      week.orders.reduce((sum, count) => sum + count, 0),
    ],
    [en ? "Revenue" : "Forgalom", currency.format(week.revenue)],
    [en ? "Rows to review" : "Ellenőrizendő sorok", week.review],
  ];

  return (
    <div className="rounded-2xl border border-white/15 bg-[#172e39] p-4 text-white sm:p-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <p className="font-bold">
          {en ? "Weekly dashboard" : "Heti áttekintő"}
        </p>
        <span className="rounded-md bg-white/10 px-2 py-1 text-xs text-[#cbd5e1]">
          {en ? "Sample data" : "Mintaadatok"}
        </span>
      </div>
      <div
        role="group"
        aria-label={en ? "Report week" : "Riport hete"}
        className="mt-4 flex flex-wrap gap-2"
      >
        {weeks.map(({ label }, index) => (
          <button
            key={label}
            type="button"
            aria-pressed={selected === index}
            onClick={() => setSelected(index)}
            className="min-h-11 rounded-lg border border-white/20 px-3 text-sm font-semibold text-[#e2e8f0] hover:bg-white/10 aria-pressed:bg-[#a9c5d5] aria-pressed:text-[#132635]"
          >
            {label}
          </button>
        ))}
      </div>
      <div aria-live="polite">
        <dl className="mt-4 grid grid-cols-2 gap-2 sm:grid-cols-3">
          {stats.map(([label, value]) => (
            <div key={label} className="rounded-lg bg-[#0f222c] p-3">
              <dt className="text-xs text-[#cbd5e1]">{label}</dt>
              <dd className="mt-1 break-words font-bold tabular-nums">
                {value}
              </dd>
            </div>
          ))}
        </dl>
        <p className="mt-5 text-sm font-semibold">
          {en ? "Orders by day" : "Rendelések naponta"}
        </p>
        <ul className="mt-2 grid grid-cols-5 gap-2">
          {week.orders.map((count, index) => (
            <li
              key={days[index]}
              className="grid justify-items-center text-xs text-[#e2e8f0]"
            >
              <span className="tabular-nums">{count}</span>
              <div
                aria-hidden="true"
                className="relative my-1 h-20 w-4/5 max-w-12 rounded bg-white/5"
              >
                <div
                  data-chart-bar
                  className="absolute inset-x-0 bottom-0 rounded bg-[#83bdba] motion-safe:transition-[height]"
                  style={{ height: `${(count / 30) * 100}%` }}
                />
              </div>
              <span>{days[index]}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
