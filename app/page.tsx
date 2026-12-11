import { supportPricing } from "@/components/lib/support-pricing";
import { PriceAmount } from "@/components/site/PriceAmount";
import { netPriceNote } from "@/components/lib/price-vat";
import { getDictionary } from "@/components/lib/dictionary";
import { editorial } from "@/components/lib/page-visuals";
import Image from "@/components/ui/LoadingImage";
import styles from "./landing.module.css";
import { AutomationSamples } from "./AutomationSamples";
import { LandingMotion } from "./LandingMotion";
import { MonthlySupportPlans } from "./MonthlySupportPlans";
import { HeroBackdrop } from "./HeroBackdrop";
import sagvarPreview from "../public/images/sagvarert-preview.webp";
import toyzumiPreview from "../public/portfolio/toyzumi/02-products.png";
import Link from "next/link";
import {
  Building2,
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
  MapPin,
  ArrowUpRight,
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
  "PC-szerviz, szoftverfejlesztés és automatizálás Ságváron, Siófokon és környékükön. Helyi kiszállás és országos távsegítség.",
  "/",
);

const landingWidth = "xl:max-w-7xl 2xl:max-w-[84rem]";
const halfWidthImage =
  "(min-width: 1536px) 638px, (min-width: 1280px) 606px, (min-width: 1152px) 542px, (min-width: 768px) 50vw, 100vw";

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
  const { visit, remote } = supportPricing[lang];
  const automationOffers = getDictionary(lang).pricingGrid.plans.slice(0, 2);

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
        <Container className={landingWidth + " grid gap-5 pt-9 pb-12 sm:gap-7 sm:pt-16 sm:pb-16"}>
          <div>
            <p className="text-sm font-bold tracking-widest text-(--hero-accent) uppercase">
              {en
                ? "Local IT support and development"
                : "Helyi IT-segítség és fejlesztés"}
            </p>
            <h1 className="mt-3 max-w-[42rem] text-[clamp(1.75rem,5.5vw,3.25rem)] leading-[1.12] font-bold tracking-tight sm:mt-5">
              <span className="block text-balance">
                {en ? "Less admin." : "Kevesebb adminisztráció."}
              </span>
              <span className="block text-balance">
                {en ? "More time for your business." : "Több idő a vállalkozásodra."}
              </span>
            </h1>
            <p className="mt-4 max-w-lg text-base leading-7 text-(--hero-copy) sm:mt-6 sm:text-lg sm:leading-8">
              {en
                ? "I help small businesses reduce admin with AI, automation and custom software. IT support is available around Siófok and remotely across Hungary."
                : "AI-val, automatizálással és egyedi szoftverrel csökkentem a kisvállalkozások adminisztrációját. IT-támogatást Siófok környékén személyesen, országszerte online nyújtok."}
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
          <div className="contents min-[1120px]:grid min-[1120px]:grid-cols-2 min-[1120px]:gap-5">
            <Link
              href="/pricing?category=hardware"
              className="group order-last grid w-full max-w-[36rem] min-[1120px]:order-none gap-3 rounded-xl border border-(--hero-border) bg-(--hero-card) p-4 hover:border-(--hero-edge) hover:bg-(--hero-hover) min-[420px]:grid-cols-2"
            >
              {[
                { Icon: MapPin, info: visit },
                { Icon: Headset, info: remote },
              ].map(({ Icon, info: [label, price, detail] }) => (
                <span key={label} className="flex items-start gap-2.5">
                  <Icon
                    className="mt-0.5 size-4 shrink-0 text-(--hero-accent)"
                    aria-hidden="true"
                  />
                  <span>
                    <span className="block text-sm font-bold">{label}</span>
                    <span className="block text-sm font-semibold"><PriceAmount price={price} en={en} basis="net-and-gross" starred /></span>
                    <span className="mt-0.5 block text-sm leading-6 text-(--hero-copy)">
                      {detail}
                    </span>
                  </span>
                </span>
              ))}
              <span className="flex items-center gap-1.5 text-sm font-semibold text-(--hero-accent) group-hover:underline min-[420px]:col-span-2">
                <ArrowUpRight className="size-3.5 shrink-0" aria-hidden="true" />
                {en ? "Travel and support fees" : "Kiszállási és szervizdíjak"}
              </span>
              <span className="text-right text-xs leading-5 text-(--hero-copy) min-[420px]:col-span-2">{netPriceNote(en)}</span>
            </Link>
            <aside
              aria-labelledby="automation-insights"
              className="order-last grid min-w-0 grid-cols-[auto_1fr] items-center gap-4 rounded-xl bg-[#173447] px-4 py-4 text-white sm:gap-5 sm:px-5 min-[1120px]:order-none dark:border dark:border-sky-800 dark:bg-[#102a3b]"
            >
              <div className="border-r border-sky-200/30 pr-4 sm:pr-5">
                <h2 id="automation-insights" className="text-sm font-semibold text-sky-200">
                  {en ? "Did you know?" : "Tudtad?"}
                </h2>
                <p className="mt-1 whitespace-nowrap text-xl font-bold tracking-tight sm:text-2xl">
                  {en ? "Onboarding with AI" : "Betanítás AI-val"}
                </p>
              </div>
              <div>
                <p className="text-sm leading-5 text-sky-50">
                  {en
                    ? "New colleagues can ask an AI assistant about company procedures and get answers from approved internal guides. Experienced teammates spend less time answering the same routine questions."
                    : "Az új kolléga egy belső AI-asszisztenstől kérdezhet a céges folyamatokról. Az asszisztens a jóváhagyott útmutatókból válaszol, így kevesebb ismétlődő kérdés szakítja meg a tapasztalt kollégák munkáját."}
                </p>
              </div>
            </aside>
          </div>
          <div className="min-w-0">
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
                    ? "A PC that freezes, overheats or won’t start"
                    : "Lefagy, melegszik vagy nem indul a gép"}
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
                  {en ? "Disorganised access or a website that needs work" : "Kusza céges hozzáférések vagy elavult weboldal"}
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
                    ? "Copying data between documents and systems"
                    : "Kézi adatmásolás iratok és rendszerek között"}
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
                    ? "Recurring IT issues and updates piling up"
                    : "Visszatérő IT-hibák és elmaradó frissítések"}
                </span>
              </Link>
            </nav>
          </div>
        </Container>
      </section>


      <Section
        containerClassName={landingWidth}
        tone="band"
        title={en ? "Long-term IT partnership" : "Hosszú távú IT-együttműködés"}
        description={
          en
            ? "Monthly hours for recurring IT tasks on agreed systems. New customers get the introductory price for the first three months, subject to availability. The standard fee applies from month four."
            : "Havi órakeret visszatérő informatikai feladatokra, előre egyeztetett rendszerekhez. Új ügyfeleknek az első három hónapban induló ár jár a szabad kapacitás erejéig. A negyedik hónaptól a normál havidíj érvényes."
        }
      >
        <MonthlySupportPlans en={en} contactClassName={button} />
        <Link className={button + " mt-5"} href="/contact?topic=monthly-support">
          {en ? "Check availability" : "Érdeklődöm a szabad kapacitásról"}
        </Link>
        <article className="mt-5 flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-sky-200 bg-white p-5 dark:border-slate-700 dark:bg-slate-900">
          <div>
            <h3 className="text-xl font-bold text-slate-950 dark:text-white">{en ? "Need more than 16 hours a month?" : "Havi 16 óránál több segítségre van szükséged?"}</h3>
            <p className="mt-1 text-slate-700 dark:text-slate-300">{en ? "For a larger recurring workload, we agree on the tasks, the hours reserved each month and a fixed monthly fee." : "Nagyobb, rendszeres feladatmennyiséghez egyeztetjük a teendőket, a havonta lefoglalt órákat és a fix havidíjat."}</p>
          </div>
          <Link className={button} href="/contact?topic=monthly-support">{en ? "Discuss a custom agreement" : "Egyedi ajánlatot kérek"}</Link>
        </article>
      </Section>

      <section className="border-b border-slate-200 bg-blue-50/80 dark:border-slate-800 dark:bg-slate-950">
        <Container className={landingWidth + " py-6 sm:py-8"}>
          <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
            <div>
              <p className="text-sm font-bold uppercase tracking-[0.14em] text-blue-700 dark:text-blue-300">{en ? "Featured service" : "Kiemelt szolgáltatás"}</p>
              <h2 className="mt-1 text-xl font-bold text-slate-950 sm:text-2xl dark:text-white">{en ? "AI that removes repetitive admin work" : "AI, ami leveszi a válladról az ismétlődő adminisztrációt"}</h2>
              <p className="mt-1 max-w-2xl text-sm leading-6 text-slate-600 dark:text-slate-300">{en ? "Document processing, email triage, internal assistants and connected workflows — with human review where it matters." : "Iratfeldolgozás, e-mail-rendezés, belső asszisztensek és összekapcsolt folyamatok – emberi ellenőrzéssel ott, ahol számít."}</p>
            </div>
            <div className="flex shrink-0 flex-wrap items-center gap-x-6 gap-y-3">
              <Link href="#automatizalas" className="inline-flex min-h-11 shrink-0 items-center justify-center rounded-xl bg-blue-700 px-5 py-3 text-sm font-bold text-white transition hover:bg-blue-800">{en ? "Explore AI solutions" : "AI-megoldások megtekintése"}</Link>
              <Link href="#ai-demok" className={textLink + " shrink-0"}>{en ? "Try the demos" : "Demók kipróbálása"}</Link>
            </div>
          </div>
        </Container>
      </section>

      <Section
        containerClassName={landingWidth}
        className={styles.servicesBand}
        title={en ? "What can I help you with?" : "Miben segíthetek?"}
        description={
          en
            ? "Start with what is getting in your way. Here is what we could change in a typical situation."
            : "Induljunk abból, ami most elakad. Nézd meg, milyen feladatokban tudok segíteni."
        }
      >
        <div className="grid gap-5 md:grid-cols-2">
          {[
            {
              id: "otthon",
              scenario: en
                ? [
                    "A work laptop restarts during video calls under load. It then sometimes fails to see the drive, which holds files without a backup.",
                    "I prioritise protecting the files, then check storage health, temperatures, memory and power. I test the likely cause before recommending a repair.",
                  ]
                : [
                    "A munkára használt laptop videóhívás közben újraindul, utána néha a háttértárat sem látja. Fontos fájlok csak ezen a gépen vannak.",
                    "Először a fájlok biztonságát nézem meg, utána ellenőrzöm a háttértárat, a hőfokokat, a memóriát és a tápellátást. A javításról a tesztek alapján egyeztetünk.",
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
                    "The office uses shared accounts, and when someone leaves, it is hard to tell which mailboxes, files and systems they can still access.",
                    "I map accounts and permissions, agree who owns each resource, then introduce individual access and a checklist for joiners and leavers.",
                  ]
                : [
                    "Az irodában közös fiókokat használnak. Ha valaki kilép, nehéz megállapítani, melyik postafiókhoz, mappához és rendszerhez fér még hozzá.",
                    "Feltérképezem a fiókokat és jogosultságokat, egyeztetem az egyes rendszerek felelőseit, majd egyéni hozzáféréseket és belépési-kilépési ellenőrzőlistát alakítok ki.",
                  ],
              samples: en
                ? [
                    "New workstation setup",
                    "Remote troubleshooting",
                    "One-off website fixes",
                  ]
                : [
                    "Új munkaállomás beállítása",
                    "Távoli hibakeresés",
                    "Egyszeri webes hibajavítás",
                  ],
              image: "/images/landing-business-it.webp",
              Icon: Headset,
              title: en ? "One-off business IT and web projects" : "Egyszeri céges IT- és webes feladatok",
              desc: en
                ? "Fix one specific issue, or agree on the scope of a new website or internal tool before work starts."
                : "Rendbe teszünk egy konkrét elakadást, vagy előre egyeztetjük az új weboldal vagy belső eszköz feladatait.",
              href: "/services/fejlesztes",
              cta: en ? "Explore one-off projects" : "Megnézem az egyszeri lehetőségeket",
            },
            {
              id: "ai-automatizalas",
              scenario: en
                ? [
                    "Invoices and delivery notes arrive as PDFs and scans from different suppliers. Staff retype the data and sometimes miss duplicates or quantity mismatches.",
                    "I extract the required fields, check for duplicates and compare quantities with order records. Uncertain or mismatched items go to a reviewer before export.",
                  ]
                : [
                    "A számlák és szállítólevelek PDF-ként vagy szkennelve érkeznek. Az adatokat kézzel másolják, közben néha duplikátum vagy mennyiségi eltérés marad észrevétlen.",
                    "Kinyerem a szükséges mezőket, ellenőrzöm a duplikátumokat, és összevetem a mennyiségeket a rendelésekkel. A bizonytalan vagy eltérő tételek export előtt ellenőrzésre kerülnek.",
                  ],
              image: "/images/landing-workstation.webp",
              samples: en
                ? ["AI document processing", "Email triage", "Workflow automation"]
                : ["AI iratfeldolgozás", "E-mail-rendezés", "Folyamatautomatizálás"],
              Icon: Workflow,
              title: en ? "AI and business automation" : "AI és üzleti automatizálás",
              desc: en
                ? "Turn repetitive documents, emails and spreadsheet work into a clear, reviewable workflow with AI where it actually helps."
                : "A visszatérő dokumentum-, e-mail- és Excel-munkát átlátható, ellenőrizhető folyamattá alakítjuk – AI-val ott, ahol tényleg segít.",
              href: "/services/ai-automatizalas",
              cta: en ? "Explore AI solutions" : "AI-megoldások megtekintése",
            },
            {
              id: "havi-tamogatas",
              scenario: en
                ? [
                    "Website updates and office IT requests keep getting postponed.",
                    "We agree on the systems, rank the tasks and keep track of the monthly hours used.",
                  ]
                : [
                    "A weboldalfrissítések és az irodai informatikai teendők folyton elmaradnak.",
                    "Egyeztetjük a rendszereket, sorrendbe rakjuk a teendőket, és követjük a felhasznált órákat.",
                  ],
              image: editorial.planning,
              samples: en
                ? ["4, 8 or 16 hours per month", "Scheduled remote support", "Agreed systems"]
                : ["Havi 4, 8 vagy 16 óra", "Tervezett távsegítség", "Egyeztetett rendszerek"],
              Icon: CalendarClock,
              title: en ? "Monthly IT support" : "Havi IT-támogatás",
              desc: en
                ? "Make time for recurring IT tasks with a clear monthly allowance."
                : "Legyen kiszámítható kereted a visszatérő informatikai feladatokra.",
              href: "#havi-orakeret",
              cta: en ? "Compare the plans" : "Megnézem a csomagokat",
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
                      sizes="(min-width: 1440px) 640px, (min-width: 768px) 50vw, 100vw"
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
                  <p className="mb-3 mt-3 leading-7 text-slate-600">
                    {desc}
                  </p>
                  <dl className="my-3 grid flex-1 content-start gap-2 rounded-xl border border-slate-200 bg-slate-50 p-4 text-sm leading-6">
                    <div>
                      <dt className="font-bold text-slate-900">
                        {en ? "Example problem" : "Példahelyzet"}
                      </dt>
                      <dd className="text-slate-600">{scenario[0]}</dd>
                    </div>
                    <div>
                      <dt className="font-bold text-slate-900">
                        {en
                          ? "What I would do"
                          : "Így oldanám meg"}
                      </dt>
                      <dd className="text-slate-600">{scenario[1]}</dd>
                    </div>
                  </dl>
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

      <Section
        containerClassName={landingWidth}
        tone="slate"
        eyebrow={en ? "Start with the problem" : "Induljunk abból, ami most elakad"}
        title={en ? "Where could your business save time?" : "Melyik visszatérő feladat viszi el az idődet?"}
        description={en ? "Practical improvements first: we find the manual steps, then choose the simplest reliable solution." : "Először a folyamatot nézzük meg, nem a technológiát erőltetjük. Megkeressük a kézi lépéseket, majd a legegyszerűbb megbízható megoldást választjuk."}
      >
        <div data-landing-stagger className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {(en ? [
            ["I build the monthly report from eight Excel files", "Combine files and refresh the report automatically", "/services/excel-automatizalas"],
            ["The site visit is done, but the quote takes all evening", "Calculate materials and labour on site", "/usecases/helyszini-arkalkulacio"],
            ["Documents arrive in many formats", "AI document processing", "#ai-demok"],
            ["Our IT only works when I fix it", "Ongoing business IT support", "/services/ceges-it"],
          ] : [
            ["Havonta nyolc Excel-fájlból rakom össze a riportot", "Fájlok összefűzése és automatikus riportfrissítés", "/services/excel-automatizalas"],
            ["A helyszíni felmérés kész, az ajánlaton még este is dolgozom", "Anyagköltség és munkadíj kiszámítása a helyszínen", "/usecases/helyszini-arkalkulacio"],
            ["Többféle PDF-et dolgozunk fel", "AI-alapú iratfeldolgozás", "#ai-demok"],
            ["Mindig nekem kell megoldani az IT-t", "Folyamatos céges IT-támogatás", "/services/ceges-it"],
          ]).map(([problem, solution, href]) => (
            <Link key={problem} data-landing-reveal href={href} className="group rounded-2xl border border-slate-200 bg-white p-5 transition hover:-translate-y-0.5 hover:border-blue-400 hover:shadow-lg">
              <p className="font-bold text-slate-900">{problem}</p>
              <p className="mt-3 text-sm leading-6 text-blue-700 group-hover:underline">{solution}</p>
            </Link>
          ))}
        </div>
      </Section>

      <div id="automatizalas" className="scroll-mt-24">
        <Section
          containerClassName={landingWidth}
          className={styles.automationBand}
          eyebrow={en ? "AI and automation" : "AI és automatizálás"}
          title={
            en
              ? "Less manual work with your spreadsheets and documents"
              : "Kevesebb kézi munka az adataiddal"
          }
        >
          <div className="mb-8 grid gap-4 md:grid-cols-2">
            {automationOffers.map(({ name: title, hint: text, price }) => (
              <article key={title} className="flex flex-col rounded-2xl border border-blue-200 bg-white p-5 shadow-sm dark:border-slate-700 dark:bg-slate-900">
                <h3 className="text-lg font-bold text-slate-900 dark:text-white">{title}</h3>
                <p className="mt-2 flex-1 text-sm leading-6 text-slate-600 dark:text-slate-300">{text}</p>
                <div className="mt-4 flex items-center justify-between gap-3 border-t border-slate-200 pt-4 dark:border-slate-700">
                  <span className="text-sm font-bold text-blue-700 dark:text-blue-300"><PriceAmount price={price} en={en} basis="net" starred /></span>
                  <Link href="/contact?topic=ai-automation" className="text-sm font-semibold text-slate-900 underline underline-offset-4 dark:text-white">{en ? "Discuss" : "Egyeztetek"}</Link>
                </div>
                <p className="mt-2 text-right text-xs leading-5 text-slate-600 dark:text-slate-300">{netPriceNote(en)}</p>
              </article>
            ))}
          </div>
          <div id="ai-demok" className="scroll-mt-24">
            <AutomationSamples en={en} />
          </div>
          <p className="my-4 text-sm leading-6 text-slate-600">
            {en ? "Inaccurate stock records can delay orders." : "A pontatlan készletadat késleltetheti a rendeléseket."}{" "}
            <a className="font-semibold underline underline-offset-4" href="https://www.nist.gov/mep/successstories/2024/top-labels-inc-inventory-management-system">
              {en ? "NIST case study" : "NIST-esettanulmány"}
            </a>
          </p>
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
          containerClassName={landingWidth}
          className={styles.projectsBand}
          title={en ? "Selected projects" : "Kiemelt projektek"}
        >
          <div data-landing-stagger className="grid gap-5 md:grid-cols-2">
            <article
              data-landing-reveal
              className="flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white"
            >
              <Image
                src={sagvarPreview}
                placeholder="blur"
                alt={
                  en
                    ? "Ságvárért community homepage"
                    : "A Ságvárért közösségi oldal kezdőlapja"
                }
                width={1120}
                height={630}
                sizes={halfWidthImage}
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
                src={toyzumiPreview}
                placeholder="blur"
                sizes={halfWidthImage}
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

      <Section containerClassName={landingWidth} title={en ? "How we work together" : "Így indul a közös munka"}>
        <p className="mb-5 text-lg font-semibold">
          {en ? "6+ years of software development experience" : "Több mint 6 év szoftverfejlesztői tapasztalat"}
        </p>
        <Steps lang={lang} />
        <p className="mt-6 max-w-2xl leading-7 text-slate-600">
          {en
            ? "You work directly with me, the developer behind Molnár Systems. I’m based in Ságvár and offer on-site visits within 60 km of Siófok and remote support across Hungary."
            : "Közvetlenül velem, a Molnár Systems fejlesztőjével egyeztetsz. Ságváron dolgozom, Siófok 60 km-es körzetében vállalok kiszállást, online pedig országszerte segítek."}
        </p>
        <Link className={textLink} href="/about">
          {en ? "About me" : "Ismerj meg"}
        </Link>
      </Section>
      <Section
        containerClassName={landingWidth}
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
        containerClassName={landingWidth}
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
  const shareTitle = en
    ? "Molnár Systems – AI Integration and Custom Software"
    : "Molnár Systems – AI-integráció és egyedi fejlesztés";
  const shareDescription = en
    ? "AI integration, Excel automation, websites and custom business apps. PC repair and builds for individuals too, in Ságvár and the Siófok area."
    : "AI-integráció, Excel-automatizálás, weboldalak és egyedi alkalmazások vállalkozásoknak. PC-szerviz és gépépítés magánszemélyeknek is, Ságváron, Siófokon és környékükön.";
  const shareImage = `/social/home-share-${en ? "en" : "hu"}-monthly-it-v9.png`;
  return {
    ...metadata,
    title: { absolute: title },
    openGraph: {
      ...metadata.openGraph,
      title: shareTitle,
      description: shareDescription,
      images: [{ url: shareImage, width: 1200, height: 630, type: "image/png", alt: shareDescription }],
    },
    twitter: {
      ...metadata.twitter,
      title: shareTitle,
      description: shareDescription,
      images: [shareImage],
    },
  };
}
