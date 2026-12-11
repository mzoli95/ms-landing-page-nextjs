"use client";

import Link from "next/link";
import { useId, useRef } from "react";
import { ArrowRight, Check, Clock3, Headset, Layers3, Workflow, X } from "lucide-react";
import { formatForints, formatGrossForints, netPriceNote } from "@/components/lib/price-vat";

const plans = [
  {
    name: "IT Start",
    icon: Headset,
    introductoryPrice: 40_000,
    standardPrice: 55_000,
    hours: 4,
    summary: ["Biztos háttér a mindennapi IT-feladatokhoz.", "Reliable support for everyday IT needs."],
    services: [
      ["Távoli IT-segítség", "Számítógép-, e-mail- és hozzáférési hibák kivizsgálása és elhárítása.", "Remote IT support", "Investigate and fix computer, email and access issues."],
      ["Egy weboldal alapkarbantartása", "Egy egyeztetett weboldalon kisebb tartalmi változtatások, valamint tervezett frissítések előzetes mentéssel.", "Basic maintenance for one website", "Small content changes and planned updates with a pre-update backup for one agreed website."],
    ],
  },
  {
    name: "IT Business",
    icon: Workflow,
    introductoryPrice: 80_000,
    standardPrice: 105_000,
    hours: 8,
    summary: ["Kevesebb kézi munka, több idő az ügyfeleidre.", "Less manual work, more time for your customers."],
    services: [
      ["Meglévő automatizmusok igazítása", "Például egy már működő értesítés címzettjének vagy adatmezőjének módosítása.", "Minor adjustments to existing automations", "For example, change the recipient or data field of an existing notification."],
      ["Céges fiókok és jogosultságok", "Felhasználók és hozzáférések kezelése az egyeztetett rendszerekben, például Microsoft 365-ben.", "Business accounts and permissions", "Manage users and access in agreed systems, such as Microsoft 365."],
      ["Mentések állapotellenőrzése", "Átnézzük az egyeztetett mentési feladatok állapotát és jelezzük, ha javításra van szükség.", "Backup health checks", "Review the status of agreed backup jobs and flag issues that need attention."],
    ],
  },
  {
    name: "IT Partner",
    icon: Layers3,
    introductoryPrice: 160_000,
    standardPrice: 210_000,
    hours: 16,
    summary: ["Közösen megtervezzük, mit fejlesszünk, és hónapról hónapra haladunk vele.", "Plan improvements together and deliver them month by month."],
    services: [
      ["Kisebb fejlesztések", "Előre egyeztetett módosítások a meglévő űrlapokon, riportokon és belső eszközökön.", "Small development tasks", "Agreed changes to existing forms, reports and internal tools."],
      ["Havi tervezés és összefoglaló", "Átnézzük az elvégzett munkát és a felhasznált órákat, majd kijelöljük a következő feladatokat.", "Monthly planning and summary", "Review completed work and hours used, then agree on the next tasks."],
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
  const monthlyUnit = en ? " / month" : " / hó";
  const priceMarker = <sup className="ml-0.5 text-xs font-semibold tracking-normal text-sky-100">*</sup>;
  const priceNote = netPriceNote(en);
  const grossLabel = en ? "Gross" : "Bruttó";
  const hours = en ? `${plan.hours} hours every month` : `Havi ${plan.hours} óra`;
  const introLabel = en ? "Introductory price · first 3 months" : "Induló ár · első 3 hónap";
  const PlanIcon = plan.icon;
  const price = (
    <div>
      <p className="text-[clamp(1.75rem,2.7vw,2.5rem)] leading-none font-extrabold tracking-tight tabular-nums">
        {formatForints(plan.introductoryPrice, en)}
        <span className="text-sm font-medium tracking-normal text-sky-100">{monthlyUnit}</span>
        {priceMarker}
      </p>
      <p className="mt-2 text-sm leading-5 text-sky-50">{grossLabel} {formatGrossForints(plan.introductoryPrice, en)}{monthlyUnit}</p>
    </div>
  );
  const regularPrice = (
    <div className="mt-3 border-t border-white/20 pt-2 text-xs leading-5 text-sky-100">
      <p className="font-semibold">
        {en ? "Standard fee: " : "Normál havidíj: "}{formatForints(plan.standardPrice, en)}{monthlyUnit}{priceMarker}
      </p>
      <p>{grossLabel} {formatGrossForints(plan.standardPrice, en)}{monthlyUnit}</p>
    </div>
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
        {regularPrice}
        <div className="mt-3">{hourBadge}</div>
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
        className="mx-5 mt-auto flex min-h-11 items-center justify-between gap-2 rounded-xl bg-sky-50 px-3 text-sm font-bold text-[#174660] transition-colors after:absolute after:inset-0 after:rounded-3xl after:content-[''] group-hover:bg-sky-100 focus-visible:outline-none focus-visible:after:outline-2 focus-visible:after:outline-offset-4 focus-visible:after:outline-sky-600 sm:mx-6 dark:bg-slate-800 dark:text-teal-200 dark:group-hover:bg-slate-700"
      >
        {en ? "View plan details" : "Csomag részletei"}
        <ArrowRight size={17} aria-hidden="true" />
      </button>
      <p className="mx-5 mt-2 mb-5 text-right text-xs leading-5 text-slate-600 sm:mx-6 dark:text-slate-300">{priceNote}</p>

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
              {regularPrice}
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
              ? `The ${plan.hours} hours cover the agreed work, checks and planning combined. We agree priorities together and ask before going over the allowance.`
              : `A havi ${plan.hours} óra közös keret a munkára, ellenőrzésre és egyeztetésre. Közösen állítjuk sorrendbe a feladatokat. Kereten felüli munkát csak jóváhagyás után végzek.`}
          </p>
          <Link className={contactClassName + " mt-4 w-full text-center sm:w-auto"} href="/contact?topic=monthly-support">
            {en ? "Check availability" : "Érdeklődöm a szabad kapacitásról"}
          </Link>
          <p className="mt-2 text-right text-xs leading-5 text-slate-600 dark:text-slate-300">{priceNote}</p>
        </div>
      </dialog>
    </article>
  );
}

export function MonthlySupportPlans({ en, contactClassName }: { en: boolean; contactClassName: string }) {
  return (
    <div id="havi-orakeret" className="scroll-mt-24">
      <div className="grid gap-4 md:grid-cols-3">
        {plans.map((plan, index) => <PlanCard key={plan.name} index={index} en={en} contactClassName={contactClassName} />)}
      </div>
      <p className="mt-4 max-w-3xl text-sm leading-6 text-slate-700 dark:text-slate-300">
        {en
          ? "Support is scheduled for agreed systems. New websites, new automations, migrations, on-site visits and emergency cover are quoted separately."
          : "A támogatás előre egyeztetett rendszerekre és időszakokra vonatkozik. Új weboldal, új automatizmus, költöztetés, kiszállás és sürgősségi ügyelet külön ajánlat alapján kérhető."}
      </p>
    </div>
  );
}
