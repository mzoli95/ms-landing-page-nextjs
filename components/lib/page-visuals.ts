export const editorial = {
  about: "/images/editorial-about.webp",
  development: "/images/editorial-development.webp",
  hardware: "/images/landing-pc-service.webp",
  business: "/images/landing-business-it.webp",
  reporting: "/images/landing-report-workflow.webp",
  planning: "/images/landing-monthly-support.webp",
  contact: "/images/landing-workstation.webp",
};

const serviceVisuals: Record<string, string> = {
  "pc-epites": editorial.hardware,
  "pc-bovites": editorial.hardware,
  "diagnosztika-tavsegitseg": editorial.hardware,
  "elektronikai-eszkozok": editorial.hardware,
  "excel-automatizalas": editorial.reporting,
  "statisztikak-kimutatasok": editorial.reporting,
};

export function getServiceVisual(slug: string) {
  return serviceVisuals[slug] ?? editorial.development;
}

const caseScreens: Record<string, { src: string; hu: string; en: string }> = {
  "kereslet-es-keszlet": {
    src: "/images/demos/molnar-inventory-statistics.jpg",
    hu: "Molnár Inventory · készletstatisztika",
    en: "Molnár Inventory · stock statistics",
  },
  "ettermi-rendeles": {
    src: "/portfolio/menutivo/03-kitchen-board.png",
    hu: "Menutivo · konyhai rendelések",
    en: "Menutivo · kitchen order board",
  },
  "lassu-szamitogep": {
    src: "/portfolio/molnar-diagnostic/01-assessment.png",
    hu: "Molnár Diagnostic · állapotfelmérés",
    en: "Molnár Diagnostic · system assessment",
  },
  idopontfoglalas: {
    src: "/images/demos/pet-grooming-booking.jpg",
    hu: "Mancs Műhely · időpontfoglalás",
    en: "Mancs Műhely · appointment booking",
  },
  "helyszini-arkalkulacio": {
    src: "/images/demos/trade-estimator-calculator.jpg",
    hu: "SZIKRA · ajánlatkalkulátor",
    en: "SZIKRA · quote calculator",
  },
};

export function getCaseScreen(slug: string) {
  return caseScreens[slug];
}
