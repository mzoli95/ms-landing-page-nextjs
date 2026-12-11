import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { flags, site } from "../lib/site";
import type { Lang } from "@/components/lib/i18n";
import { getDictionary } from "@/components/lib/dictionary";
import { supportPricing } from "@/components/lib/support-pricing";

export function Footer({ lang }: { lang: Lang }) {
  const disabled = flags.comingSoon;
  const t = getDictionary(lang);

  return (
    <footer className="site-footer">
      <Container className="py-10">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <div className="text-sm font-bold text-slate-900">{site.name}</div>
            <div className="mt-1 text-sm text-slate-600">
              {supportPricing[lang].coverage}
            </div>
            {flags.showPhone && !disabled && (
              <a className="mt-2 inline-block text-sm font-semibold text-slate-700 hover:underline" href={`tel:${site.phone}`}>
                {site.phoneDisplay}
              </a>
            )}
          </div>

          <div className="flex flex-wrap gap-x-6 gap-y-3 text-sm font-semibold">
            {disabled ? (
              <>
                <span className="text-slate-400 opacity-50 cursor-not-allowed">
                  {t.footer.services}
                </span>
                <span className="text-slate-400 opacity-50 cursor-not-allowed">
                  {t.footer.pricing}
                </span>
                <span className="text-slate-400 opacity-50 cursor-not-allowed">
                  {t.footer.contact}
                </span>
              </>
            ) : (
              <>
                <Link
                  className="text-slate-700 hover:text-slate-900"
                  href="/portfolio"
                >
                  {lang === "en" ? "Projects" : "Projektek"}
                </Link>
                <Link
                  className="text-slate-700 hover:text-slate-900"
                  href="/usecases"
                >
                  {lang === "en"
                    ? "Problems & solutions"
                    : "Hibák és megoldások"}
                </Link>
                <Link
                  className="text-slate-700 hover:text-slate-900"
                  href="/services"
                >
                  {t.footer.services}
                </Link>
                <Link
                  className="text-slate-700 hover:text-slate-900"
                  href="/pricing"
                >
                  {t.footer.pricing}
                </Link>
                <Link
                  className="text-slate-700 hover:text-slate-900"
                  href="/contact"
                >
                  {t.footer.contact}
                </Link>
              </>
            )}
          </div>
        </div>

        <div className="mt-8 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-slate-600">
          <span>
            © {new Date().getFullYear()} {site.name}
          </span>
          <Link className="hover:underline" href="/impresszum">
            {lang === "en" ? "Site information" : "Impresszum"}
          </Link>
          <Link className="hover:underline" href="/adatkezeles">
            {lang === "en" ? "Privacy notice" : "Adatkezelés"}
          </Link>
        </div>
      </Container>
    </footer>
  );
}
