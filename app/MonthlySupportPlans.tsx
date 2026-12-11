"use client";

import Link from "next/link";
import { useId, useRef } from "react";
import { Check } from "lucide-react";

const plans = [
  {
    name: "IT Start",
    introductoryPrice: "48 000",
    standardPrice: "64 000",
    hours: 8,
    summary: ["Biztos háttér a mindennapi IT-feladatokhoz.", "Reliable support for everyday IT needs."],
    services: [
      ["Távoli IT-segítség", "Számítógép-, e-mail- és hozzáférési hibák kivizsgálása és elhárítása.", "Remote IT support", "Investigate and fix computer, email and access issues."],
      ["Weboldal-karbantartás", "Egyeztetett rendszer- és bővítményfrissítések, kisebb tartalmi módosítások.", "Website maintenance", "Agreed system and plugin updates and small content changes."],
      ["Mentés frissítés előtt", "A karbantartott weboldal mentése az egyeztetett rendszerfrissítések előtt.", "Pre-update website backups", "Back up the maintained website before agreed system updates."],
    ],
  },
  {
    name: "IT Business",
    introductoryPrice: "78 000",
    standardPrice: "128 000",
    hours: 16,
    summary: ["Kevesebb kézi munka, több idő az ügyfeleidre.", "Less manual work, more time for your customers."],
    services: [
      ["Kisebb fejlesztések", "Meglévő weboldalak, űrlapok és belső eszközök bővítése.", "Small development tasks", "Extend existing websites, forms and internal tools."],
      ["Automatizálás és integráció", "Például adatok továbbítása egy űrlapról a CRM-be, vagy automatikus értesítések beállítása.", "Automation and integrations", "For example, send form submissions to your CRM or set up automatic notifications."],
      ["Céges fiókok és jogosultságok", "Felhasználók és hozzáférések kezelése az egyeztetett rendszerekben, például Microsoft 365-ben.", "Business accounts and permissions", "Manage users and access in agreed systems, such as Microsoft 365."],
      ["Mentések állapotellenőrzése", "Átnézzük az egyeztetett mentési feladatok állapotát és jelezzük, ha javításra van szükség.", "Backup health checks", "Review the status of agreed backup jobs and flag issues that need attention."],
    ],
  },
  {
    name: "IT Partner",
    introductoryPrice: "148 000",
    standardPrice: "256 000",
    hours: 32,
    summary: ["Közösen megtervezzük, mit fejlesszünk, és hónapról hónapra haladunk vele.", "Plan improvements together and deliver them month by month."],
    services: [
      ["Folyamatos fejlesztés", "Nagyobb fejlesztések ütemezése több hónapra, egyeztetett lépésekben.", "Ongoing development", "Deliver larger improvements in agreed stages over several months."],
      ["Havi szakmai egyeztetés", "Átnézzük, mi készült el, és közösen kijelöljük a következő hónap prioritásait.", "Monthly planning call", "Review what shipped and agree on the priorities for the next month."],
      ["IT-fejlesztési terv", "Ütemezzük a fontos frissítéseket, fejlesztéseket és az elavult rendszerek cseréjét.", "IT improvement roadmap", "Schedule important updates, improvements and replacements for ageing systems."],
      ["Havi összefoglaló", "Rövid áttekintés az elvégzett feladatokról, az órakeret felhasználásáról és a nyitott teendőkről.", "Monthly activity summary", "A short overview of completed work, hours used and outstanding tasks."],
    ],
  },
] as const;

function PlanCard({ index, en, contactClassName }: { index: number; en: boolean; contactClassName: string }) {
  const plan = plans[index];
  const dialog = useRef<HTMLDialogElement>(null);
  const titleId = useId();
  const includedPlans = plans.slice(0, index + 1);
  const summary = plan.summary[en ? 1 : 0];
  const serviceTitleIndex = en ? 2 : 0;
  const monthlyUnit = en ? "HUF / month" : "Ft / hó";
  const price = `${plan.introductoryPrice} ${monthlyUnit}`;
  const standardPrice = en
    ? `Standard fee: ${plan.standardPrice} ${monthlyUnit}`
    : `Normál havidíj: ${plan.standardPrice} ${monthlyUnit}`;
  const hours = `${plan.hours} ${en ? "hours / month" : "óra / hó"}`;

  return (
    <article className="relative flex flex-col gap-3 rounded-2xl bg-[#173a56] p-5 text-white sm:p-6">
      <h3 className="text-xl font-bold text-white">{plan.name}</h3>
      <span className="self-start rounded-full bg-teal-100 px-2.5 py-1 text-xs font-bold text-teal-950">
        {en ? "Introductory price · first 12 months" : "Induló ár · első 12 hónap"}
      </span>
      <p className="text-2xl font-bold">
        {plan.introductoryPrice} {en ? "HUF" : "Ft"} <span className="text-sm font-medium text-sky-100">{en ? "/ month" : "/ hó"}</span>
      </p>
      <p className="text-sm text-sky-100">{standardPrice}</p>
      <p className="font-semibold text-sky-100">{hours}</p>
      <p className="text-sm leading-6 text-sky-50">{summary}</p>
      <div className="space-y-3 border-t border-white/20 pt-3 text-sm text-sky-50">
        {includedPlans.map((included) => (
          <div key={included.name}>
            {index > 0 && (
              <p className="mb-1.5 font-semibold text-teal-100">
                {included === plan
                  ? en ? `Added in ${plan.name}` : `Amit az ${plan.name} hozzáad`
                  : en ? `All ${included.name} services` : `Az ${included.name} teljes tartalma`}
              </p>
            )}
            <ul role="list" className="space-y-1.5">
              {included.services.map((service) => (
                <li key={service[0]} className="flex items-start gap-2">
                  <Check aria-hidden="true" size={16} className="mt-0.5 shrink-0 text-teal-200" />
                  {service[serviceTitleIndex]}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <button
        type="button"
        aria-haspopup="dialog"
        aria-label={en ? `View ${plan.name} details` : `${plan.name} csomag részletei`}
        onClick={() => dialog.current?.showModal()}
        className="mt-auto self-start pt-2 text-sm font-bold text-teal-100 underline underline-offset-4 after:absolute after:inset-0 after:rounded-2xl after:content-[''] focus-visible:outline-none focus-visible:after:outline-2 focus-visible:after:outline-offset-4 focus-visible:after:outline-sky-500"
      >
        {en ? "View plan details" : "Csomag részletei"}
      </button>

      <dialog
        ref={dialog}
        aria-labelledby={titleId}
        className="fixed inset-0 m-auto max-h-[85dvh] w-[calc(100%-2rem)] max-w-xl overflow-y-auto overscroll-contain rounded-2xl bg-white p-5 text-slate-950 shadow-2xl backdrop:bg-slate-950/70 sm:p-7 dark:bg-slate-900 dark:text-white"
      >
        <div className="flex items-start justify-between gap-4">
          <div>
            <h2 id={titleId} className="text-2xl font-bold">{plan.name}</h2>
            <p className="mt-1 text-sm font-semibold text-slate-700 dark:text-slate-300">
              {en ? "First 12 months" : "Első 12 hónap"} · {price}
            </p>
            <p className="mt-1 text-sm text-slate-700 dark:text-slate-300">{standardPrice}</p>
            <p className="mt-1 text-sm font-semibold text-slate-700 dark:text-slate-300">{hours}</p>
          </div>
          <form method="dialog">
            <button type="submit" className="min-h-11 rounded-lg border border-slate-400 px-3 text-sm font-semibold">
              {en ? "Close" : "Bezárás"}
            </button>
          </form>
        </div>
        <p className="mt-4 text-slate-700 dark:text-slate-300">{summary}</p>
        <table className="mt-4 w-full table-fixed text-left text-sm">
          <thead className="bg-slate-100 dark:bg-slate-800">
            <tr>
              <th scope="col" className="w-2/5 p-2">{en ? "Included service" : "Szolgáltatás"}</th>
              <th scope="col" className="p-2">{en ? "What it means in practice" : "Mit jelent a gyakorlatban?"}</th>
            </tr>
          </thead>
          {includedPlans.map((included) => (
            <tbody key={included.name}>
              <tr><th colSpan={2} scope="rowgroup" className="px-2 pt-3 pb-1 text-sky-800 dark:text-sky-300">{included.name}</th></tr>
              {included.services.map(([huTitle, huDescription, enTitle, enDescription]) => (
                <tr key={huTitle} className="border-b border-slate-200 align-top dark:border-slate-700">
                  <th scope="row" className="p-2 font-semibold">{en ? enTitle : huTitle}</th>
                  <td className="p-2">{en ? enDescription : huDescription}</td>
                </tr>
              ))}
            </tbody>
          ))}
        </table>
        <p className="mt-4 text-sm text-slate-700 dark:text-slate-300">
          {en
            ? `The ${plan.hours} hours are the total monthly allowance for all services listed above. We agree together which tasks to tackle first.`
            : `A havi ${plan.hours} óra a fenti szolgáltatások közös kerete. Együtt döntjük el, melyik feladattal érdemes kezdeni.`}
        </p>
        <Link className={contactClassName + " mt-5"} href="/contact?topic=monthly-support">
          {en ? "Check availability" : "Érdeklődöm a szabad kapacitásról"}
        </Link>
      </dialog>
    </article>
  );
}

export function MonthlySupportPlans({ en, contactClassName }: { en: boolean; contactClassName: string }) {
  return (
    <div id="havi-orakeret" className="grid scroll-mt-24 gap-4 md:grid-cols-3">
      {plans.map((plan, index) => <PlanCard key={plan.name} index={index} en={en} contactClassName={contactClassName} />)}
    </div>
  );
}
