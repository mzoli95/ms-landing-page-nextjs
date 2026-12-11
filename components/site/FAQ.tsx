import { supportPricing } from "@/components/lib/support-pricing";
import { withVat } from "@/components/lib/price-vat";
import { getDictionary } from "@/components/lib/dictionary";
import { Card } from "@/components/ui/Card";
import { ChevronDown } from "lucide-react";
import type { Lang } from "@/components/lib/i18n";

export function getFaqGroups(lang: Lang) {
  const faqs =
    lang === "en"
      ? [
          {
            q: "How long does a custom internal system take?",
            a: "Quick wins usually arrive in 1–2 weeks, while a compact internal app typically takes 3–6 weeks.",
          },
          {
            q: "How much of my time is needed?",
            a: "A short weekly sync is enough. The process is built to reduce your overhead.",
          },
          {
            q: "Can we extend it later?",
            a: "Yes, the architecture is modular and ready for future features.",
          },
          {
            q: "Will there be hidden costs?",
            a: "No. Scope and pricing are clear before development starts.",
          },
          {
            q: "Do you provide support after launch?",
            a: "Yes, ongoing support and maintenance are available.",
          },
        ]
      : [
          {
            q: "Mennyi idő alatt készül el egy belső rendszer?",
            a: "Az első kézzelfogható eredmények általában 1–2 héten belül látszanak, egy mini belső webapp pedig tipikusan 3–6 hét. A pontos idő a funkcióktól függ.",
          },
          {
            q: "Hogy néz ki a közös munka, ha nincs sok időm?",
            a: "Rövid heti egyeztetés elég. A cél: minél kevesebb terhelés neked, mégis gyors haladás.",
          },
          {
            q: "Lehet később bővíteni?",
            a: "Igen – úgy építem, hogy legyen adatbázis alap, jogosultság, és bővíthető modulok.",
          },
          {
            q: "Lesznek rejtett költségek?",
            a: "Nem. A scope és az árképzés fejlesztés előtt tisztán rögzítve van.",
          },
          {
            q: "Van támogatás átadás után is?",
            a: "Igen, folyamatos támogatás és karbantartás is kérhető.",
          },
        ];

  const firstPrice = withVat(getDictionary(lang).pricingGrid.plans[0].price, lang === "en");
  faqs.unshift(
    lang === "en"
      ? {
          q: "Where do you work?",
          a: "I’m based in Ságvár and visit locations within 60 km of Siófok. Remote help and development are available across Hungary.",
        }
      : {
          q: "Hol érhetők el a szolgáltatások?",
          a: "Ságváron dolgozom, Siófokon és annak 60 km-es körzetében vállalok kiszállást. A távsegítség és a fejlesztés országszerte elérhető.",
        },
  );
  faqs.unshift(
    lang === "en"
      ? {
          q: "How much does a first project cost?",
          a:
            "An assessment of one workflow costs " +
            firstPrice +
            ". Implementation is quoted separately. The pricing page also lists website and maintenance options. Scope, taxes and external costs are set out in a written quote.",
        }
      : {
          q: "Mennyibe kerül egy első projekt?",
          a:
            "Egy folyamat felmérésének díja " +
            firstPrice +
            ". A megvalósításra külön ajánlat készül. A weboldalak és a karbantartás díjai is szerepelnek az árlistában. A tartalmat, adótartalmat és külső költségeket írásos ajánlat rögzíti.",
        },
  );
  faqs.unshift(
    lang === "en"
      ? {
          q: "Can I contact you as an individual?",
          a: "Yes. Personal ideas, hobby projects, PC builds, upgrades and device issues are welcome. Describe your request in everyday language. I will let you know what I can take on.",
        }
      : {
          q: "Magánszemélyként is megkereshetlek?",
          a: "Igen. Saját ötlettel, hobbiprojekttel, PC-építéssel, bővítéssel és eszközhibával is. Írd le hétköznapi nyelven a kérésedet. Visszajelzek, mit tudok vállalni.",
        },
  );
  faqs.unshift(
    lang === "en"
      ? {
          q: "What does the remote support fee include?",
          a: `${withVat(supportPricing.en.remote[1], true)} covers the first 30 minutes of remote help or a basic device assessment. Extra work, parts and on-site visits are quoted separately.`,
        }
      : {
          q: "Mit tartalmaz a távsegítség díja?",
          a: `A ${withVat(supportPricing.hu.remote[1], false)} az első, legfeljebb 30 perces távsegítség vagy alapellenőrzés díja. További munkára, alkatrészre és kiszállásra külön ajánlatot adok.`,
        },
  );
  const [remote, individual, price, location, ...development] = faqs;
  const en = lang === "en";
  return [
    {
      id: "kezdes",
      title: en ? "Getting started and pricing" : "Kezdés és árak",
      items: [
        individual,
        price,
        {
          q: en
            ? "What should I include in my first message?"
            : "Mit írjak az első üzenetben?",
          a: en
            ? "Briefly describe the issue or goal, what you already use, and any deadline."
            : "Írd le röviden a hibát vagy a célt, mit használsz most, és van-e határidőd.",
        },
      ],
    },
    {
      id: "szerviz",
      title: en ? "PC service and on-site visits" : "PC-szerviz és kiszállás",
      items: [
        location,
        remote,
        {
          q: en
            ? "How much does an on-site visit cost?"
            : "Mennyibe kerül a kiszállás?",
          a: supportPricing[lang].travel,
        },
      ],
    },
    {
      id: "fejlesztes",
      title: en ? "Websites, software and AI" : "Weboldal, fejlesztés és AI",
      items: [
        ...development,
        {
          q: en
            ? "Can we automate an existing Excel workflow?"
            : "Lehet meglévő Excel-folyamatot automatizálni?",
          a: en
            ? "Yes. A sample file and the expected output help identify which steps can be automated and what should be reviewed manually."
            : "Igen. Egy mintafájl és a kívánt eredmény alapján kiválasztjuk, melyik lépést lehet automatizálni, és mi igényel kézi ellenőrzést.",
        },
        {
          q: en
            ? "Does every automation need AI?"
            : "Minden automatizáláshoz kell AI?",
          a: en
            ? "For calculations and reliable rules, conventional automation often works well. AI can help extract data from documents or classify incoming text, with review where needed."
            : "Számoláshoz és egyértelmű szabályokhoz gyakran elég a hagyományos automatizálás. AI például iratadatok kinyerésénél vagy szövegek besorolásánál segíthet, szükség szerint emberi ellenőrzéssel.",
        },
      ],
    },
    {
      id: "orakeret",
      title: en ? "Monthly support" : "Havi órakeret",
      items: [
        {
          q: en
            ? "What can I use my monthly hours for?"
            : "Mire használhatom a havi órakeretet?",
          a: en
            ? "For agreed IT support, website updates or small development tasks. Development is counted against the same hours."
            : "Előre egyeztetett IT-segítségre, weboldalfrissítésre vagy kisebb fejlesztésre. A fejlesztés is ugyanabból a keretből fogy.",
        },
        {
          q: en
            ? "What happens if I need more time?"
            : "Mi történik, ha elfogy az órakeret?",
          a: en
            ? "We agree on any extra work before proceeding. We also agree upfront how unused hours are handled."
            : "A kereten túli munkát előre egyeztetjük. A fel nem használt órák kezelését a csomag indulásakor rögzítjük.",
        },
      ],
    },
  ];
}

export function FAQ({
  lang = "hu",
  items,
}: {
  lang?: Lang;
  items?: { q: string; a: string }[];
}) {
  const groups = items ? undefined : getFaqGroups(lang);
  const faqs = items ?? groups?.flatMap((group) => group.items) ?? [];
  return (
    <div className="space-y-3">
      {faqs.map((f) => (
        <Card key={f.q} className="p-6">
          <details className="group">
            <summary className="flex cursor-pointer list-none items-center gap-3 text-sm font-extrabold text-slate-900 sm:text-base">
              <ChevronDown
                aria-hidden="true"
                className="size-5 shrink-0 text-blue-600 motion-safe:transition-transform group-open:rotate-180"
              />
              {f.q}
            </summary>
            <p className="mt-3 text-sm leading-6 text-slate-600">{f.a}</p>
          </details>
        </Card>
      ))}
    </div>
  );
}
