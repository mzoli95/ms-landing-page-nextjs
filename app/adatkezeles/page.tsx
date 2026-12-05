import { getLangFromCookies } from "@/components/lib/i18n";
import { site } from "@/components/lib/site";
import { Section } from "@/components/ui/Section";

export const metadata = {
  title: "Kapcsolatfelvételi adatkezelés",
  alternates: { canonical: "/adatkezeles" },
};

export default async function EnquiryPrivacyPage() {
  const en = (await getLangFromCookies()) === "en";
  const topics = en
    ? [
        [
          "Data and purpose",
          "When you use the contact form, your name, email address, selected topic if provided and message are sent to the contact mailbox. When you email directly, the mailbox receives your sender details, message and any attachments you send. These details are used to handle your enquiry and reply.",
        ],
        [
          "Legal basis",
          "If you request a quote or ask us to take steps before entering into a contract with you, the basis is Article 6(1)(b) GDPR. For other enquiries, the basis is the legitimate interest in receiving and responding to correspondence under Article 6(1)(f) GDPR.",
        ],
        [
          "Delivery and retention",
          "The form sends the message by email. The website does not create an account or record the enquiry in a customer database. The web hosting and email services are involved in forwarding and handling the message. Correspondence can be held in the mailbox while needed to handle the enquiry and related follow-up, or for longer where a separate obligation requires it.",
        ],
        [
          "Your rights",
          "You can request access, rectification, erasure or restriction. Where applicable, you can object to processing based on legitimate interests or request data portability. You can also lodge a complaint with a data protection authority. In Hungary this is the NAIH.",
        ],
      ]
    : [
        [
          "Kezelt adatok és cél",
          "Az űrlap a nevet, az e-mail-címet, az esetleg megadott témát és az üzenetet továbbítja a kapcsolati postafiókba. Közvetlen e-mailnél a küldő adatai, az üzenet és az esetleges csatolmány érkezik meg. Ezeket a megkeresés kezeléséhez és megválaszolásához használjuk.",
        ],
        [
          "Jogalap",
          "Ha saját nevedben ajánlatot kérsz vagy szerződéskötést megelőző lépést kezdeményezel, a jogalap a GDPR 6. cikk (1) bekezdés b) pontja. Egyéb megkeresésnél a megkeresések fogadásához és megválaszolásához fűződő jogos érdek a jogalap a GDPR 6. cikk (1) bekezdés f) pontja szerint.",
        ],
        [
          "Továbbítás és megőrzés",
          "Az űrlap e-mailben továbbítja az üzenetet. A weboldal nem hoz létre felhasználói fiókot és nem menti az üzenetet ügyféladatbázisba. A továbbításban és az üzenet kezelésében a tárhely- és levelezési szolgáltatás működik közre. A levelezés addig maradhat a postafiókban, amíg a megkereséshez és a kapcsolódó egyeztetéshez szükséges, illetve tovább, ha külön kötelezettség írja elő.",
        ],
        [
          "Az érintettek jogai",
          "Kérheted az adataidhoz való hozzáférést, az adatok helyesbítését, törlését vagy a kezelés korlátozását. Az alkalmazandó feltételek mellett tiltakozhatsz a jogos érdeken alapuló kezelés ellen, illetve kérheted az adathordozhatóságot. Panaszt is tehetsz az adatvédelmi hatóságnál, Magyarországon a NAIH-nál.",
        ],
      ];

  return (
    <Section
      heading="h1"
      title={
        en ? "Privacy notice for enquiries" : "Kapcsolatfelvételi adatkezelés"
      }
    >
      <div className="max-w-3xl space-y-6 rounded-xl border border-slate-200 bg-white p-6 sm:p-8">
        {topics.map(([title, description]) => (
          <section key={title}>
            <h2 className="font-bold text-slate-900">{title}</h2>
            <p className="mt-2 leading-7 text-slate-600">{description}</p>
          </section>
        ))}
        <p className="flex flex-wrap gap-x-5 gap-y-2 text-sm text-slate-700">
          <a className="break-all underline" href={`mailto:${site.email}`}>
            {site.email}
          </a>
          <a className="underline" href="https://www.naih.hu/">
            {en ? "Hungarian data protection authority" : "NAIH honlapja"}
          </a>
        </p>
      </div>
    </Section>
  );
}
