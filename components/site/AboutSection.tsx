"use client";

import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import type { Lang } from "@/components/lib/i18n";
import { getDictionary } from "@/components/lib/dictionary";

export function AboutSection({ lang = "hu" }: { lang?: Lang }) {
  const t = getDictionary(lang);
  const values = t.aboutSection.values;

  return (
    <div className="space-y-12">
      <div className="max-w-3xl space-y-4 text-base leading-7 text-slate-600">
        {t.aboutSection.intro.slice(0, 2).map((line) => (
          <p key={line}>{line}</p>
        ))}
      </div>

      <div>
        <h2 className="mb-6 text-2xl font-bold text-slate-900">
          {lang === "en"
            ? "What to expect when we work together"
            : "Mire számíthatsz, ha együtt dolgozunk?"}
        </h2>
        <div className="grid gap-5 md:grid-cols-2">
          {values.map((v) => (
            <Card key={v.title} className="p-6">
              <h3 className="text-base font-bold text-slate-900">{v.title}</h3>
              <p className="mt-2 text-sm leading-6 text-slate-600">{v.desc}</p>
            </Card>
          ))}
        </div>
      </div>

      <div className="rounded-2xl border border-slate-200 bg-slate-50 px-8 py-7">
        <p className="text-base font-semibold text-slate-900">
          {t.aboutSection.ctaTitle}
        </p>
        <p className="mt-1 text-sm text-slate-600">{t.aboutSection.ctaDesc}</p>
        <div className="mt-4 flex flex-wrap gap-3">
          <Button href="/contact">{t.aboutSection.ctaButton}</Button>
          <Button href="/portfolio" variant="ghost">
            {lang === "en" ? "See my projects" : "Megnézem a projektjeidet"}
          </Button>
        </div>
      </div>
    </div>
  );
}
