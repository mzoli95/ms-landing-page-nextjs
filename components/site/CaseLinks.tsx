import Link from "next/link";
import { getCases } from "@/components/lib/cases";
import type { Lang } from "@/components/lib/i18n";
import { getCaseScreen } from "@/components/lib/page-visuals";
import { EditorialImage } from "@/components/ui/EditorialImage";

export function CaseLinks({ lang }: { lang: Lang }) {
  return (
    <div className="grid gap-5 md:grid-cols-2">
      {getCases(lang).map((item) => {
        const screen = getCaseScreen(item.slug);
        return (
          <Link
            key={item.slug}
            href={`/usecases/${item.slug}`}
            className="group flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white transition-colors hover:border-blue-400"
          >
            {screen && (
              <EditorialImage
                src={screen.src}
                alt={screen[lang]}
                fit="contain"
                className="aspect-[2/1] rounded-none border-x-0 border-t-0"
              />
            )}
            <div className="flex flex-1 flex-col p-6 sm:p-7">
              <div className="text-xs font-bold tracking-wide text-slate-500 uppercase">
                <span>{item.category}</span>
              </div>
              <h2 className="mt-3 text-xl leading-tight font-bold tracking-tight text-slate-900">
                {item.title}
              </h2>
              <p className="mt-4 flex-1 text-sm leading-7 text-slate-600">
                {item.summary}
              </p>
              <div className="mt-7 flex items-center justify-between border-t border-slate-200 pt-5 text-sm font-semibold text-blue-700 dark:text-blue-300">
                <span>
                  {lang === "en" ? "Read the guide" : "Megnézem a megoldást"}
                </span>
              </div>
            </div>
          </Link>
        );
      })}
    </div>
  );
}
