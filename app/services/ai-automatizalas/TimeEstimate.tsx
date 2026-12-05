"use client";

import { useState } from "react";

export function TimeEstimate({ en }: { en: boolean }) {
  const [hours, setHours] = useState("8");
  const [share, setShare] = useState("50");
  const [costs, setCosts] = useState({ hourly: "", setup: "", recurring: "" });
  const valid = hours !== "" && share !== "" && Number(hours) >= 0 &&
    Number(hours) <= 168 && Number(share) >= 0 && Number(share) <= 100;
  const monthly = Number(hours) * Number(share) / 100 * 52 / 12;
  const result = new Intl.NumberFormat(en ? "en-GB" : "hu-HU", {
    maximumFractionDigits: 1,
  }).format(monthly);
  const validCosts = Object.values(costs).every(
    (value) => value !== "" && Number.isFinite(Number(value)) && Number(value) >= 0,
  );
  const monthlyValue = monthly * Number(costs.hourly) - Number(costs.recurring);
  const money = new Intl.NumberFormat(en ? "en-GB" : "hu-HU", {
    style: "currency", currency: "HUF", maximumFractionDigits: 0,
  });
  const costInputs = [
    { key: "hourly", label: en ? "Value of one hour (HUF)" : "Egy munkaóra értéke (Ft)" },
    { key: "setup", label: en ? "One-off project cost (HUF)" : "Egyszeri fejlesztési díj (Ft)" },
    { key: "recurring", label: en ? "Monthly running cost (HUF)" : "Havi üzemeltetési költség (Ft)" },
  ] as const;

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
      <details className="mt-4">
        <summary className="cursor-pointer font-semibold">
          {en ? "Estimate payback" : "Megtérülés becslése"}
        </summary>
        <div className="mt-4 grid gap-4 sm:grid-cols-3">
          {costInputs.map(({ key, label }) => (
            <label key={key} className="grid gap-2">
              {label}
              <input className="min-w-0 rounded-lg border border-slate-400 px-3 py-2" type="number" min="0" step="any" value={costs[key]} onChange={(event) => setCosts({ ...costs, [key]: event.target.value })} />
            </label>
          ))}
        </div>
        <output className="mt-4 block" aria-live="polite">
          {valid && validCosts ? (
            <>
              <strong>{en ? "Estimated monthly value after running costs" : "Becsült havi érték az üzemeltetés levonása után"}: {money.format(monthlyValue)}</strong>
              <p>{monthlyValue > 0
                ? (en ? "Estimated payback in months: " : "Becsült megtérülés hónapban: ") + new Intl.NumberFormat(en ? "en-GB" : "hu-HU", { maximumFractionDigits: 1 }).format(Number(costs.setup) / monthlyValue)
                : en ? "The estimated monthly value does not cover running costs." : "A becsült havi érték nem fedezi az üzemeltetési költséget."}</p>
            </>
          ) : en ? "Enter all three amounts. Use zero where there is no cost." : "Add meg mindhárom összeget. Ha nincs költség, írj nullát."}
        </output>
        <p className="mt-2 text-slate-600">{en ? "The value of freed-up time may differ from actual cash savings." : "A felszabaduló munkaidő értéke eltérhet a tényleges pénzügyi megtakarítástól."}</p>
      </details>
      <p className="mt-2 text-slate-600">
        {en ? "This estimate describes potential time savings. A pilot can measure the actual result, including review time." : "Ez a felszabaduló munkaidő becslése. A tényleges eredményt és az ellenőrzés idejét próba során lehet mérni."}
      </p>
    </div>
  );
}
