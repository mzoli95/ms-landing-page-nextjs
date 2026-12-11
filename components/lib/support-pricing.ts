import type { Lang } from "./i18n";
import { formatForints, withVat } from "./price-vat";

const travelBase = 4_900;
const travelRate = 180;
const remoteFee = 5_000;
const exampleTravel = travelBase + 2 * 10 * travelRate;

export const supportPricing = {
  hu: {
    coverage: "Ságvár, Siófok és környéke · Távsegítség országszerte",
    visit: ["Kiszállás", `${formatForints(travelBase, false)}-tól`, "Siófok 60 km-es körzetében"],
    remote: ["Távsegítség", formatForints(remoteFee, false), "Az első 30 perc, országszerte"],
    travel:
      `Kiszállás Siófoktól legfeljebb 60 km-re, közúti távolság alapján. Egy irányban 20 km-ig az alapdíj ${withVat(formatForints(travelBase, false), false)}. A 20 km feletti szakasz díja ${withVat(formatForints(travelRate, false) + "/km", false)} oda és vissza. Például egy 30 km-re lévő címnél az alapdíjhoz összesen 20 km felára adódik, így a kiszállás ${withVat(formatForints(exampleTravel, false), false)}. A pontos díjat és az esetleges parkolási vagy útdíjat indulás előtt egyeztetjük. A munkadíj külön fizetendő.`,
  },
  en: {
    coverage: "Ságvár and the Siófok area · Remote support across Hungary",
    visit: ["On-site visits", `From ${formatForints(travelBase, true)}`, "Within 60 km of Siófok"],
    remote: ["Remote support", formatForints(remoteFee, true), "First 30 minutes, across Hungary"],
    travel:
      `On-site visits up to 60 km from Siófok by road. The base fee for up to 20 km each way is ${withVat(formatForints(travelBase, true), true)}. The additional distance above 20 km costs ${withVat(formatForints(travelRate, true) + "/km", true)} in each direction. An address 30 km away adds 20 km to the base fee, making the travel charge ${withVat(formatForints(exampleTravel, true), true)}. We agree the exact fee and any parking or toll charges before the visit. Labour is quoted separately.`,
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
