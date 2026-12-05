import { localizedMetadata } from "@/components/lib/localized-metadata";
import { pageMetadata } from "@/components/lib/metadata";
import { Section } from "@/components/ui/Section";
import { PricingGrid } from "@/components/site/PricingGrid";
import { getLangFromCookies } from "@/components/lib/i18n";
import { getDictionary } from "@/components/lib/dictionary";
import Link from "next/link";

const hungarianMetadata = pageMetadata(
  "Árlista – PC-szerviz, weboldalak és fejlesztés",
  "PC-szerviz, kiszállás, távsegítség, egyedi szoftver és automatizálás díjai. Távsegítség országszerte 5 000 Ft az első 30 percre.",
  "/pricing",
);

export default async function PricingPage({
  searchParams,
}: {
  searchParams: Promise<{ category?: string | string[] }>;
}) {
  const { category } = await searchParams;
  const lang = await getLangFromCookies();
  const t = getDictionary(lang);

  return (
    <Section
      heading="h1"
      tone="slate"
      eyebrow={t.pricingPage.eyebrow}
      title={lang === "en" ? "Service prices" : "Árlista"}
      className="!pt-9 sm:!pt-12"
    >
      <p className="mb-5 max-w-3xl leading-7 text-slate-600">
        {lang === "en"
          ? "For custom work, we confirm the scope, total payable amount and any recurring costs in the quote before work begins."
          : "Egyedi munkánál az ajánlatban előre rögzítjük a feladatokat, a fizetendő végösszeget és az esetleges havi költségeket."}
        {" "}
        <Link href="/services/ceges-it" className="font-semibold underline underline-offset-4">
          {lang === "en" ? "Monthly IT support" : "Havi IT-támogatás"}
        </Link>
      </p>
      <PricingGrid
        lang={lang}
        expandedCategory={typeof category === "string" ? category : undefined}
      />
    </Section>
  );
}

export async function generateMetadata() {
  return localizedMetadata(hungarianMetadata, "/pricing");
}
