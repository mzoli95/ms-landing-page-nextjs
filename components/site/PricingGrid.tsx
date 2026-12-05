import { supportPricing } from "@/components/lib/support-pricing";
import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import type { Lang } from "@/components/lib/i18n";
import { getDictionary } from "@/components/lib/dictionary";
import { getFocusedOffers } from "@/components/lib/focused-offers";
import type { OfferExample } from "@/components/lib/focused-offers";
import { OfferExamples } from "@/components/site/OfferExamples";
import { PriceView } from "./PriceView";
import { EditorialImage } from "@/components/ui/EditorialImage";
import { editorial } from "@/components/lib/page-visuals";

type Plan = {
  name: string;
  price: string;
  hint: string;
  popular?: boolean;
  features: string[];
  examples?: OfferExample[];
};

function PlanCard({
  id,
  plan,
  lang,
  hardware = false,
  topic = "development",
  showDetails = true,
}: {
  id?: string;
  plan: Plan;
  lang: Lang;
  hardware?: boolean;
  topic?: string;
  showDetails?: boolean;
}) {
  const t = getDictionary(lang);

  return (
    <Card
      id={id}
      className={`case-anchor relative flex h-full flex-col p-6 target:ring-2 target:ring-blue-500 ${plan.popular ? "border-blue-300 ring-2 ring-blue-100 dark:border-blue-700 dark:ring-blue-950" : ""}`}
    >
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="text-base font-extrabold text-slate-900">
          {plan.name}
        </div>
        {plan.popular && (
          <div className="ml-2 rounded-full bg-blue-700 px-3 py-1 text-xs font-bold text-white">
            {t.pricingGrid.labels.mostPopular}
          </div>
        )}
      </div>

      <div className="mt-2 text-3xl font-extrabold tracking-tight text-slate-900">
        {plan.price}
      </div>

      <div className="mt-2 text-sm text-slate-600">{plan.hint}</div>

      <ul data-price-features className="mt-5 space-y-2 text-sm text-slate-600">
        {plan.features.map((f) => (
          <li key={f} className="flex items-start gap-2">
            <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-slate-900" />
            <span className="leading-6">{f}</span>
          </li>
        ))}
      </ul>

      <OfferExamples examples={plan.examples} lang={lang} />

      {showDetails && (
        <details className="group mt-5 border-t border-slate-200 pt-4">
          <summary className="flex cursor-pointer list-none items-center gap-3 text-sm font-bold text-blue-700 marker:hidden dark:text-blue-300">
            <span
              aria-hidden="true"
              className="text-lg leading-none transition group-open:rotate-45"
            >
              +
            </span>
            <span>{lang === "en" ? "More details" : "Bővebben"}</span>
          </summary>
          <div className="mt-4 rounded-xl bg-slate-50 p-4 text-sm leading-6 text-slate-600">
            {hardware
              ? lang === "en"
                ? "The listed price is the service fee. Parts are quoted separately after compatibility checks and a short assessment. No component is purchased without approval. For printers, scanners, network and other electronic devices, we agree whether a specialist repair is needed after setup and diagnosis."
                : "A feltüntetett összeg munkadíj. Az alkatrészekre kompatibilitás-ellenőrzés és rövid felmérés után külön ajánlat készül. Jóváhagyás nélkül nem történik beszerzés. Nyomtató, szkenner, hálózati és egyéb elektronikai eszköznél a beállítás és hibafeltárás után egyeztetjük, ha szakszervizes alkatrészjavítás szükséges."
              : lang === "en"
                ? "The starting price covers the listed baseline scope. Data sources, users, integrations, delivery criteria and any external subscription fees are confirmed before work begins."
                : "A kezdőár a felsorolt alaptartalomra vonatkozik. Indulás előtt rögzítjük az adatforrásokat, a felhasználókat, az integrációkat, az átadás feltételeit és az esetleges külső előfizetések díját."}
          </div>
        </details>
      )}

      <div data-price-action className="mt-auto pt-6">
        <Button href={`/contact?topic=${topic}`} className="w-full">
          {t.pricingGrid.labels.requestOffer}
        </Button>
      </div>
    </Card>
  );
}

export function PricingGrid({
  lang = "hu",
  mode = "full",
  expandedCategory,
}: {
  lang?: Lang;
  mode?: "full" | "teaser" | "link-only";
  expandedCategory?: string;
}) {
  const t = getDictionary(lang);
  const en = lang === "en";
  const { plans, pcPlans } = t.pricingGrid;
  const topicFor = (plan: Plan) => {
    const index = plans.indexOf(plan);
    if ([4, 5, 6, 8, 10, 11].includes(index)) return "web";
    if (index === 1) return "excel";
    if (index === 7) return "reports";
    return "development";
  };
  const featured = getFocusedOffers(lang);
  const aiPlans: Plan[] = (en ? [
    ["Company AI assessment", "39,900 HUF", "Identify a suitable first workflow and how to measure it."],
    ["AI document processing", "From 149,000 HUF", "Extract key fields from sample documents for human review."],
    ["Company AI assistant", "From 249,000 HUF", "Answer questions using approved internal documents."],
  ] : [
    ["Céges AI-felmérés", "39 900 Ft", "Kiválasztjuk az első alkalmas folyamatot és a mérés módját."],
    ["AI-alapú iratfeldolgozás", "149 000 Ft-tól", "Adatok kinyerése mintadokumentumokból, emberi ellenőrzéssel."],
    ["Céges AI-asszisztens", "249 000 Ft-tól", "Válaszok jóváhagyott belső dokumentumok alapján."],
  ]).map(([name, price, hint]) => ({ name, price, hint, features: [] }));
  const groups = [
    {
      id: "ai",
      label: en ? "AI and automation" : "AI és automatizálás",
      title: en ? "AI and business automation" : "AI és üzleti automatizálás",
      items: [...aiPlans, ...plans.slice(0, 2)],
      hardware: false,
    },
    {
      id: "development",
      label: en ? "Development" : "Fejlesztés",
      title: en
        ? "Software, websites and automation"
        : "Szoftver, weboldal és automatizálás",
      items: plans.slice(2, 8),
      hardware: false,
    },
    {
      id: "hardware",
      label: en ? "PC service" : "PC-szerviz",
      title: en
        ? "PC service, device setup and remote help"
        : "PC-szerviz, eszközbeállítás és távsegítség",
      items: pcPlans,
      hardware: true,
    },
    {
      id: "support",
      label: en ? "Monthly support" : "Havi támogatás",
      title: en
        ? "Monthly maintenance and visibility"
        : "Havi karbantartás és láthatóság",
      items: plans.filter((p) => /hó|month/.test(p.price)),
      hardware: false,
    },
    {
      id: "consulting",
      label: en ? "Consulting" : "Tanácsadás",
      title: en
        ? "Consulting and development hours"
        : "Tanácsadás és fejlesztési órakeretek",
      items: plans.slice(12).filter((p) => !/hó|month/.test(p.price)),
      hardware: false,
    },
  ];
  if (mode === "link-only")
    return (
      <Button href="/pricing">
        {en ? "View all prices" : "Teljes árlista"}
      </Button>
    );
  return (
    <div className="space-y-10">
      {mode === "full" && (
        <PriceView
          key={expandedCategory ?? "all"}
          en={en}
          initialCategory={expandedCategory}
          travel={supportPricing[lang].travel}
          groups={groups.map((group) => ({
            id: group.id,
            title: group.title,
            label: group.label,
            items: group.items.map((plan) => (
              <PlanCard
                key={plan.name}
                id={
                  group.hardware
                    ? `price-pc-${pcPlans.indexOf(plan)}`
                    : aiPlans.includes(plan)
                      ? `price-ai-${aiPlans.indexOf(plan)}`
                      : `price-plan-${plans.indexOf(plan)}`
                }
                plan={plan}
                lang={lang}
                hardware={group.hardware}
                topic={group.hardware ? "hardware" : aiPlans.includes(plan) ? "ai-automation" : topicFor(plan)}
              />
            )),
          }))}
        />
      )}
      <section aria-labelledby="starting-options">
        <h2 id="starting-options" className="text-xl font-bold text-slate-900">
          {en ? "Four ways to get started" : "Négy lehetőség az induláshoz"}
        </h2>
        <p className="mt-3 text-sm leading-7 text-slate-600">
          {en
            ? "Start with a specific task. These are indicative ranges: we confirm the scope, fee and delivery criteria before work begins. Additional work needs a separate agreement."
            : "Induljunk egy konkrét feladattal. Az ársávok irányadóak: a tartalmat, díjat és az átadás feltételeit a munka előtt rögzítjük. További munka csak külön egyeztetéssel indul."}
        </p>
        <div className="mt-5 grid gap-5 md:grid-cols-2">
          {featured.map((plan) => (
            <PlanCard
              key={plan.id}
              id={`offer-${plan.id}`}
              plan={plan}
              lang={lang}
              topic={plan.topic}
              hardware={plan.topic === "hardware"}
              showDetails={false}
            />
          ))}
        </div>
      </section>
      <div className="grid items-center gap-5 rounded-2xl border border-blue-200 bg-blue-50 p-6 dark:border-blue-900 dark:bg-blue-950/40 md:grid-cols-[minmax(0,1.4fr)_minmax(0,0.6fr)]">
        <div>
          <h2 className="text-lg font-bold text-slate-900">
            {en ? "What the prices cover" : "Mit tartalmaznak az árak?"}
          </h2>
          <p className="mt-3 text-sm leading-7 text-slate-600">
            {en
              ? "Project fees cover the listed scope. Monthly services recur. Hourly work uses an agreed time allowance. Hosting, domains, licences, advertising budgets, parts and travel are separate where applicable. We agree the scope and total fee before work begins."
              : "A projektdíj a felsorolt tartalmat fedezi. A havi szolgáltatások ismétlődő díjak, az óradíjas munkákhoz időkeretet egyeztetünk. A tárhely, domain, licencek, hirdetési keret, alkatrészek és kiszállás szükség esetén külön tételek. A tartalmat és a végösszeget a munka előtt rögzítjük."}
          </p>
          <p className="mt-3 text-sm leading-6 text-slate-600">
            {t.pricingGrid.labels.noteText}
          </p>
        </div>
        <EditorialImage src={editorial.planning} className="max-h-48" />
      </div>
      {mode !== "full" && (
        <Button href="/pricing" variant="ghost">
          {en ? "View all prices" : "Teljes árlista"}
        </Button>
      )}
      <div className="flex flex-wrap items-center justify-between gap-5 rounded-2xl border border-slate-200 bg-white p-6">
        <p className="max-w-2xl text-sm leading-7 text-slate-600">
          {en
            ? "Does your request fall outside these packages? Describe the task or the issue with your device, and we will work out a suitable scope."
            : "Nem illik rád egyik csomag sem? Írd le a feladatot vagy az eszközöd hibáját, és közösen meghatározzuk a szükséges munkát."}
        </p>
        <Button href="/contact?topic=other">
          {en ? "Request a custom quote" : "Egyedi ajánlatot kérek"}
        </Button>
      </div>
    </div>
  );
}
