import { getLangFromCookies } from "@/components/lib/i18n";
import { localizedMetadata } from "@/components/lib/localized-metadata";
import { pageMetadata } from "@/components/lib/metadata";
import { Button } from "@/components/ui/Button";
import { Section } from "@/components/ui/Section";

const path = "/services/ceges-it";

export async function generateMetadata() {
  return localizedMetadata(pageMetadata(
    "Céges IT-támogatás havi órakerettel",
    "Havi 4, 8 vagy 16 óra tervezett távsegítségre és egyeztetett rendszerek karbantartására.",
    path,
  ), path);
}

export default async function BusinessITPage() {
  const en = (await getLangFromCookies()) === "en";
  const topics = en ? [
    ["A new colleague cannot access shared files", "I check the account and permissions with the person responsible, then verify access with the colleague."],
    ["Customers are seeing outdated information on your website", "I update the relevant pages and check how the changes appear on mobile and desktop."],
    ["An existing automation stopped sending notifications", "In the Business or Partner plan, I check the agreed workflow and can fix a simple setting within the allowance."],
  ] : [
    ["Az új kolléga nem éri el a közös fájlokat", "A felelőssel egyeztetve ellenőrzöm a fiókot és a jogosultságokat, majd a kollégával kipróbáljuk a hozzáférést."],
    ["Elavult információt látnak az ügyfeleid a weboldalon", "Frissítem az érintett oldalakat, és megnézem, hogyan jelenik meg a változás mobilon és asztali gépen."],
    ["Egy meglévő automatizmus nem küldi az értesítéseket", "A Business és a Partner csomagban ellenőrzöm az egyeztetett folyamatot, és a keretből javítom az egyszerű beállítási hibát."],
  ];

  return (
    <Section
      heading="h1"
      title={en ? "Monthly business IT support" : "Céges IT-támogatás havi órakerettel"}
      description={en ? "For small businesses with recurring IT tasks. We agree how many hours you need and what to prioritise." : "Kisvállalkozásoknak, ahol rendszeresen akad informatikai feladat. Közösen határozzuk meg az órakeretet és a feladatok sorrendjét."}
    >
      <h2 className="mb-4 text-2xl font-bold">
        {en ? "What problems can I help with?" : "Milyen problémákban segítek?"}
      </h2>
      <div className="grid gap-4 md:grid-cols-3">
        {topics.map(([title, detail]) => (
          <article key={title} className="rounded-2xl border border-slate-200 bg-white p-5">
            <h3 className="text-xl font-bold">{title}</h3>
            <p className="mt-2 leading-7 text-slate-600">{detail}</p>
          </article>
        ))}
      </div>
      <h2 className="mt-8 text-xl font-bold">{en ? "What we agree before starting" : "Miről egyeztetünk indulás előtt?"}</h2>
      <p className="mb-5 mt-2 max-w-3xl leading-7 text-slate-600">
        {en ? "We agree on the monthly fee, support hours, expected response times, extra work, unused hours and cancellation terms based on your needs." : "A feladataid alapján rögzítjük a havidíjat, a rendelkezésre állást, a várható válaszidőt, a kereten felüli feladatok díját, a fel nem használt órák kezelését és a lemondási feltételeket."}
      </p>
      <p className="mb-5 max-w-3xl leading-7 text-slate-600">
        {en
          ? "Monthly hours are for agreed systems and scheduled remote work. Time for setup, checks and planning comes from the same allowance. We quote new builds, migrations, on-site visits and emergency cover separately."
          : "A havi órakeret egyeztetett rendszerekre és tervezett távoli munkára szól. A beállítás, az ellenőrzés és az egyeztetés is ebből a keretből megy. Új fejlesztésre, költöztetésre, kiszállásra és sürgősségi ügyeletre külön ajánlatot adok."}
      </p>
      <div className="flex flex-wrap gap-3">
        <Button href="/#havi-orakeret">
          {en ? "Compare the 4, 8 and 16-hour monthly plans" : "A havi 4, 8 és 16 órás csomagok"}
        </Button>
        <Button href="/contact?topic=monthly-support" variant="ghost">
          {en ? "Discuss monthly support" : "Havi támogatásról egyeztetnék"}
        </Button>
      </div>
    </Section>
  );
}
