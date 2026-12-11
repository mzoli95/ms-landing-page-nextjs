import { getDictionary } from "./dictionary";
import type { Lang } from "./i18n";

export type OfferExample = {
  name: string;
  audience: string;
  deliverable: string;
  price: string;
  time: string;
};

type FocusedOffer = {
  id: string;
  topic: string;
  services: string[];
  name: string;
  price: string;
  hint: string;
  features: string[];
  examples?: OfferExample[];
};

export function getFocusedOffers(lang: Lang): FocusedOffer[] {
  const en = lang === "en";
  const { plans } = getDictionary(lang).pricingGrid;
  return [
    {
      id: "website-fix",
      topic: "web",
      services: ["webfejlesztes"],
      name: en
        ? "Fix one specific website issue"
        : "Weboldal egy konkrét hibájának javítása",
      price: en ? "HUF 30,000–75,000" : "30 000–75 000 Ft",
      hint: en
        ? "Indicative budget for one reproducible issue. If the cause is unclear, we agree a diagnostic budget before proceeding."
        : "Irányár egy megismételhető hibára. Ha az ok még nem ismert, először a hibafeltárás keretét egyeztetjük.",
      examples: [
        {
          name: en
            ? "Fix one broken web feature"
            : "Egy hibás webes funkció javítása",
          audience: en
            ? "For businesses and developers"
            : "Vállalkozásoknak és fejlesztőknek",
          deliverable: en
            ? "A working contact form or a corrected mobile layout, with the affected flow checked. One agreed issue, without a wider redesign."
            : "Működő kapcsolatfelvételi űrlap vagy javított mobilnézet, az érintett folyamat ellenőrzésével. Egy egyeztetett hiba, nagyobb újratervezés nélkül.",
          price: en ? "From HUF 30,000" : "30 000 Ft-tól",
          time: en ? "Agreed after reviewing access" : "A hozzáférés áttekintése után egyeztetjük",
        },
      ],
      features: en
        ? [
            "For example: a broken form, mobile layout or login problem.",
            "Investigation, a targeted fix and verification of the affected flow.",
            "Code access and complexity are checked before quoting. A redesign or wider rebuild needs a separate quote.",
          ]
        : [
            "Például hibás űrlap, mobilon széteső elrendezés vagy bejelentkezési probléma.",
            "Hibafeltárás, célzott javítás és az érintett folyamat ellenőrzése.",
            "Ajánlat előtt áttekintjük a hozzáféréseket és az összetettséget. Az újratervezés vagy nagyobb átépítés külön ajánlat.",
          ],
    },
    {
      id: "office-automation",
      topic: "ai-automation",
      services: ["excel-automatizalas", "statisztikak-kimutatasok"],
      ...plans[1],
      examples: [
        {
          name: en ? "Weekly report from agreed Excel exports" : "Heti riport egyeztetett Excel-exportokból",
          audience: en ? "For teams that manually combine the same exports each week" : "Csapatoknak, amelyek hetente ugyanazokat az exportokat fésülik össze",
          deliverable: en
            ? "A repeatable workflow that combines agreed formats, flags invalid rows and produces one checked report."
            : "Újrafuttatható folyamat, amely egyesíti az egyeztetett formátumokat, jelzi a hibás sorokat és elkészít egy ellenőrzött riportot.",
          price: plans[1].price,
          time: en ? "Agreed before starting" : "Kezdés előtt egyeztetjük",
        },
      ],
    },
    {
      id: "angular-dotnet",
      topic: "development",
      services: ["egyedi-fejlesztes"],
      name: en
        ? "Angular / .NET development support"
        : "Angular / .NET bedolgozás",
      price: plans[15].price,
      hint: en
        ? "For an existing project, with an agreed hourly rate and budget."
        : "Meglévő projekthez, előre rögzített óradíjjal és költségkerettel.",
      features: en
        ? [
            "A bug fix or a small feature in an existing Angular or .NET application.",
            "Code changes, relevant checks and a brief handover summary.",
            "Code review and onboarding count towards the agreed allowance. Extra hours require agreement. New applications are quoted separately.",
          ]
        : [
            "Hibajavítás vagy kisebb funkció meglévő Angular- vagy .NET-alkalmazásban.",
            "Kódmódosítás, a feladathoz illő ellenőrzés és rövid átadási összefoglaló.",
            "A kód megismerése is része az egyeztetett időkeretnek. A többletórát egyeztetjük. Új alkalmazásra külön ajánlat készül.",
          ],
    },
    {
      id: "remote-diagnostics",
      topic: "hardware",
      services: ["diagnosztika-tavsegitseg"],
      name: en ? "Remote PC troubleshooting" : "Távoli PC-hibafeltárás",
      price: en ? "HUF 8,000–12,000" : "8 000–12 000 Ft",
      hint: en
        ? "Up to 60 minutes of investigation. The fee is agreed before the session."
        : "Legfeljebb 60 perc vizsgálat. A díjat az alkalom előtt egyeztetjük.",
      features: en
        ? [
            "Slow PC, printer trouble or a software error that can be investigated remotely.",
            "You receive a brief written summary and recommended next steps. The fee covers diagnosis, not a guaranteed repair.",
            "Repairs or further investigation are agreed separately. The shorter, up to 30-minute remote-help option remains available from HUF 5,000.",
          ]
        : [
            "Lassulás, nyomtatóprobléma vagy távolról vizsgálható szoftverhiba.",
            "Rövid írásos összefoglalót és javítási javaslatot kapsz. A díj a vizsgálatot fedezi, nem garantált javítást.",
            "A javítás vagy további vizsgálat külön egyeztetés tárgya. A rövidebb, legfeljebb 30 perces távsegítség továbbra is 5 000 Ft-tól elérhető.",
          ],
    },
  ];
}
