"use client";

import { useState } from "react";

export function TimeEstimate({ en }: { en: boolean }) {
  const [hours, setHours] = useState("8");
  const [share, setShare] = useState("50");
  const valid = hours !== "" && share !== "" && Number(hours) >= 0 &&
    Number(hours) <= 168 && Number(share) >= 0 && Number(share) <= 100;
  const monthly = Number(hours) * Number(share) / 100 * 52 / 12;
  const result = new Intl.NumberFormat(en ? "en-GB" : "hu-HU", {
    maximumFractionDigits: 1,
  }).format(monthly);

  return (
    <div className="mt-8 rounded-2xl border border-slate-200 bg-white p-5 sm:p-7">
      <h2 className="text-xl font-bold">{en ? "Estimate time saved" : "Mennyi idő szabadulhat fel?"}</h2>
      <div className="mt-4 grid gap-4 sm:grid-cols-2">
        <label className="grid gap-2">
          {en ? "Current team workload (hours per week)" : "A csapat jelenlegi ráfordítása (óra hetente)"}
          <input className="rounded-lg border border-slate-400 px-3 py-2" type="number" min="0" max="168" step="any" value={hours} onChange={(event) => setHours(event.target.value)} />
        </label>
        <label className="grid gap-2">
          {en ? "Share of work that could be automated (%)" : "Automatizálható munka becsült aránya (%)"}
          <input className="rounded-lg border border-slate-400 px-3 py-2" type="number" min="0" max="100" step="any" value={share} onChange={(event) => setShare(event.target.value)} />
        </label>
      </div>
      <output className="mt-4 block text-lg font-bold" aria-live="polite">
        {valid
          ? en ? `${result} hours per month` : `${result} óra havonta`
          : en ? "Enter 0–168 hours and 0–100%." : "Adj meg 0–168 órát és 0–100%-ot."}
      </output>
      <p className="mt-2 text-slate-600">
        {en ? "This estimate describes potential time savings. A pilot can measure the actual result, including review time." : "Ez a felszabaduló munkaidő becslése. A tényleges eredményt és az ellenőrzés idejét próba során lehet mérni."}
      </p>
    </div>
  );
}
