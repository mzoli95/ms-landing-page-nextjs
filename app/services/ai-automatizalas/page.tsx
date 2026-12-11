import { BookOpenCheck, FileSearch, Files, Network, Sheet } from "lucide-react";
import { AutomationSamples } from "@/app/AutomationSamples";
import { Breadcrumbs } from "@/components/site/Breadcrumbs";
import { getLangFromCookies } from "@/components/lib/i18n";
import { getDictionary } from "@/components/lib/dictionary";
import { PriceAmount } from "@/components/site/PriceAmount";
import { localizedMetadata } from "@/components/lib/localized-metadata";
import { pageMetadata } from "@/components/lib/metadata";
import { editorial } from "@/components/lib/page-visuals";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { EditorialImage } from "@/components/ui/EditorialImage";
import { Section } from "@/components/ui/Section";
import { TimeEstimate } from "./TimeEstimate";

const path = "/services/ai-automatizalas";

export default async function AutomationPage() {
  const lang = await getLangFromCookies();
  const en = lang === "en";
  const offers = getDictionary(lang).pricingGrid.plans.slice(0, 2);
  const title = en
    ? "AI, automation and integrations"
    : "AI, automatizálás és integrációk";
  const examples = [
    {
      Icon: Network,
      title: en ? "Connect your systems" : "Rendszerek összekötése",
      description: en
        ? "Send new webshop orders to your inventory or invoicing software. Agree which system owns each field and how failed transfers are handled."
        : "A webshopból a rendelés kerüljön át a készletkezelőbe vagy a számlázóba. Előre tisztázzuk, melyik rendszerben van az eredeti adat, és mi történik, ha egy átadás hibázik.",
    },
    {
      Icon: FileSearch,
      title: en ? "Document assistant (RAG)" : "Dokumentumasszisztens (RAG)",
      description: en
        ? "Ask a question about approved guides or internal policies. The answer includes its source, and the assistant can say when it cannot find support for an answer."
        : "Kérdezz a belső útmutatóidból vagy szabályzataidból. A válasz mellett látszik a forrás, és az asszisztens jelzi, ha nem talál elég információt.",
    },
    {
      Icon: Files,
      title: en
        ? "Extract data from documents"
        : "Adatkinyerés dokumentumokból",
      description: en
        ? "Extract fields such as supplier, date and amount from incoming PDFs. A team member can approve uncertain fields before saving."
        : "A beérkező PDF-ekből készülhet egy előtöltött adatlap partnernévvel, dátummal és összeggel. A bizonytalan mezőket mentés előtt át lehet nézni.",
    },
    {
      Icon: Sheet,
      title: en
        ? "Process Excel files and reports"
        : "Excel-feldolgozás és riportok",
      description: en
        ? "Turn supplier files into a consistent webshop import or combine weekly exports into a report. Rules handle calculation and flag unusual rows."
        : "Beszállítói fájlból importálható árlista, több heti exportból átnézhető riport. A számítás rögzített szabályok szerint fut, a hibás sorokat a rendszer jelzi.",
    },
  ];

  return (
    <>
      <Container className="pt-6">
        <Breadcrumbs
          label={en ? "Breadcrumb" : "Oldal útvonala"}
          items={[
            { name: en ? "Home" : "Főoldal", href: "/" },
            { name: en ? "Services" : "Szolgáltatások", href: "/services" },
            { name: title, href: path },
          ]}
        />
      </Container>
      <Section
        heading="h1"
        title={title}
        className="!pt-7 sm:!pt-10"
        description={
          en
            ? "Turn recurring manual work into a repeatable, reviewable process. Start with one task and test it on sample data."
            : "Egyszerűsítsük azt, amit most újra és újra kézzel csinálsz. Egy konkrét feladattal kezdünk, és mintán ellenőrizzük, hogy gyorsabb és pontosabb lett-e."
        }
        visual={<EditorialImage src={editorial.reporting} />}
      >
        <Button href="/contact?topic=ai-automation">
          {en ? "Discuss a workflow" : "Egyeztessünk egy folyamatról"}
        </Button>
        <div className="mt-6 grid gap-4 md:grid-cols-2">
          {offers.map(({ name, price, features }) => (
            <article key={name} className="rounded-2xl border border-sky-200 bg-sky-50 p-5 dark:border-slate-700 dark:bg-slate-900">
              <h2 className="text-xl font-bold">{name}</h2>
              <p className="mt-2 font-semibold"><PriceAmount price={price} en={en} /></p>
              <ul className="mt-3 list-disc space-y-1.5 pl-5 text-sm leading-6">
                {features.map((feature) => <li key={feature}>{feature}</li>)}
              </ul>
            </article>
          ))}
        </div>
        <div className="mt-6 grid gap-4 md:grid-cols-2">
          {examples.map(({ Icon, title: name, description }) => (
            <article
              key={name}
              className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6"
            >
              <h2 className="flex items-center gap-2.5 text-xl font-bold text-slate-900">
                <span className="shrink-0 inline-flex size-10 items-center justify-center rounded-xl bg-blue-50 text-blue-700 dark:bg-blue-950 dark:text-blue-300">
                  <Icon className="size-5" aria-hidden="true" />
                </span>
                <span>{name}</span>
              </h2>
              <p className="mt-2 leading-7 text-slate-600">{description}</p>
            </article>
          ))}
        </div>
        <article className="mt-8 rounded-2xl border border-slate-200 bg-white p-5 sm:p-7">
          <h2 className="flex items-center gap-2.5 text-xl font-bold text-slate-900">
            <BookOpenCheck
              className="size-5 shrink-0 text-blue-700 dark:text-blue-300"
              aria-hidden="true"
            />
            {en
              ? "Onboarding pilot for one role"
              : "Betanítási pilot egy munkakörre"}
          </h2>
          <p className="mt-3 max-w-3xl leading-7 text-slate-600">
            {en
              ? "If new team members keep asking the same questions, start with one role. For a guesthouse, a new receptionist could ask how to handle a late arrival, get the answer from the approved checklist and see who to contact if the checklist doesn’t cover the situation."
              : "Ha az új kollégák rendszeresen ugyanazokat kérdezik, kezdjünk egy munkakörrel. Egy panzió új recepciósa például rákérdezhet a késői érkezés menetére, megkapja a jóváhagyott útmutató vonatkozó részét, és látja, kihez forduljon, ha az eset nincs leírva."}
          </p>
          <p className="mt-2 max-w-3xl leading-7 text-slate-600">
            {en
              ? "We start with a small set of approved guides and test them against real questions with the team lead. We compare how long it takes to find and verify the answers."
              : "Néhány jóváhagyott útmutatóval indulunk, majd a csapatvezetővel valós kérdéseken próbáljuk ki. Megmérjük, mennyi idő megtalálni és ellenőrizni a válaszokat."}
          </p>
          <Button href="/contact?topic=ai-automation" className="mt-4">
            {en
              ? "Discuss an onboarding pilot"
              : "A betanítási pilotról egyeztetnék"}
          </Button>
        </article>
        <div className="mt-8 rounded-2xl border border-slate-200 bg-white p-5 sm:p-7">
          <h2 className="text-xl font-bold">{en ? "How we handle your data" : "Hogyan kezeljük az adataidat?"}</h2>
          <p className="mt-2 leading-7 text-slate-600">
            {en
              ? "We start with sample or anonymised data. Before using real documents, we agree who can access them, which external services may process them, and when they are deleted. For uncertain results, we define a human review step."
              : "Mintaadatokkal vagy anonimizált adatokkal kezdünk. Éles dokumentumok használata előtt egyeztetjük a hozzáféréseket, a bevonható külső szolgáltatókat és a törlési határidőt. A bizonytalan eredményekhez emberi ellenőrzést tervezünk."}
          </p>
          <Button href="/pricing?category=ai" className="mt-4">
            {en ? "See starting prices" : "Induló árak megtekintése"}
          </Button>
        </div>
        <TimeEstimate en={en} />
        <div className="mt-9">
          <AutomationSamples en={en} heading="h2" />
        </div>
      </Section>
    </>
  );
}

export async function generateMetadata() {
  return localizedMetadata(
    pageMetadata(
      "AI, automatizálás és integrációk",
      "Excel-automatizálás, rendszerintegráció, iratfeldolgozás és forrásokra támaszkodó RAG dokumentumasszisztens vállalkozásoknak.",
      path,
    ),
    path,
  );
}
