import { localizedMetadata } from "@/components/lib/localized-metadata";
import { pageMetadata } from "@/components/lib/metadata";
import { getLangFromCookies } from "@/components/lib/i18n";
import { editorial } from "@/components/lib/page-visuals";
import { ServicesPreview } from "@/components/site/ServicesPreview";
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
        <ServicesPreview lang={lang} />
      </Section>
    </>
  );
}

export async function generateMetadata() {
  return localizedMetadata(
    pageMetadata(
      "Weboldalak és egyedi szoftverek",
      "Weboldal, webshop és egyedi üzleti alkalmazás Ságvár és Siófok térségében, online országszerte.",
      path,
    ),
    path,
  );
}
