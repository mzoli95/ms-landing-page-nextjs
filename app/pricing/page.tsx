import { localizedMetadata } from "@/components/lib/localized-metadata";
import { pageMetadata } from "@/components/lib/metadata";
import { Section } from "@/components/ui/Section";
import { ItReviewOffers, PricingGrid } from "@/components/site/PricingGrid";
import { getLangFromCookies } from "@/components/lib/i18n";
import { getDictionary } from "@/components/lib/dictionary";
import Link from "next/link";
import { MonthlySupportPlans } from "@/app/MonthlySupportPlans";

const hungarianMetadata = pageMetadata(
  "Árlista – PC-szerviz, weboldalak és fejlesztés",
  "Nettó és bruttó díjak rendszerátvilágításra, IT-tanácsadásra, sebezhetőségvizsgálatra, fejlesztésre és IT-támogatásra.",
  "/pricing",
);

export default async function PricingPage({
  searchParams,
}: {
  searchParams: Promise<{ category?: string | string[] }>;
}) {
  const { category } = await searchParams;
  const lang = await getLangFromCookies();
  const en = lang === "en";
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
          ? "Business fees exclude VAT. Consumer PC service and travel fees include VAT. For custom work, the quote confirms the scope and total payable amount."
          : "A céges szolgáltatások árai nettó díjak. A lakossági PC-szerviz és a kiszállás díjai bruttó összegek. Egyedi munkánál az ajánlatban rögzítjük a feladatokat és a fizetendő végösszeget."}
        {" "}
        <Link href="#havi-orakeret" className="font-semibold underline underline-offset-4">
          {lang === "en" ? "Monthly IT support" : "Havi IT-támogatás"}
        </Link>
      </p>
      <ItReviewOffers lang={lang} />
      <section className="mb-10" aria-labelledby="monthly-prices-title">
        <h2 id="monthly-prices-title" className="mb-2 text-2xl font-bold">{en ? "Monthly IT support plans" : "Havi IT-támogatási csomagok"}</h2>
        <p className="mb-4 text-sm leading-6 text-slate-700 dark:text-slate-300">
          {en
            ? "New customers pay the introductory fee for the first three months, subject to availability. The standard fee applies from month four."
            : "Új ügyfeleknek az első három hónapban induló ár jár a szabad kapacitás erejéig. A negyedik hónaptól a normál havidíj érvényes."}
        </p>
        <MonthlySupportPlans en={en} netOnly contactClassName="primary-action inline-flex min-h-11 items-center justify-center rounded-xl bg-blue-700 px-5 py-3 font-semibold text-white hover:bg-blue-800 dark:bg-blue-300 dark:hover:bg-blue-200" />
      </section>
      <PricingGrid
        lang={lang}
        singlePrices
        expandedCategory={typeof category === "string" ? category : undefined}
      />
    </Section>
  );
}

export async function generateMetadata() {
  return localizedMetadata(hungarianMetadata, "/pricing");
}
