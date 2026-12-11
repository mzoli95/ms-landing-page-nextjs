import Link from "next/link";
import Image from "@/components/ui/LoadingImage";
import sagvarPreview from "../../public/images/sagvarert-preview.webp";
import { ArrowDown, ArrowRight, ArrowUpRight } from "lucide-react";
import { localizedMetadata } from "@/components/lib/localized-metadata";
import { pageMetadata } from "@/components/lib/metadata";
import { getLangFromCookies } from "@/components/lib/i18n";
import { Container } from "@/components/ui/Container";
import { ProjectGrid } from "@/components/site/ProjectGrid";
import { FeaturedProjects } from "@/components/site/FeaturedProjects";
import { featuredProjectIds } from "@/components/site/ProjectEngineering";
import styles from "@/components/site/PortfolioShowcase.module.css";

const hungarianMetadata = pageMetadata(
  "Portfólió – ToyZumi és saját fejlesztésű alkalmazások",
  "Weboldalak és alkalmazások a Molnár Systems portfóliójából: Édes Kötelék, Ságvárért, ToyZumi, Menutivo és további üzleti megoldások.",
  "/portfolio",
);

export default async function PortfolioPage() {
  const lang = await getLangFromCookies();
  const en = lang === "en";
  return (
    <div className={styles.portfolio}>
      <section
        className={styles.introduction}
        aria-labelledby="portfolio-title"
      >
        <Container>
          <p className={styles.eyebrow}>
            {en
              ? "Developer portfolio / Molnár Systems"
              : "Fejlesztői portfólió / Molnár Systems"}
          </p>
          <div className={styles.introGrid}>
            <h1 id="portfolio-title" className={styles.heroTitle}>
              {en ? "Independent projects." : "Saját fejlesztések."}
              <span>
                {en ? "Thoughtful software." : "Átgondolt rendszerek."}
              </span>
            </h1>
            <div className={styles.heroAside}>
              <p>
                {en
                  ? ".NET-powered commerce, business web apps and Windows software. From the interface to the database."
                  : ".NET-alapú webshop, üzleti webalkalmazások és Windows-szoftverek. A felülettől az adatbázisig."}
              </p>
              <div className={styles.introLinks}>
                <Link href="#kiemelt-projektek">
                  <ArrowDown size={16} aria-hidden="true" />
                  {en ? "View projects" : "Projektek megtekintése"}
                </Link>
                <Link href="#sagvar-project-title">Ságvárért</Link>
                <Link href="#edes-kotelek">Édes Kötelék</Link>
                <Link href="/about">
                  <ArrowUpRight size={15} aria-hidden="true" />
                  {en ? "About me" : "Rólam"}
                </Link>
              </div>
            </div>
          </div>
        </Container>
      </section>

      <FeaturedProjects lang={lang} />

      <section
        className={styles.section}
        aria-labelledby="sagvar-project-title"
      >
        <Container>
          <article className="grid overflow-hidden rounded-2xl border border-slate-200 bg-white md:grid-cols-[1.4fr_1fr] md:items-center">
            <a
              href={sagvarPreview.src}
              className="block bg-slate-50"
              aria-label={
                en
                  ? "Open Ságvárért screenshot"
                  : "Ságvárért képernyőkép megnyitása"
              }
            >
              <Image
                src={sagvarPreview}
                alt={
                  en
                    ? "Ságvárért community homepage"
                    : "A Ságvárért közösségi oldal kezdőlapja"
                }
                placeholder="blur"
                unoptimized
                sizes="(min-width: 768px) 55vw, 100vw"
                className="h-auto w-full"
              />
            </a>
            <div className="p-6 sm:p-8">
              <p className="text-sm font-semibold text-slate-500">
                {en ? "Community portal" : "Közösségi portál"}
              </p>
              <h2
                id="sagvar-project-title"
                className="mt-2 scroll-mt-24 text-3xl font-bold text-slate-900"
              >
                Ságvárért
              </h2>
              <p className="mt-3 leading-7 text-slate-600">
                {en
                  ? "Local ideas, issue reporting, news and events, with dedicated spaces for school communities and local businesses."
                  : "Helyi ötletek, hibabejelentések, hírek és programok, külön felülettel az iskolai közösségeknek és a helyi vállalkozóknak."}
              </p>
              <a
                href="https://sagvarert.hu/"
                className="mt-4 inline-flex min-h-11 items-center font-semibold text-blue-700 underline dark:text-blue-300"
              >
                {en ? "Visit Ságvárért" : "A Ságvárért oldal megnyitása"}
              </a>
            </div>
          </article>
        </Container>
      </section>

      <Container className="pb-8">
        <article
          id="edes-kotelek"
          className="grid scroll-mt-24 overflow-hidden rounded-2xl border border-slate-200 bg-white md:grid-cols-[1.4fr_1fr] md:items-center"
        >
          <div className="relative aspect-[16/10]">
            <Image
              src="/images/edes-kotelek-cover.jpg"
              alt={en ? "Pastry from the Édes Kötelék demo homepage" : "Sütemény az Édes Kötelék demó nyitóoldaláról"}
              fill
              sizes="(min-width: 768px) 55vw, 100vw"
              className="object-cover"
            />
          </div>
          <div className="p-6 sm:p-8">
            <p className="text-sm font-semibold text-slate-600">
              {en ? "Confectionery website project" : "Cukrászati weboldalprojekt"}
            </p>
            <h2 className="mt-2 text-3xl font-bold text-slate-900">Édes Kötelék</h2>
            <p className="mt-2 max-w-xl leading-7 text-slate-600">
              {en
                ? "The aim is to help customers discover what the confectionery offers and find out how to enquire."
                : "A weboldal célja, hogy a vásárlók könnyen megismerjék a cukrászat kínálatát, és megtalálják, hogyan érdeklődhetnek."}
            </p>
            <a href="https://edes-kotelek-demo.vercel.app/" className="mt-4 inline-flex min-h-11 items-center font-semibold text-blue-700 underline underline-offset-4 dark:text-blue-300">
              {en ? "Open the demo" : "Demó megnyitása"}
            </a>
          </div>
        </article>
      </Container>

      <section
        className={styles.archiveSection}
        aria-labelledby="more-projects-title"
      >
        <Container>
          <div className={styles.sectionHeading}>
            <div>
              <p className={styles.eyebrow}>
                {en ? "Project archive" : "További munkák"}
              </p>
              <h2 id="more-projects-title" className={styles.heading}>
                {en ? "More ideas, built." : "További ötletek, megvalósítva."}
              </h2>
            </div>
            <p className={styles.sectionAside}>
              {en
                ? "Diagnostics, roadside assistance and more business demos."
                : "Diagnosztika, autómentés és további üzleti demók."}
            </p>
          </div>
          <ProjectGrid
            lang={lang}
            includeDemos
            excludeIds={featuredProjectIds}
            compact
          />
          <p className={styles.footnote}>
            {en
              ? "Local demos use fictional businesses and sample data."
              : "A helyi demók kitalált vállalkozásokat és mintaadatokat használnak."}
          </p>
        </Container>
      </section>

      <section
        className={styles.contactSection}
        aria-labelledby="work-together-title"
      >
        <Container>
          <div className={styles.contactBanner}>
            <div>
              <p className={styles.eyebrow}>
                {en ? "The next project" : "A következő közös munka"}
              </p>
              <h2 id="work-together-title" className={styles.contactTitle}>
                {en ? "Let's build something together." : "Dolgozzunk együtt."}
              </h2>
              <p className={styles.intro}>
                {en
                  ? "Have a project in mind, or looking for a developer for your team? Let's talk."
                  : "Egyedi fejlesztést tervezel, vagy fejlesztőt keresel a csapatodba? Beszéljünk róla."}
              </p>
            </div>
            <div className={styles.contactActions}>
              <Link href="/contact?topic=development">
                <ArrowRight size={21} aria-hidden="true" />
                <span>
                  <small>{en ? "For your business" : "Vállalkozásodnak"}</small>
                  {en
                    ? "Discuss a development project"
                    : "Fejlesztési megbízás"}
                </span>
              </Link>
              <Link href="/contact?topic=career">
                <ArrowRight size={21} aria-hidden="true" />
                <span>
                  <small>{en ? "For your team" : "Csapatodba"}</small>
                  {en
                    ? "Discuss a developer role"
                    : "Fejlesztői álláslehetőség"}
                </span>
              </Link>
            </div>
          </div>
        </Container>
      </section>
    </div>
  );
}

export async function generateMetadata() {
  return localizedMetadata(hungarianMetadata, "/portfolio");
}
