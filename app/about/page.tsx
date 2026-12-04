import { localizedMetadata } from "@/components/lib/localized-metadata";
import { pageMetadata } from "@/components/lib/metadata";
import { Section } from "@/components/ui/Section";
import { AboutSection } from "@/components/site/AboutSection";
import { getLangFromCookies } from "@/components/lib/i18n";
import { getDictionary } from "@/components/lib/dictionary";
import { EditorialImage } from "@/components/ui/EditorialImage";
import { editorial } from "@/components/lib/page-visuals";
import { supportPricing } from "@/components/lib/support-pricing";

const hungarianMetadata = {
  ...pageMetadata(
    "Rólam",
    "Ismerd meg Zolit, a Molnár Systems mögött álló fejlesztőt. Egyedi belső rendszerek, automatizálás, adatkezelés és egyszerű, stabil digitális megoldások magánszemélyeknek és vállalkozásoknak.",
    "/about",
  ),
  alternates: { canonical: "/about" },
  title: "Rólam",
  description:
    "Ismerd meg Zolit, a Molnár Systems mögött álló fejlesztőt. Egyedi belső rendszerek, automatizálás, adatkezelés és egyszerű, stabil digitális megoldások magánszemélyeknek és vállalkozásoknak.",
};

export default async function AboutPage() {
  const lang = await getLangFromCookies();
  const t = getDictionary(lang);
  const en = lang === "en";

  return (
    <Section
      heading="h1"
      tone="warm"
      eyebrow={t.aboutPage.eyebrow}
      title={
        en
          ? "I’m Zoli, the developer behind Molnár Systems"
          : "Zoli vagyok, a Molnár Systems fejlesztője"
      }
      description={
        en
          ? "I build software, websites and automation around the work people actually do. I also help with computers and device setup, in person or remotely."
          : "A mindennapi munkához készítek szoftvert, weboldalt és automatizálást. Számítógépes gondoknál és eszközbeállításnál is segítek, személyesen vagy távolról."
      }
      visual={<EditorialImage src={editorial.about} />}
    >
      <p className="mb-8 text-sm font-medium text-slate-500">
        {supportPricing[lang].coverage}
      </p>

      <AboutSection lang={lang} />
    </Section>
  );
}

export async function generateMetadata() {
  return localizedMetadata(hungarianMetadata, "/about");
}
