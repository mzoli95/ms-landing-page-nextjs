import { getLangFromCookies } from "@/components/lib/i18n";
import { site } from "@/components/lib/site";
import { Section } from "@/components/ui/Section";

export const metadata = {
  title: "Impresszum",
  alternates: { canonical: "/impresszum" },
};

export default async function SiteInformationPage() {
  const en = (await getLangFromCookies()) === "en";

  return (
    <Section heading="h1" title={en ? "Site information" : "Impresszum"}>
      <dl className="max-w-2xl space-y-4 rounded-xl border border-slate-200 bg-white p-6 text-slate-900">
        <div>
          <dt className="font-semibold">
            {en ? "Website name" : "A weboldal neve"}
          </dt>
          <dd>{site.name}</dd>
        </div>
        <div>
          <dt className="font-semibold">{en ? "Website" : "Weboldal"}</dt>
          <dd>
            <a className="break-all underline" href={site.url}>
              {site.url}
            </a>
          </dd>
        </div>
        <div>
          <dt className="font-semibold">
            {en ? "Contact email" : "Kapcsolattartási e-mail"}
          </dt>
          <dd>
            <a className="break-all underline" href={`mailto:${site.email}`}>
              {site.email}
            </a>
          </dd>
        </div>
      </dl>
    </Section>
  );
}
