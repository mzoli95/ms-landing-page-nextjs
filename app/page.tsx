import { supportPricing } from "@/components/lib/support-pricing";
import { editorial } from "@/components/lib/page-visuals";
import Image from "next/image";
import styles from "./landing.module.css";
import { AutomationSamples } from "./AutomationSamples";
import { LandingMotion } from "./LandingMotion";
import { HeroBackdrop } from "./HeroBackdrop";
import sagvarPreview from "../public/images/sagvarert-preview.webp";
import Link from "next/link";
import {
  Building2,
  Globe,
  Code2,
  Headset,
  CalendarClock,
  FileText,
  Monitor,
  Sheet,
  Workflow,
  ChartNoAxesCombined,
  Bell,
  Plug,
  PanelsTopLeft,
} from "lucide-react";
import { localizedMetadata } from "@/components/lib/localized-metadata";
import { getLangFromCookies } from "@/components/lib/i18n";
import { pageMetadata } from "@/components/lib/metadata";
import { flags } from "@/components/lib/site";
import { ComingSoon } from "@/components/site/ComingSoon";
import { FAQ, getFaqGroups } from "@/components/site/FAQ";
import { Steps } from "@/components/site/Steps";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";

const hungarianMetadata = pageMetadata(
  "Helyi IT-segítség, webfejlesztés és automatizálás",
  "PC-szerviz, szoftverfejlesztés és automatizálás Ságvár és Siófok térségében. Kiszállás 4 900 Ft-tól, országos távsegítség 5 000 Ft az első 30 percre.",
  "/",
);

const button =
  "primary-action inline-flex min-h-11 items-center justify-center rounded-xl bg-blue-700 px-5 py-3 font-semibold text-white transition-colors hover:bg-blue-800 dark:bg-blue-300 dark:hover:bg-blue-200";
const textLink =
  "inline-flex min-h-11 items-center font-semibold text-blue-700 underline underline-offset-4 dark:text-blue-300";
const heroCard =
  "rounded-xl border border-(--hero-border) bg-(--hero-card) p-3 transition-colors hover:border-(--hero-edge) hover:bg-(--hero-hover) sm:p-5";
const heroCardTitle =
  "flex items-start gap-1.5 text-sm font-bold sm:items-center sm:gap-2.5 sm:text-xl [&>svg]:mt-0.5 [&>svg]:size-4 sm:[&>svg]:mt-0 sm:[&>svg]:size-6";
const heroCardDetail =
  "mt-2 block text-[13px] leading-snug text-(--hero-copy) sm:text-base";

export default async function HomePage() {
  const lang = await getLangFromCookies();
  const en = lang === "en";
  if (flags.comingSoon) return <ComingSoon lang={lang} />;

  const examples = [
    {
      Icon: Sheet,

      title: en ? "Excel and reporting" : "Excel és riportok",
      text: en
        ? "Combine recurring exports into one checked report."
        : "A heti exportokból készüljön egy ellenőrzött riport, másolgatás nélkül.",
    },
    {
      Icon: FileText,

      title: en ? "Document processing" : "Iratfeldolgozás",
      text: en
        ? "Extract key fields from incoming PDFs and review them before saving."
        : "A beérkező PDF-ek adatai kerüljenek egy ellenőrizhető adatlapra.",
    },
    {
      Icon: Workflow,

      title: en
        ? "Quotes and internal tools"
        : "Ajánlatadás és belső rendszerek",
      text: en
        ? "Build quotes from your price list and see stock availability while you work."
        : "Készíts ajánlatot a saját árlistádból, és már kalkuláláskor lásd, mi van készleten.",
    },
    {
      Icon: ChartNoAxesCombined,
      title: en ? "Custom dashboards" : "Egyedi dashboardok",
      text: en
        ? "See orders, stock and cash flow indicators in a view tailored to your team."
        : "Kövesd a rendeléseket, a készletet vagy a forgalmat egy, a csapatodra szabott nézetben.",
    },
    {
      Icon: Bell,
      title: en ? "Alerts and follow-ups" : "Jelzések és emlékeztetők",
      text: en
        ? "Get notified about expiring quotes, missed tasks or low stock."
        : "Kérj jelzést lejáró ajánlatról, elakadt feladatról vagy alacsony készletről.",
    },
    {
      Icon: Plug,
      title: en ? "System integrations" : "Rendszerek összekötése",
      text: en
        ? "Transfer orders or records between the tools your team already uses."
        : "Adj át rendeléseket vagy nyilvántartási adatokat a már használt rendszereid között.",
    },
  ];

  return (
    <LandingMotion>
      <section className={styles.hero}>
        <Container className="grid gap-5 pt-9 pb-12 sm:gap-7 sm:pt-16 sm:pb-16">
          <div>
            <p className="text-sm font-bold tracking-widest text-(--hero-accent) uppercase">
              {en
                ? "Local IT support and development"
                : "Helyi IT-segítség és fejlesztés"}
            </p>
            <h1 className="mt-3 max-w-[39rem] text-[clamp(1.9rem,8vw,2.4rem)] leading-[1.08] font-bold tracking-tight text-balance sm:mt-5 sm:text-6xl">
              {en
                ? "From PC repairs to custom software."
                : "PC-szerviztől az egyedi szoftverig."}
            </h1>
            <p className="mt-4 max-w-lg text-base leading-7 text-(--hero-copy) sm:mt-6 sm:text-lg sm:leading-8">
              {en
                ? "I fix computers, build websites and connect business systems. I use AI where it helps with recurring tasks, such as document processing."
                : "Gépet javítok, weboldalt készítek és üzleti rendszereket kötök össze. AI-val ott segítek, ahol kevesebb kézi munka maradhat, például az iratfeldolgozásnál."}
            </p>
            <div className="mt-5 grid grid-cols-[minmax(0,1.15fr)_minmax(0,1fr)] items-stretch gap-2 sm:mt-8 sm:flex sm:flex-wrap sm:items-center sm:gap-3">
              <Link
                className={
                  styles.heroPrimary +
                  " inline-flex min-h-11 items-center justify-center rounded-xl px-2 text-center text-sm font-semibold transition-colors sm:px-5 sm:text-base"
                }
                href="/contact"
              >
                <span className="sm:hidden">
                  {en ? "Get help" : "Segítséget kérek"}
                </span>
                <span className="hidden sm:inline">
                  {en
                    ? "Tell me what you need"
                    : "Elmondom, miben kérek segítséget"}
                </span>
              </Link>
              <Link
                className="inline-flex min-h-11 items-center justify-center gap-1.5 rounded-xl border border-(--hero-border) bg-(--hero-card) px-2 py-2 text-center text-sm font-semibold transition-colors hover:border-(--hero-edge) hover:bg-(--hero-hover) sm:gap-2 sm:px-5 sm:py-3 sm:text-base"
                href="#projektek"
              >
                <PanelsTopLeft
                  aria-hidden="true"
                  className="size-4 text-(--hero-accent)"
                />
                <span className="sm:hidden">
                  {en ? "Projects" : "Projektek"}
                </span>
                <span className="hidden sm:inline">
                  {en ? "Explore selected projects" : "Kiemelt projektek"}
                </span>
              </Link>
            </div>
          </div>
          <HeroBackdrop />
          <div className="min-[1120px]:mt-8">
            <nav
              aria-label={
                en ? "Choose your starting point" : "Válassz kiindulópontot"
              }
              className="grid grid-cols-2 gap-2 sm:gap-3 xl:grid-cols-4"
            >
              <Link href="#otthon" className={heroCard}>
                <span className={heroCardTitle}>
                  <Monitor
                    aria-hidden="true"
                    className="shrink-0 text-(--hero-accent)"
                  />
                  <span>{en ? "For myself" : "Magánszemély vagyok"}</span>
                </span>
                <span className={heroCardDetail}>
                  {en
                    ? "PC repair, setup or a personal project"
                    : "Gépjavítás, beállítás vagy saját ötlet"}
                </span>
              </Link>
              <Link href="#vallalkozas" className={heroCard}>
                <span className={heroCardTitle}>
                  <Building2
                    aria-hidden="true"
                    className="shrink-0 text-(--hero-accent)"
                  />
                  <span>{en ? "For my business" : "Vállalkozásom van"}</span>
                </span>
                <span className={heroCardDetail}>
                  {en ? "Business IT and websites" : "Céges IT és weboldal"}
                </span>
              </Link>
              <Link href="#automatizalas" className={heroCard}>
                <span className={heroCardTitle}>
                  <Workflow
                    aria-hidden="true"
                    className="shrink-0 text-(--hero-accent)"
                  />
                  <span>
                    {en ? "AI and integrations" : "AI és integrációk"}
                  </span>
                </span>
                <span className={heroCardDetail}>
                  {en
                    ? "Connect systems, process documents and automate reports"
                    : "Rendszerösszekötés, iratfeldolgozás és riportok"}
                </span>
              </Link>
              <Link href="#havi-orakeret" className={heroCard}>
                <span className={heroCardTitle}>
                  <CalendarClock
                    aria-hidden="true"
                    className="shrink-0 text-(--hero-accent)"
                  />
                  <span>{en ? "Ongoing support" : "Havi támogatás"}</span>
                </span>
                <span className={heroCardDetail}>
                  {en
                    ? "Hours for IT and small improvements"
                    : "Órakeret IT-ra és fejlesztésre"}
                </span>
              </Link>
            </nav>
          </div>
          <div className="max-w-2xl border-t border-(--hero-border) pt-3 text-[13px] leading-5 text-(--hero-copy) sm:border-0 sm:pt-0 sm:text-sm sm:leading-6">
            <p>{supportPricing[lang].summary}</p>
            <Link
              href="/pricing?category=hardware"
              className="inline-flex min-h-8 items-center font-semibold text-(--hero-accent) underline underline-offset-4"
            >
              {en ? "Travel and support fees" : "Kiszállási és szervizdíjak"}
            </Link>
          </div>
        </Container>
      </section>

      <Section
        className={styles.servicesBand}
        title={en ? "What can I help you with?" : "Miben segíthetek?"}
        description={
          en
            ? "Start with what is getting in your way. Here is what we could change in a typical situation."
            : "Induljunk abból, ami most elakad. Mutatok két tipikus helyzetet és azt, mit lehet rajtuk javítani."
        }
      >
        <div className="grid gap-5 md:grid-cols-2">
          {[
            {
              id: "otthon",
              scenario: en
                ? [
                    "The laptop takes minutes to start and freezes during everyday use.",
                    "I check the drive, memory and startup programs. If the drive is the bottleneck, we can discuss an SSD upgrade and data transfer.",
                  ]
                : [
                    "A laptop percekig indul, és a mindennapi használat közben megakad.",
                    "Megnézem a háttértárat, a memóriát és az induló programokat. Ha a háttértár fogja vissza a gépet, egyeztetünk SSD-bővítésről és adatköltöztetésről.",
                  ],
              samples: en
                ? [
                    "SSD and memory upgrades",
                    "Overheating diagnostics",
                    "New PC builds",
                  ]
                : [
                    "SSD- és memóriabővítés",
                    "Melegedés kivizsgálása",
                    "Új PC összeállítása",
                  ],
              image: "/images/landing-pc-service.webp",
              Icon: Monitor,
              title: en ? "PC and laptop support" : "PC- és laptopsegítség",
              desc: en
                ? "Diagnostics, upgrades, PC builds and remote help for home or work."
                : "Ha lassú, melegszik vagy el sem indul a gép, nézzük meg, mi okozza. Diagnosztika, bővítés, gépépítés és távsegítség otthoni és munkahelyi gépekhez.",
              href: "/services/pc-hardver",
              cta: en ? "See PC services" : "PC-szerviz részletei",
            },
            {
              id: "vallalkozas",
              scenario: en
                ? [
                    "A new colleague starts, but email, shared files and the printer are not ready.",
                    "I set up the workstation, test access with the colleague and leave a checklist for the next new starter.",
                  ]
                : [
                    "Új kolléga érkezik, de az e-mail, a közös mappák és a nyomtató még nem működik nála.",
                    "Beállítom a munkaállomást, a kollégával együtt ellenőrzöm a hozzáféréseket, és készítek egy listát a következő belépéshez.",
                  ],
              samples: en
                ? [
                    "New workstation setup",
                    "Remote troubleshooting",
                    "Website maintenance",
                  ]
                : [
                    "Új munkaállomás beállítása",
                    "Távoli hibakeresés",
                    "Weboldal-karbantartás",
                  ],
              image: "/images/landing-business-it.webp",
              Icon: Headset,
              title: en ? "Business IT support" : "Céges IT-támogatás",
              desc: en
                ? "Help with day-to-day computer issues, device setup and agreed ongoing support."
                : "Eszközbeállítás, napi számítógépes gondok és weboldal-karbantartás. Visszatérő feladatokhoz előre egyeztetett havi órakeretet is kérhetsz.",
              href: "#havi-orakeret",
              cta: en ? "See monthly support" : "Megnézem a havi órakeretet",
            },
            {
              id: "weboldalak",
              scenario: null,
              image: editorial.development,
              samples: en
                ? ["Service website", "Booking page", "Online shop"]
                : ["Szolgáltatói weboldal", "Időpontfoglaló oldal", "Webshop"],

              Icon: Globe,
              title: en ? "Websites and shops" : "Weboldalak és webshopok",
              desc: en
                ? "Show customers what you offer and make it easy to contact you or buy."
                : "Mutasd meg, mit kínálsz, és tedd egyszerűvé a kapcsolatfelvételt vagy a rendelést. Bemutatkozó oldaltól az egyedi webshopig.",
              href: "/contact?topic=web",
              cta: en ? "Discuss a website" : "Weboldalról egyeztetnék",
            },
            {
              id: "fejlesztes",
              scenario: null,
              image: editorial.reporting,
              samples: en
                ? ["Quote calculator", "Stock tracking", "Approval workflow"]
                : [
                    "Ajánlatkalkulátor",
                    "Készletnyilvántartás",
                    "Jóváhagyási folyamat",
                  ],

              Icon: Code2,
              title: en ? "Custom software" : "Egyedi szoftverfejlesztés",
              desc: en
                ? "Bring scattered records, bookings or approvals into one tool that fits your workflow."
                : "Táblázatokban és e-mailekben szétszórt adatokból használható nyilvántartás, foglalási rendszer vagy belső alkalmazás. Saját ötlettel is kereshetsz.",
              href: "/contact?topic=development",
              cta: en ? "Discuss my idea" : "Elmondom az ötletem",
            },
          ].map(
            ({
              id,
              Icon,
              title,
              desc,
              href,
              cta,
              image,
              samples,
              scenario,
            }) => (
              <article
                data-landing-reveal
                id={id}
                key={id}
                className="group scroll-mt-24 flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white target:border-blue-500"
              >
                {image && (
                  <div className="overflow-hidden border-b border-slate-200 bg-slate-100">
                    <Image
                      src={image}
                      alt=""
                      width={960}
                      height={540}
                      sizes="(min-width: 1152px) 550px, (min-width: 768px) 50vw, 100vw"
                      className="aspect-[2/1] w-full object-cover motion-safe:transition-transform motion-safe:duration-500 motion-safe:group-hover:scale-105"
                    />
                  </div>
                )}
                <div className="flex flex-1 flex-col p-6 sm:p-7">
                  <h3 className="flex items-center gap-2.5 text-xl font-bold">
                    <Icon
                      aria-hidden="true"
                      className="shrink-0 size-6 text-blue-600 dark:text-blue-300"
                    />
                    <span>{title}</span>
                  </h3>
                  <p className="mb-3 mt-3 flex-1 leading-7 text-slate-600">
                    {desc}
                  </p>
                  {scenario && (
                    <dl className="my-3 grid gap-2 rounded-xl border border-slate-200 bg-slate-50 p-4 text-sm leading-6">
                      <div>
                        <dt className="font-bold text-slate-900">
                          {en ? "What is getting stuck?" : "Mi akad el?"}
                        </dt>
                        <dd className="text-slate-600">{scenario[0]}</dd>
                      </div>
                      <div>
                        <dt className="font-bold text-slate-900">
                          {en
                            ? "What I would do"
                            : "Mit nézek meg vagy állítok be?"}
                        </dt>
                        <dd className="text-slate-600">{scenario[1]}</dd>
                      </div>
                    </dl>
                  )}
                  <ul className="my-3 flex flex-wrap gap-2 text-sm text-slate-700">
                    {samples.map((sample) => (
                      <li
                        key={sample}
                        className="rounded-md bg-slate-50 px-2.5 py-1.5"
                      >
                        {sample}
                      </li>
                    ))}
                  </ul>
                  <Link className={textLink} href={href}>
                    {cta}
                  </Link>
                </div>
              </article>
            ),
          )}
        </div>
        <Link className={textLink + " mt-4"} href="/services">
          {en ? "Browse every service" : "Összes szolgáltatás"}
        </Link>
      </Section>

      <div id="automatizalas" className="scroll-mt-24">
        <Section
          className={styles.automationBand}
          eyebrow={en ? "AI and automation" : "AI és automatizálás"}
          title={
            en
              ? "Less manual work with your spreadsheets and documents"
              : "Kevesebb kézi munka az adataiddal"
          }
        >
          <AutomationSamples en={en} />
          <div className="grid gap-4 md:grid-cols-3">
            {examples.map(({ Icon, title, text }) => (
              <article
                key={title}
                className="overflow-hidden rounded-2xl border border-slate-200 bg-white"
              >
                <div className="p-6">
                  <h3 className="flex items-center gap-2.5 text-xl font-bold">
                    <Icon
                      aria-hidden="true"
                      className="shrink-0 size-6 text-blue-600 dark:text-blue-300"
                    />
                    <span>{title}</span>
                  </h3>
                  <p className="mt-3 leading-7 text-slate-600">{text}</p>
                </div>
              </article>
            ))}
          </div>
          <p className="mt-6 max-w-3xl leading-7 text-slate-600">
            {en
              ? "We test one recurring task and compare the time and accuracy with your current workflow. Totals follow explicit rules. AI can suggest categories for incoming documents or draft a summary for you to review."
              : "Egy visszatérő feladattal kezdünk, és összevetjük az elkészítési időt és a pontosságot a mostani menettel. Az összegek szabályok alapján készülnek. AI például a beérkező iratok besorolására vagy egy átnézhető összefoglaló elkészítésére adhat javaslatot."}
          </p>
          <Link className={textLink} href="/pricing">
            {en ? "See starting prices" : "Induló díjak megtekintése"}
          </Link>
          <div className="mt-6 flex flex-wrap items-center gap-5">
            <Link className={textLink} href="/services/ai-automatizalas">
              {en
                ? "AI and integration services"
                : "AI, RAG és integrációs szolgáltatások"}
            </Link>
            <Link className={button} href="/contact?topic=excel">
              {en
                ? "Show me what I could automate"
                : "Megnézném, mit automatizálhatok"}
            </Link>
          </div>
        </Section>
      </div>

      <div id="projektek" className="scroll-mt-24">
        <Section
          className={styles.projectsBand}
          title={en ? "Selected projects" : "Kiemelt projektek"}
        >
          <div className="grid gap-5 md:grid-cols-2">
            <article
              data-landing-reveal
              className="flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white"
            >
              <Image
                src={sagvarPreview}
                placeholder="blur"
                unoptimized
                loading="lazy"
                alt={
                  en
                    ? "Ságvárért community homepage"
                    : "A Ságvárért közösségi oldal kezdőlapja"
                }
                width={1120}
                height={630}
                sizes="(min-width: 768px) 50vw, 100vw"
                className="aspect-video w-full border-b border-slate-200 bg-slate-100 object-contain"
              />
              <div className="flex flex-1 flex-col p-6">
                <p className="text-sm font-semibold text-slate-500">
                  {en ? "Local web project" : "Helyi webprojekt"}
                </p>
                <h3 className="mt-1 text-2xl font-bold">Ságvárért</h3>
                <p className="mt-3 leading-7 text-slate-600">
                  {en
                    ? "A community portal for local ideas, issue reports, news and events, with spaces for schools and local businesses."
                    : "Közösségi portál helyi ötleteknek, hibabejelentéseknek, híreknek és programoknak, külön felülettel az iskolai közösségeknek és a helyi vállalkozóknak."}
                </p>
                <a
                  className={textLink + " mt-3 w-fit"}
                  href="https://sagvarert.hu/"
                >
                  {en ? "Visit sagvarert.hu" : "A sagvarert.hu megnyitása"}
                </a>
              </div>
            </article>
            <article
              data-landing-reveal
              className="overflow-hidden rounded-2xl border border-slate-200 bg-white"
            >
              <Image
                src="/portfolio/toyzumi/02-products.png"
                width={1200}
                height={750}
                sizes="(min-width: 768px) 50vw, 100vw"
                alt={en ? "ToyZumi product listing" : "ToyZumi terméklista"}
                className="aspect-video w-full object-cover object-top"
              />
              <div className="p-6">
                <p className="text-sm font-semibold text-slate-500">Staging</p>
                <h3 className="mt-1 text-2xl font-bold">ToyZumi</h3>
                <p className="mt-3 leading-7 text-slate-600">
                  {en
                    ? "Custom webshop with a storefront and workflows for stock and orders."
                    : "Egyedi webshop vásárlói felülettel, készletkezeléssel és rendelési folyamatokkal."}
                </p>
                <div className="mt-3 flex flex-wrap gap-x-5">
                  <a className={textLink} href="https://staging.toyzumi.hu/">
                    {en ? "Open staging" : "Staging megnyitása"}
                  </a>
                  <Link className={textLink} href="/portfolio/toyzumi">
                    {en ? "Case study" : "Esettanulmány"}
                  </Link>
                </div>
              </div>
            </article>
          </div>
          <div className="mt-6 flex flex-wrap gap-x-6">
            <Link className={textLink} href="/portfolio">
              {en ? "All projects" : "Összes projekt"}
            </Link>
          </div>
        </Section>
      </div>

      <Section
        tone="band"
        title={
          en
            ? "Help you can plan for each month"
            : "Havi órakeret IT-ra és fejlesztésre"
        }
      >
        <div data-landing-reveal className="grid gap-5 md:grid-cols-2">
          <article
            id="havi-orakeret"
            className="scroll-mt-24 rounded-2xl bg-[#0f172a] p-6 text-white sm:p-8"
          >
            <h3 className="flex items-center gap-2.5 text-xl font-bold">
              <CalendarClock
                aria-hidden="true"
                className="shrink-0 size-6 text-teal-300"
              />
              <span>{en ? "Ongoing support" : "Rendszeres támogatás"}</span>
            </h3>
            <p className="mt-3 leading-7 text-[#cbd5e1]">
              {en
                ? "Use agreed monthly hours for IT help, website updates or small development tasks. We agree on the schedule, fee and treatment of unused hours upfront."
                : "Az előre egyeztetett órákat IT-segítségre, weboldalfrissítésre vagy kisebb fejlesztésre használhatod. Indulás előtt rögzítjük a díjat, az óraszámot és a fel nem használt órák kezelését."}
            </p>
            <Link
              className={button + " mt-5"}
              href="/contact?topic=monthly-support"
            >
              {en ? "Ask about monthly hours" : "Érdekel a havi órakeret"}
            </Link>
          </article>
          <div className="relative min-h-56 overflow-hidden rounded-2xl bg-slate-100 md:min-h-80">
            <Image
              src="/images/landing-monthly-support.webp"
              alt=""
              fill
              sizes="(min-width: 1152px) 550px, (min-width: 768px) 50vw, 100vw"
              className="object-cover"
            />
          </div>
        </div>
      </Section>

      <Section title={en ? "How we work together" : "Így indul a közös munka"}>
        <Steps lang={lang} />
        <p className="mt-6 max-w-2xl leading-7 text-slate-600">
          {en
            ? "You work directly with me, the developer behind Molnár Systems. I visit locations within 60 km of Siófok and work remotely across Hungary."
            : "Közvetlenül velem, a Molnár Systems fejlesztőjével egyeztetsz. Siófok 60 km-es körzetében személyesen, országszerte online segítek."}
        </p>
        <Link className={textLink} href="/about">
          {en ? "About me" : "Ismerj meg"}
        </Link>
      </Section>
      <Section
        tone="slate"
        title={en ? "Frequently asked questions" : "Gyakori kérdések"}
      >
        <FAQ
          items={getFaqGroups(lang)
            .filter(({ id }) => id !== "fejlesztes")
            .map(({ items }) => items[0])}
        />
        <Link className={textLink + " mt-4"} href="/gyik">
          {en ? "See all frequently asked questions" : "Összes gyakori kérdés"}
        </Link>
      </Section>
      <Section
        className={styles.contactBand}
        title={
          en
            ? "Let’s talk about what you need"
            : "Beszéljünk arról, hogyan segíthetek!"
        }
        description={
          en
            ? "Tell me what isn't working or what you'd like to build. A few sentences are enough to get started."
            : "Írd meg, mi akadt el vagy mit szeretnél megvalósítani. Az első egyeztetéshez pár mondat is elég."
        }
      >
        <Link className={button} href="/contact">
          {en ? "Get in touch" : "Írok Molnár Systemsnek"}
        </Link>
      </Section>
    </LandingMotion>
  );
}

export async function generateMetadata() {
  const metadata = await localizedMetadata(hungarianMetadata, "/");
  const en = (await getLangFromCookies()) === "en";
  const title = en
    ? "Molnár Systems – Software Development & IT Support | Ságvár, Siófok"
    : "Molnár Systems – Szoftverfejlesztés és IT-szerviz | Ságvár, Siófok";
  return {
    ...metadata,
    title: { absolute: title },
    openGraph: { ...metadata.openGraph, title },
    twitter: { ...metadata.twitter, title },
  };
}
