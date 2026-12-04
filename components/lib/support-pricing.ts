import type { Lang } from "./i18n";

export const supportPricing = {
  hu: {
    coverage: "Kiszállás Siófok 60 km-es körzetében · Távsegítség országszerte",
    summary:
      "Kiszállás Siófok 60 km-es körzetében 4 900 Ft-tól · Országos távsegítség: 5 000 Ft az első 30 percre",
    travel:
      "Kiszállás Siófoktól legfeljebb 60 km-re, közúti távolság alapján. Egy irányban 20 km-ig a kiszállási díj 4 900 Ft. A 20 km feletti szakasz díja +180 Ft/km oda és vissza. Például egy 30 km-re lévő címnél a díj 8 500 Ft (4 900 Ft + 2 × 10 km × 180 Ft). A pontos díjat, valamint az esetleges parkolási és útdíjat indulás előtt egyeztetjük. A munkadíj külön fizetendő.",
  },
  en: {
    coverage: "Visits within 60 km of Siófok · Remote support across Hungary",
    summary:
      "Visits within 60 km of Siófok from HUF 4,900 · Nationwide remote support: HUF 5,000 for the first 30 minutes",
    travel:
      "On-site visits up to 60 km from Siófok by road. The travel fee is HUF 4,900 up to 20 km one way. Only the distance above 20 km is charged at an extra HUF 180/km in each direction. For example, an address 30 km away costs HUF 8,500 in travel (HUF 4,900 + 2 × 10 km × HUF 180). The exact fee and any parking or toll charges are agreed before the visit. Labour is charged separately.",
  },
} satisfies Record<Lang, { coverage: string; summary: string; travel: string }>;
