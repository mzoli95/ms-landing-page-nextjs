import Link from "next/link";
import { getLangFromCookies } from "@/components/lib/i18n";
import { localizedMetadata } from "@/components/lib/localized-metadata";
import { pageMetadata } from "@/components/lib/metadata";
import { FAQ, getFaqGroups } from "@/components/site/FAQ";
import { Section } from "@/components/ui/Section";
import { EditorialImage } from "@/components/ui/EditorialImage";
import { editorial } from "@/components/lib/page-visuals";

export default async function FaqPage() {
  const lang = await getLangFromCookies();
  const en = lang === "en";
  const groups = getFaqGroups(lang);

  return (
    <Section
      heading="h1"
      tone="slate"
      eyebrow={en ? "Help centre" : "Molnár Systems ügyféltájékoztató"}
      title={en ? "Frequently asked questions" : "Gyakori kérdések"}
      visual={
        <EditorialImage src={editorial.contact} className="aspect-[2.4/1]" />
      }
      description={
        en
          ? "Find answers about pricing, PC service, development and monthly support."
          : "Válaszok az árakról, a PC-szervizről, a fejlesztésről és a havi órakeretről."
      }
    >
      <div className="grid items-start gap-8 md:grid-cols-[15rem_minmax(0,1fr)]">
        <nav
          aria-label={en ? "Question categories" : "Kérdéskategóriák"}
          className="grid gap-1 rounded-2xl border border-slate-200 bg-slate-50 p-3 md:sticky md:top-24"
        >
          {groups.map(({ id, title }) => (
            <a
              key={id}
              href={`#${id}`}
              className="rounded-lg px-3 py-3 text-sm font-semibold text-slate-900 hover:bg-white hover:underline"
            >
              {title}
            </a>
          ))}
        </nav>
        <div className="space-y-10">
          {groups.map(({ id, title, items }) => (
            <section
              id={id}
              key={id}
              aria-labelledby={`${id}-title`}
              className="scroll-mt-24"
            >
              <h2
                id={`${id}-title`}
                className="mb-4 text-2xl font-bold text-slate-900"
              >
                {title}
              </h2>
              <FAQ items={items} />
            </section>
          ))}
          <div className="rounded-2xl border border-slate-200 bg-slate-50 p-6">
            <h2 className="text-xl font-bold text-slate-900">
              {en ? "Have another question?" : "Maradt kérdésed?"}
            </h2>
            <Link
              href="/contact"
              className="mt-2 inline-flex min-h-11 items-center font-semibold text-blue-700 underline dark:text-blue-300"
            >
              {en ? "Send me a message" : "Írj nekem"}
            </Link>
          </div>
        </div>
      </div>
    </Section>
  );
}

export async function generateMetadata() {
  return localizedMetadata(
    pageMetadata(
      "Gyakori kérdések",
      "Válaszok az árakról, kiszállásról, fejlesztésről és havi IT-támogatásról.",
      "/gyik",
    ),
    "/gyik",
  );
}
