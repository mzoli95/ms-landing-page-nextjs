import { Code2, Headset, Monitor, Workflow } from "lucide-react";
import { localizedMetadata } from "@/components/lib/localized-metadata";
import { pageMetadata } from "@/components/lib/metadata";
import { Section } from "@/components/ui/Section";
import { getLangFromCookies } from "@/components/lib/i18n";
import { EditorialImage } from "@/components/ui/EditorialImage";
import { editorial } from "@/components/lib/page-visuals";

const hungarianMetadata = pageMetadata(
  "Szolgáltatások – PC-szerviz, fejlesztés, AI és integráció",
  "PC-szerviz, weboldal, egyedi szoftver, céges IT, AI és automatizálás magánszemélyeknek és vállalkozásoknak Ságváron, Siófokon és környékükön.",
  "/services",
);

export default async function ServicesPage() {
  const lang = await getLangFromCookies();
  const en = lang === "en";
  const [hardware, development, automation] = [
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
  const areas = [automation, development, {
    href: "/services/ceges-it",
    Icon: Headset,
    image: editorial.business,
    title: en ? "Monthly business IT support" : "Céges IT-támogatás",
    description: en ? "Set aside monthly hours for recurring IT tasks." : "Havi órakeret az időről időre felmerülő informatikai feladatokra.",
    examples: en ? ["Workstations and access", "Website updates"] : ["Munkaállomások és hozzáférések", "Weboldalfrissítések"],
    action: en ? "See monthly support" : "A havi támogatás részletei",
  }, hardware];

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
      <nav
        aria-label={en ? "Service areas" : "Szolgáltatási területek"}
        className="grid gap-4 sm:grid-cols-2"
      >
        {areas.map(
          ({ href, Icon, image, title, description, examples, action }) => (
            <a
              key={href}
              href={href}
              id={href === "/services/pc-hardver" ? "hardware" : href === "/services/fejlesztes" ? "digital" : undefined}
              className="group flex min-w-0 scroll-mt-24 flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white transition-colors hover:border-blue-500 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-600"
            >
              <EditorialImage
                src={image}
                className="aspect-[2.4/1] max-h-48 rounded-none border-x-0 border-t-0"
                sizes="(min-width:1152px) 550px, (min-width:640px) 48vw, 100vw"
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
                <div className="mt-auto pt-2">
                  <span className="inline-flex min-h-11 items-center rounded-xl bg-blue-50 px-4 py-2 text-sm font-bold text-blue-800 group-hover:underline dark:bg-blue-950 dark:text-blue-200">
                    {action}
                  </span>
                </div>
              </div>
            </a>
          ),
        )}
      </nav>
    </Section>
  );
}

export async function generateMetadata() {
  return localizedMetadata(hungarianMetadata, "/services");
}
