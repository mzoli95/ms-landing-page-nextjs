import type { Lang } from "./i18n";
import { formatForints, withVat, type PriceBasis } from "./price-vat";

const travelBase = 4_900;
const travelRate = 180;
const remoteFee = 5_000;
const exampleTravel = travelBase + 2 * 10 * travelRate;

export function getTravelPricing(lang: Lang, basis?: PriceBasis): string {
  const en = lang === "en";
  const base = formatForints(travelBase, en);
  const rate = formatForints(travelRate, en);
  const example = formatForints(exampleTravel, en);
  const terms = en
    ? `On-site visits up to 60 km from Siófok by road. The base fee for up to 20 km each way is ${base}. The additional distance above 20 km costs ${rate}/km in each direction. An address 30 km away adds 20 km to the base fee, making the travel charge ${example}. We agree the exact fee and any parking or toll charges before the visit. Labour is quoted separately.`
    : `Kiszállás Siófoktól legfeljebb 60 km-re, közúti távolság alapján. Egy irányban 20 km-ig az alapdíj ${base}. A 20 km feletti szakasz díja ${rate}/km oda és vissza. Például egy 30 km-re lévő címnél az alapdíjhoz összesen 20 km felára adódik, így a kiszállás ${example}. A pontos díjat és az esetleges parkolási vagy útdíjat indulás előtt egyeztetjük. A munkadíj külön fizetendő.`;
  return withVat(terms, en, false, basis);
}

export const supportPricing = {
  hu: {
    coverage: "Ságvár, Siófok és környéke · Távsegítség országszerte",
    visit: ["Kiszállás", `${formatForints(travelBase, false)}-tól`, "Siófok 60 km-es körzetében"],
    remote: ["Távsegítség", formatForints(remoteFee, false), "Az első 30 perc, országszerte"],
    travel: getTravelPricing("hu"),
  },
  en: {
    coverage: "Ságvár and the Siófok area · Remote support across Hungary",
    visit: ["On-site visits", `From ${formatForints(travelBase, true)}`, "Within 60 km of Siófok"],
    remote: ["Remote support", formatForints(remoteFee, true), "First 30 minutes, across Hungary"],
    travel: getTravelPricing("en"),
  },
} satisfies Record<
  Lang,
  {
    coverage: string;
    visit: [string, string, string];
    remote: [string, string, string];
    travel: string;
  }
>;
