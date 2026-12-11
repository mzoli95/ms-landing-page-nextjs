"use client";

import Link from "next/link";
import { useId, useRef } from "react";
import { ArrowRight, Check, Clock3, Headset, Layers3, Workflow, X } from "lucide-react";

const plans = [
  {
    name: "IT Start",
    icon: Headset,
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
    icon: Workflow,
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
    icon: Layers3,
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
  const currency = en ? "HUF" : "Ft";
  const monthlyUnit = en ? "/ month" : "/ hó";
  const standardPrice = en
    ? `Standard fee: ${plan.standardPrice} ${currency} ${monthlyUnit}`
    : `Normál havidíj: ${plan.standardPrice} ${currency} ${monthlyUnit}`;
  const hours = `${plan.hours} ${en ? "hours / month" : "óra / hó"}`;
  const introLabel = en ? "Introductory price · first 12 months" : "Induló ár · első 12 hónap";
  const PlanIcon = plan.icon;
  const price = (
    <p className="text-[clamp(1.75rem,2.7vw,2.5rem)] leading-none font-extrabold tracking-tight tabular-nums">
      {plan.introductoryPrice} <span className="text-lg tracking-normal">{currency}</span>{" "}
      <span className="text-sm font-medium tracking-normal text-sky-100">{monthlyUnit}</span>
    </p>
  );
  const hourBadge = (
    <p className="flex w-fit items-center gap-1.5 rounded-lg border border-white/20 bg-white/10 px-2.5 py-1.5 text-sm font-semibold text-sky-50">
      <Clock3 size={15} aria-hidden="true" /> {hours}
    </p>
  );

  return (
    <article className="group relative flex min-w-0 flex-col rounded-3xl border border-sky-200 bg-white shadow-sm transition-shadow hover:shadow-lg dark:border-slate-700 dark:bg-slate-900">
      <header className="rounded-t-[calc(1.5rem-1px)] bg-linear-to-br from-[#112d43] via-[#174660] to-[#14605c] p-5 text-white sm:p-6">
        <div className="flex items-center gap-3">
          <PlanIcon size={38} aria-hidden="true" className="shrink-0 rounded-xl bg-white/10 p-2 text-teal-200" />
          <h3 className="text-xl font-bold text-white">{plan.name}</h3>
        </div>
        <p className="mt-4 mb-2 text-xs font-semibold text-teal-100">{introLabel}</p>
        {price}
        <p className="mt-2 mb-4 text-sm text-sky-100">{standardPrice}</p>
        {hourBadge}
      </header>
      <p className="px-5 pt-4 text-sm leading-6 text-slate-700 lg:min-h-20 sm:px-6 dark:text-slate-300">{summary}</p>
      <div className="space-y-4 px-5 pt-3 pb-5 text-sm text-slate-800 sm:px-6 dark:text-slate-200">
        {includedPlans.map((included) => (
          <div key={included.name}>
            {index > 0 && (
              <p className="mb-2 border-b border-sky-100 pb-1.5 font-bold text-[#174660] dark:border-slate-700 dark:text-teal-200">
                {included === plan
                  ? en ? `Added in ${plan.name}` : `Amit az ${plan.name} hozzáad`
                  : en ? `All ${included.name} services` : `Az ${included.name} teljes tartalma`}
              </p>
            )}
            <ul role="list" className="space-y-1.5">
              {included.services.map((service) => (
                <li key={service[0]} className="flex items-start gap-2">
                  <Check aria-hidden="true" size={16} className="mt-0.5 shrink-0 text-teal-700 dark:text-teal-300" />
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
        className="mx-5 mt-auto mb-5 flex min-h-11 items-center justify-between gap-2 rounded-xl bg-sky-50 px-3 text-sm font-bold text-[#174660] transition-colors after:absolute after:inset-0 after:rounded-3xl after:content-[''] group-hover:bg-sky-100 focus-visible:outline-none focus-visible:after:outline-2 focus-visible:after:outline-offset-4 focus-visible:after:outline-sky-600 sm:mx-6 dark:bg-slate-800 dark:text-teal-200 dark:group-hover:bg-slate-700"
      >
        {en ? "View plan details" : "Csomag részletei"}
        <ArrowRight size={17} aria-hidden="true" />
      </button>

      <dialog
        ref={dialog}
        aria-labelledby={titleId}
        className="fixed inset-0 m-auto max-h-[90dvh] w-[calc(100%-1rem)] max-w-2xl overflow-y-auto overscroll-contain rounded-3xl bg-white text-slate-950 shadow-2xl backdrop:bg-slate-950/65 backdrop:backdrop-blur-sm sm:w-[calc(100%-3rem)] dark:bg-slate-900 dark:text-white"
      >
        <header className="bg-linear-to-br from-[#112d43] via-[#174660] to-[#14605c] p-5 text-white sm:p-7">
          <div className="flex items-center justify-between gap-3">
            <div className="flex items-center gap-3">
              <PlanIcon size={42} aria-hidden="true" className="shrink-0 rounded-xl bg-white/10 p-2.5 text-teal-200" />
              <h2 id={titleId} className="text-2xl font-bold text-white">{plan.name}</h2>
            </div>
            <form method="dialog">
              <button type="submit" aria-label={en ? "Close" : "Bezárás"} className="grid size-11 place-items-center rounded-xl border border-white/20 bg-white/10 text-white hover:bg-white/20 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white">
                <X size={20} aria-hidden="true" />
              </button>
            </form>
          </div>
          <div className="mt-4 flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="mb-2 text-xs font-semibold text-teal-100">{introLabel}</p>
              {price}
              <p className="mt-2 text-sm text-sky-100">{standardPrice}</p>
            </div>
            {hourBadge}
          </div>
        </header>
        <div className="p-5 sm:p-7">
          <p className="mb-4 text-sm leading-6 font-medium text-slate-700 sm:text-base dark:text-slate-200">{summary}</p>
          <div className="overflow-hidden rounded-xl border border-slate-200 dark:border-slate-700">
            <table className="w-full table-fixed text-left text-sm leading-5">
              <thead className="bg-slate-100 text-slate-800 dark:bg-slate-800 dark:text-slate-100">
                <tr>
                  <th scope="col" className="w-2/5 px-3 py-2.5 sm:px-4">{en ? "Included service" : "Szolgáltatás"}</th>
                  <th scope="col" className="px-3 py-2.5 sm:px-4">{en ? "What it means in practice" : "Mit jelent a gyakorlatban?"}</th>
                </tr>
              </thead>
              {includedPlans.map((included) => (
                <tbody key={included.name}>
                  {index > 0 && <tr><th colSpan={2} scope="rowgroup" className="bg-teal-50 px-3 py-2 text-teal-900 sm:px-4 dark:bg-teal-950/45 dark:text-teal-200">{included.name}</th></tr>}
                  {included.services.map(([huTitle, huDescription, enTitle, enDescription]) => (
                    <tr key={huTitle} className="border-t border-slate-200 align-top dark:border-slate-700">
                      <th scope="row" className="px-3 py-3 font-semibold hyphens-auto [overflow-wrap:anywhere] sm:px-4">{en ? enTitle : huTitle}</th>
                      <td className="px-3 py-3 text-slate-700 sm:px-4 dark:text-slate-300">{en ? enDescription : huDescription}</td>
                    </tr>
                  ))}
                </tbody>
              ))}
            </table>
          </div>
          <p className="mt-4 rounded-xl bg-sky-50 px-3 py-3 text-sm leading-5 text-slate-700 dark:bg-slate-800 dark:text-slate-200">
            {en
              ? `The ${plan.hours} hours are the total monthly allowance for all services listed above. We agree together which tasks to tackle first.`
              : `A havi ${plan.hours} óra a fenti szolgáltatások közös kerete. Együtt döntjük el, melyik feladattal érdemes kezdeni.`}
          </p>
          <Link className={contactClassName + " mt-4 w-full text-center sm:w-auto"} href="/contact?topic=monthly-support">
            {en ? "Check availability" : "Érdeklődöm a szabad kapacitásról"}
          </Link>
        </div>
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
