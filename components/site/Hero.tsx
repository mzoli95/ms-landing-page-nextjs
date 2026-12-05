import Link from "next/link";
import { ArrowUpRight, Building2, CheckCircle2, Monitor } from "lucide-react";
import { Container } from "@/components/ui/Container";
import type { Lang } from "@/components/lib/i18n";

export function Hero({ lang = "hu" }: { lang?: Lang }) {
  const en = lang === "en";
  return (
    <section className="portfolio-hero relative isolate overflow-hidden">
      <div aria-hidden="true" className="hero-grid absolute inset-0 -z-10" />
      <Container className="py-12 sm:py-16">
        <div className="max-w-4xl">
          <div>
            <p className="text-xs font-semibold tracking-[0.14em] text-[#a9b5cd] uppercase">
              {en
                ? "Individuals & businesses · Ságvár and the Siófok area"
                : "Magánszemélyeknek és vállalkozásoknak · Ságvár, Siófok és környéke"}
            </p>
            <h1 className="mt-6 text-[clamp(2.6rem,4.7vw,4.5rem)] leading-[1.08] font-semibold tracking-[-0.055em] text-[#f6f8fd]">
              {en ? "IT that works." : "Az informatika működjön."}
              <br />
              <span className="text-[#bcd9f5]">
                {en
                  ? "You focus on what matters."
                  : "Te foglalkozz azzal, ami fontos."}
              </span>
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-8 text-[#cbd5e1]">
              {en
                ? "Computer support, business IT, custom software and practical automation — on-site in Ságvár and the Siófok area, online across Hungary."
                : "Számítógép-szerviz, céges informatika, egyedi szoftverek és praktikus automatizálás — személyesen Ságváron, Siófokon és környékükön, online országszerte."}
            </p>
            <div className="mt-8 grid gap-3 sm:grid-cols-2">
              <Link
                href="#otthon"
                className="group rounded-2xl border border-white/15 bg-[#223654] p-5 text-white transition hover:bg-[#2d4669]"
              >
                <span className="flex items-center gap-2.5 text-lg font-bold">
                  <Monitor className="shrink-0 h-6 w-6" aria-hidden="true" />
                  <span>
                    {en ? "I need personal help" : "Magánszemély vagyok"}
                  </span>
                </span>
                <span className="mt-1 block text-sm text-[#cbd5e1]">
                  {en
                    ? "A computer issue or a project of your own"
                    : "Géphiba, eszközbeállítás vagy saját ötlet"}
                </span>
                <span className="mt-4 inline-flex items-center gap-2 text-sm font-semibold">
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  {en ? "See services" : "Megnézem a szolgáltatásokat"}{" "}
                </span>
              </Link>
              <Link
                href="#vallalkozas"
                className="group rounded-2xl border border-white/15 bg-[#223654] p-5 text-white transition hover:bg-[#2d4669]"
              >
                <span className="flex items-center gap-2.5 text-lg font-bold">
                  <Building2 className="shrink-0 h-6 w-6" aria-hidden="true" />
                  <span>{en ? "I run a business" : "Vállalkozásom van"}</span>
                </span>
                <span className="mt-1 block text-sm text-[#cbd5e1]">
                  {en
                    ? "Day-to-day IT, websites and automation"
                    : "Napi IT, weboldal és automatizálás"}
                </span>
                <span className="mt-4 inline-flex items-center gap-2 text-sm font-semibold">
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  {en ? "Explore solutions" : "Megnézem a megoldásokat"}{" "}
                </span>
              </Link>
            </div>
            <Link
              href="/contact"
              className="mt-6 inline-flex min-h-11 items-center rounded-xl bg-blue-700 px-5 py-3 font-semibold text-white hover:bg-blue-800"
            >
              {en ? "Discuss what you need" : "Egyeztessünk a feladatodról"}
            </Link>
            <div className="mt-7 flex flex-wrap gap-x-6 gap-y-2 text-sm text-[#cbd5e1]">
              {[
                en ? "Local specialist" : "Helyi szakember",
                en ? "Clear starting fees" : "Átlátható induló árak",
                en ? "6+ years of development" : "6+ év fejlesztői tapasztalat",
              ].map((item) => (
                <span key={item} className="inline-flex items-center gap-2">
                  <CheckCircle2 className="h-4 w-4 text-teal-300" />
                  {item}
                </span>
              ))}
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
