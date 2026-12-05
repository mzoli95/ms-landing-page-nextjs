import { localizedMetadata } from "@/components/lib/localized-metadata";
import { pageMetadata } from "@/components/lib/metadata";
import { getLangFromCookies } from "@/components/lib/i18n";
import { editorial } from "@/components/lib/page-visuals";
import { Breadcrumbs } from "@/components/site/Breadcrumbs";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { EditorialImage } from "@/components/ui/EditorialImage";
import { Button } from "@/components/ui/Button";

const path = "/services/fejlesztes";

export default async function DevelopmentPage() {
  const lang = await getLangFromCookies();
  const en = lang === "en";
  const title = en
    ? "Websites and custom software"
    : "Weboldalak és egyedi szoftverek";

  return (
    <>
      <Container className="pt-6">
        <Breadcrumbs
          label={en ? "Breadcrumb" : "Oldal útvonala"}
          items={[
            { name: en ? "Home" : "Főoldal", href: "/" },
            { name: en ? "Services" : "Szolgáltatások", href: "/services" },
            { name: title, href: path },
          ]}
        />
      </Container>
      <Section
        heading="h1"
        title={title}
        className="!pt-7 sm:!pt-10"
        description={
          en
            ? "A website that helps visitors take the next step, or a business application that brings scattered work into one place."
            : "Weboldal, amelyről könnyű ajánlatot kérni vagy időpontot foglalni. Egyedi alkalmazás, amely egy helyre hozza a táblázatokban és e-mailekben szétszórt munkát."
        }
        visual={<EditorialImage src={editorial.development} />}
      >
        <div className="mb-6 flex flex-wrap gap-3">
          <Button href="/services/webfejlesztes">
            {en ? "Website services" : "Weboldalkészítés"}
          </Button>
          <Button href="/services/egyedi-fejlesztes" variant="ghost">
            {en ? "Custom development" : "Egyedi fejlesztés"}
          </Button>
        </div>
        <dl className="grid gap-4 md:grid-cols-2">
          {(en ? [
            ["Enquiries get lost in email", "A shared enquiry view can show who owns each request and when to follow up."],
            ["The same order is entered twice", "An integration can pass order data between the website and the system you already use."],
          ] : [
            ["Elvesznek a megkeresések az e-mailek között", "Közös nyilvántartásban látható, ki foglalkozik az adott kéréssel, és mikor kell válaszolni."],
            ["Ugyanazt a rendelést kétszer kell rögzíteni", "Egy összekötés átadhatja a rendelési adatokat a weboldal és a már használt rendszer között."],
          ]).map(([problem, solution]) => (
            <div key={problem} className="rounded-2xl border border-slate-200 bg-white p-5">
              <dt className="font-bold">{problem}</dt>
              <dd className="mt-2 leading-7 text-slate-600">{solution}</dd>
            </div>
          ))}
        </dl>
        <Button href="/contact?topic=development" className="mt-6">
          {en ? "Discuss my workflow" : "Elmondom, mi akad el"}
        </Button>
      </Section>
    </>
  );
}

export async function generateMetadata() {
  return localizedMetadata(
    pageMetadata(
      "Weboldalak és egyedi szoftverek",
      "Weboldal, webshop és egyedi üzleti alkalmazás Ságváron, Siófokon és környékükön, online országszerte.",
      path,
    ),
    path,
  );
}
