import type { Lang } from "../lib/i18n";
import { site, flags } from "../lib/site";
import { getServices } from "../lib/services";

export function JsonLd({ lang }: { lang: Lang }) {
  const en = lang === "en";
  const services = getServices(lang);
  const areaServed = [
    { "@type": "Place", name: "Ságvár" },
    { "@type": "City", name: "Siófok" },
    {
      "@type": "AdministrativeArea",
      name: en ? "Somogy county" : "Somogy vármegye",
    },
    { "@type": "Country", name: en ? "Hungary" : "Magyarország" },
  ];
  const description = en
    ? "Custom software, websites, automation and PC support in Ságvár and the Siófok area. On-site within 60 km of Siófok by road. Remote help across Hungary. Based in Ságvár."
    : "Egyedi szoftver, weboldal, automatizálás és PC-s segítség Ságváron, Siófokon és környékükön. Kiszállás Siófoktól közúton 60 km-ig. Távsegítség országszerte. A Molnár Systems Ságváron működik.";
  const data = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": site.url + "#org",
        name: site.name,
        url: site.url,
        logo: site.url + "/icon-512.png",
        image: `${site.url}/social/share-${lang}-v10.png`,
        email: site.email,
        ...(flags.showPhone ? { telephone: site.phone } : {}),
        areaServed,
        description,
        knowsAbout: services.map(({ title }) => title),
      },
      {
        "@type": "WebSite",
        "@id": site.url + "#website",
        url: site.url,
        name: site.name,
        inLanguage: lang,
        publisher: { "@id": site.url + "#org" },
      },
      {
        "@type": "Service",
        "@id": site.url + "#service",
        name: site.name,
        url: site.url,
        image: `${site.url}/social/share-${lang}-v10.png`,
        email: site.email,
        ...(flags.showPhone ? { telephone: site.phone } : {}),
        description,
        provider: { "@id": site.url + "#org" },
        areaServed,
        serviceType: services.map(({ title }) => title),
        hasOfferCatalog: {
          "@type": "OfferCatalog",
          name: en
            ? "Software and PC services"
            : "Szoftveres és PC-s szolgáltatások",
          itemListElement: services.map(({ slug, title, summary }) => ({
            "@type": "Offer",
            itemOffered: {
              "@type": "Service",
              "@id": `${site.url}/services/${slug}#service`,
              name: title,
              description: summary,
              url: `${site.url}/services/${slug}`,
              provider: { "@id": `${site.url}#org` },
            },
          })),
        },
      },
    ],
  };
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(data).replace(/</g, "\\u003c"),
      }}
    />
  );
}
