import Link from "next/link";
import { Code2, Monitor, Workflow } from "lucide-react";
import { localizedMetadata } from "@/components/lib/localized-metadata";
import { pageMetadata } from "@/components/lib/metadata";
import { Section } from "@/components/ui/Section";
import { Button } from "@/components/ui/Button";
import { getLangFromCookies } from "@/components/lib/i18n";
import { EditorialImage } from "@/components/ui/EditorialImage";
import { editorial } from "@/components/lib/page-visuals";
import { LegacyServiceLinks } from "./LegacyServiceLinks";

const hungarianMetadata = pageMetadata(
  "Szolgáltatások – PC-szerviz, fejlesztés, AI és integráció",
  "PC-szerviz, weboldal, egyedi szoftver, céges IT, AI és automatizálás magánszemélyeknek és vállalkozásoknak Ságvár és Siófok térségében.",
  "/services",
);

export default async function ServicesPage() {
  const lang = await getLangFromCookies();
  const en = lang === "en";
  const areas = [
    {
      href: "/services/pc-hardver",
      Icon: Monitor,
      image: editorial.hardware,
      title: en ? "PC service and remote support" : "PC-szerviz és távsegítség",
      description: en
        ? "A slow laptop, a new PC or a device that needs setting up."
        : "Belassult laptop, új PC vagy egy eszköz, amit be kell állítani.",
      examples: en
        ? ["Diagnostics and upgrades", "Device and Wi-Fi setup"]
        : ["Diagnosztika és bővítés", "Eszköz- és Wi-Fi-beállítás"],
      action: en ? "See PC services" : "Megnézem a szervizszolgáltatásokat",
    },
    {
      href: "/services/fejlesztes",
      Icon: Code2,
      image: editorial.development,
      title: en
        ? "Websites and custom development"
        : "Weboldalak és egyedi fejlesztés",
      description: en
        ? "Help customers find you or give your team a tool built around how they work."
        : "Legyen könnyebb ajánlatot kérni tőled, vagy adj a csapatodnak egy a napi munkához illő eszközt.",
      examples: en
        ? [
            "Websites, shops and booking",
            "Internal applications and dashboards",
          ]
        : ["Weboldal, webshop és foglalás", "Belső alkalmazás és dashboard"],
      action: en
        ? "Explore development"
        : "Megnézem a fejlesztési lehetőségeket",
    },
    {
      href: "/services/ai-automatizalas",
      Icon: Workflow,
      image: editorial.reporting,
      title: en
        ? "AI, automation and integrations"
        : "AI, automatizálás és integrációk",
      description: en
        ? "Reduce manual copying and make information in your documents easier to find."
        : "Csökkentsd a kézi adatmásolást, és találd meg gyorsabban, amit a dokumentumaidban keresel.",
      examples: en
        ? [
            "Excel, PDF and API workflows",
            "Document assistant with sources (RAG)",
          ]
        : [
            "Excel-, PDF- és API-folyamatok",
            "Forrásokra hivatkozó asszisztens (RAG)",
          ],
      action: en
        ? "Explore AI and integrations"
        : "Megnézem az AI-megoldásokat",
    },
  ];

  return (
    <Section
      heading="h1"
      eyebrow={
        en
          ? "Services for home and business"
          : "Szolgáltatások otthonra és cégeknek"
      }
      title={
        en ? "What would you like to solve?" : "Miben szeretnél előrelépni?"
      }
      description={
        en
          ? "Choose the task closest to yours. If you are unsure where it fits, tell me what is getting in your way."
          : "Válaszd ki, melyik feladat áll a legközelebb ahhoz, amiben segítség kell. Ha még nem tudod, hová illik, írd meg, mi akadt el."
      }
      className="!pt-9 sm:!pt-14"
    >
      <LegacyServiceLinks />
      <nav
        aria-label={en ? "Service areas" : "Szolgáltatási területek"}
        className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3"
      >
        {areas.map(
          ({ href, Icon, image, title, description, examples, action }) => (
            <Link
              key={href}
              href={href}
              className="group flex min-w-0 flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white transition-colors hover:border-blue-500"
            >
              <EditorialImage
                src={image}
                className="aspect-[2/1] rounded-none border-x-0 border-t-0"
                sizes="(min-width:1152px) 356px, (min-width:640px) 48vw, 100vw"
              />
              <div className="flex flex-1 flex-col p-5 sm:p-6">
                <h2 className="flex items-center gap-2.5 text-xl font-bold tracking-tight text-slate-900">
                  <span className="shrink-0 inline-flex size-10 items-center justify-center rounded-xl bg-blue-50 text-blue-700 dark:bg-blue-950 dark:text-blue-300">
                    <Icon className="size-5" aria-hidden="true" />
                  </span>
                  <span>{title}</span>
                </h2>
                <p className="mt-2 leading-7 text-slate-600">{description}</p>
                <ul className="my-4 space-y-1.5 border-l-2 border-blue-200 pl-3 text-sm text-slate-600 dark:border-blue-800">
                  {examples.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
                <span className="mt-auto border-t border-slate-200 pt-4 text-sm font-bold text-blue-700 group-hover:underline dark:text-blue-300">
                  {action}
                </span>
              </div>
            </Link>
          ),
        )}
      </nav>
      <div className="mt-7 flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-slate-200 bg-slate-50 p-5 sm:p-6">
        <div>
          <h2 className="text-xl font-bold text-slate-900">
            {en
              ? "Need help every month?"
              : "Rendszeresen adódik IT-s feladat?"}
          </h2>
          <p className="mt-2 text-sm leading-6 text-slate-600">
            {en
              ? "Agree monthly hours for IT support, website updates or small development tasks."
              : "Havi órakeretet is egyeztethetünk IT-segítségre, weboldalfrissítésre vagy kisebb fejlesztésekre."}
          </p>
        </div>
        <Button href="/contact?topic=monthly-support">
          {en ? "Ask about monthly support" : "Érdekel a havi órakeret"}
        </Button>
      </div>
    </Section>
  );
}

export async function generateMetadata() {
  return localizedMetadata(hungarianMetadata, "/services");
}
