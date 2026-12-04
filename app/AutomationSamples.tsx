"use client";

import { useState } from "react";
import {
  ArrowRight,
  FileSpreadsheet,
  Inbox,
  ChevronDown,
  ShieldCheck,
} from "lucide-react";
import { DocumentChatDemo } from "./DocumentChatDemo";
import { SupplierImportSample } from "./SupplierImportSample";

const examples = {
  hu: [
    [
      "Ajánlatkérés hiányos adatokkal",
      "Jövő hónapra kérnék ajánlatot az irodánkban a Wi-Fi rendbetételére. Meg tudjátok mondani, mennyi lenne?",
      "Ajánlatkérés · Helyszín és eszközszám hiányzik",
      "Rögzítsd a kérést ajánlatkérésként. Kérd be a helyszínt, a problémás helyiségeket és a csatlakozó eszközök számát.",
      "Minta ajánlatadási útmutató · Hálózat",
      "A munkadíj a helyszíntől, a lefedendő területtől és a párhuzamosan használt eszközök számától függ.",
      "Köszönöm a megkeresést! Megírod, melyik településen van az iroda, melyik helyiségekben gyenge a Wi-Fi, és hány eszköz csatlakozik egyszerre? Ezek alapján javasolok következő lépést.",
    ],
    [
      "Csereigény",
      "A T-2048 rendelésben a kék tok helyett feketét kaptam. Kicserélnétek?",
      "T-2048 · Eltérő termék",
      "Indíts csereügyet, és ellenőrizd a kék tok készletét.",
      "Cserefolyamat · Tévesen kiküldött termék",
      "Ellenőrizd a rendelt és a kiküldött termék cikkszámát, majd a készletet, mielőtt cserét ígérsz.",
      "Sajnálom, hogy eltért a kapott tok színe. Ellenőrzöm a T-2048 rendelést és a kék tok elérhetőségét, majd jelentkezem a csere részleteivel.",
    ],
    [
      "Számlamásolat",
      "A T-3195 rendelésről számlamásolatot szeretnék. El tudjátok küldeni erre az új címre?",
      "T-3195 · Számlázás",
      "Az új e-mail-cím miatt kérj azonosítást.",
      "Számlázási útmutató · Címváltozás",
      "Új e-mail-címre az ügyfél azonosítása után küldhető számlamásolat.",
      "Segítek a T-3195 számlamásolatával. Kérlek, írj a rendeléshez használt címedről, hogy ellenőrizhessem a kérést.",
    ],
    [
      "Hiányzó adatok",
      "Még mindig nem érkezett meg a csomagom. Megnéznétek?",
      "Kiszállítás · Hiányzik a rendelésszám",
      "Kérd be a rendelésszámot a státusz lekérdezéséhez.",
      "Szállítási útmutató · Csomagkeresés",
      "A küldemény állapotát a rendelésszám alapján lehet visszakeresni.",
      "Kérlek, küldd el a visszaigazolásban szereplő rendelésszámot, hogy utánanézhessek a csomagodnak.",
    ],
  ],
  en: [
    [
      "Quote request with missing details",
      "Could you quote for fixing our office Wi-Fi next month? How much would it cost?",
      "Quote request · Location and device count missing",
      "Log the enquiry as a quote request. Ask for the location, affected rooms and how many devices connect at once.",
      "Sample quoting guide · Networks",
      "Labour costs depend on the location, the area to cover and the number of devices using the network at the same time.",
      "Thanks for getting in touch. Could you share the office location, the rooms with weak Wi-Fi and how many devices connect at once? I can then suggest the next step.",
    ],
    [
      "Product exchange",
      "I received a black case instead of the blue one in order T-2048. Can you exchange it?",
      "T-2048 · Wrong item",
      "Open an exchange case and check stock for the blue case.",
      "Exchange guide · Wrong item",
      "Verify the ordered and shipped SKUs and check stock before promising an exchange.",
      "Sorry about the mix-up. I’ll check order T-2048 and stock for the blue case, then get back to you about the exchange.",
    ],
    [
      "Invoice copy",
      "Could you send a copy of the invoice for order T-3195 to this new email address?",
      "T-3195 · Billing",
      "Verify the customer before using the new address.",
      "Billing guide · Address changes",
      "Verify the customer before sending an invoice copy to a new email address.",
      "I can help with the invoice for T-3195. Please contact us from the address used for the order so I can verify the request.",
    ],
    [
      "Missing details",
      "My package still hasn’t arrived. Can you look into it?",
      "Delivery · Missing order number",
      "Ask for the order number before looking up the status.",
      "Shipping guide · Tracking",
      "An order number is required to look up a shipment.",
      "Please send the order number from your confirmation so I can check where your package is.",
    ],
  ],
};

export function AutomationSamples({
  en,
  heading: Heading = "h3",
}: {
  en: boolean;
  heading?: "h2" | "h3";
}) {
  const [mode, setMode] = useState<"email" | "import">("email");
  const [selected, setSelected] = useState(0);
  const [opened, setOpened] = useState(false);
  const [approved, setApproved] = useState(false);
  const samples = examples[en ? "en" : "hu"];
  const [, message, details, task, source, passage, reply] = samples[selected];
  const choice =
    "rounded-xl border border-slate-200 bg-white px-3 py-2 text-left text-sm font-semibold text-slate-900 hover:border-current aria-pressed:border-current aria-pressed:text-blue-700 dark:aria-pressed:text-blue-300";

  return (
    <div data-landing-reveal className="mx-auto mb-8 max-w-4xl">
      <Heading className="mb-4 text-2xl font-bold text-slate-900">
        {en ? "Sample solutions to try" : "Kipróbálható mintamegoldások"}
      </Heading>
      <DocumentChatDemo en={en} />
      <details className="group mt-3 overflow-hidden rounded-xl border border-slate-200 bg-white">
        <summary className="flex min-h-11 cursor-pointer list-none items-center gap-2 px-4 py-2 text-sm font-semibold text-slate-900 marker:hidden sm:px-6">
          <ChevronDown
            className="size-4 shrink-0 group-open:rotate-180"
            aria-hidden="true"
          />
          {en ? "More sample solutions" : "További mintamegoldások"}
        </summary>
        <div className="grid bg-slate-50 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)]">
          <div className="min-w-0 p-5 sm:p-8">
            <h3 className="text-xl font-bold">
              {en ? "Try a workflow" : "Próbálj ki egy munkafolyamatot"}
            </h3>
            <div className="mt-4 flex flex-wrap gap-2">
              <button
                type="button"
                className={choice}
                aria-pressed={mode === "email"}
                onClick={() => setMode("email")}
              >
                <Inbox className="mr-2 inline size-4" aria-hidden="true" />
                {en ? "AI email assistant" : "AI e-mail asszisztens"}
              </button>
              <button
                type="button"
                className={choice}
                aria-pressed={mode === "import"}
                onClick={() => setMode("import")}
              >
                <FileSpreadsheet
                  className="mr-2 inline size-4"
                  aria-hidden="true"
                />
                {en ? "Excel import" : "Excel-import"}
              </button>
            </div>
            {mode === "import" ? (
              <p className="mt-5 text-sm leading-6 text-slate-600">
                {en
                  ? "Clean up a supplier price list and download the webshop import."
                  : "Tisztíts meg egy beszállítói árlistát, majd töltsd le a webshophoz előkészített importfájlt."}
              </p>
            ) : (
              <>
                <p className="mt-5 text-sm leading-6 text-slate-600">
                  {en
                    ? "See how an incoming email can become a task and a reply draft with an internal policy attached. This interactive demo uses prepared examples."
                    : "Nézd meg, hogyan lesz egy beérkező levélből feladat és választervezet, belső útmutatóval alátámasztva. A demó előkészített mintákkal működik."}
                </p>
                <div className="mt-5 flex flex-wrap gap-2">
                  {samples.map(([label], index) => (
                    <button
                      key={label}
                      type="button"
                      className={choice}
                      aria-pressed={selected === index}
                      onClick={() => {
                        setSelected(index);
                        setOpened(false);
                        setApproved(false);
                      }}
                    >
                      {label}
                    </button>
                  ))}
                </div>
                <blockquote className="mt-4 rounded-xl border border-slate-200 bg-white p-4 text-sm leading-6">
                  {message}
                </blockquote>
                <button
                  type="button"
                  aria-expanded={opened}
                  aria-controls="email-assistant-result"
                  onClick={() => setOpened(!opened)}
                  className="mt-4 inline-flex min-h-11 items-center gap-2 rounded-xl bg-[#355a72] px-4 py-2 text-sm font-semibold text-white hover:bg-[#29495e] dark:bg-[#a9c5d5] dark:text-[#132635]"
                >
                  <ArrowRight className="size-4" aria-hidden="true" />
                  {opened
                    ? en
                      ? "Hide analysis"
                      : "Elemzés bezárása"
                    : en
                      ? "Open analysis"
                      : "Elemzés megnyitása"}
                </button>
              </>
            )}
          </div>
          {mode === "import" ? (
            <div className="min-w-0 p-3 sm:p-5">
              <SupplierImportSample en={en} />
            </div>
          ) : (
            <div
              id="email-assistant-result"
              aria-live="polite"
              className="min-w-0 space-y-3 p-5 text-slate-900 sm:p-8"
            >
              <h4 className="flex items-center gap-2 text-lg font-bold">
                <ShieldCheck
                  className="size-5 text-blue-700 dark:text-blue-300"
                  aria-hidden="true"
                />
                {en ? "Review workspace" : "Ügyintézői jóváhagyás"}
              </h4>
              {opened ? (
                <div className="mt-4 space-y-3">
                  <div className="rounded-xl border border-slate-200 bg-white p-4">
                    <p className="text-sm font-bold text-slate-900">
                      {details}
                    </p>
                    <p className="mt-1 text-sm leading-6">{task}</p>
                  </div>
                  <details className="rounded-xl border border-slate-200 bg-white px-4 text-sm">
                    <summary className="min-h-11 cursor-pointer py-3 font-semibold">
                      {source}
                    </summary>
                    <p className="pb-3 leading-6 text-slate-600">{passage}</p>
                  </details>
                  <div className="rounded-xl border border-slate-200 bg-white p-4">
                    <p className="text-sm font-bold text-slate-900">
                      {en ? "Reply draft" : "Választervezet"}
                    </p>
                    <p className="mt-1 text-sm leading-6">{reply}</p>
                    <button
                      type="button"
                      aria-pressed={approved}
                      onClick={() => setApproved(!approved)}
                      className="mt-3 min-h-11 rounded-lg bg-[#c4dbe6] px-3 text-sm font-bold text-[#132635]"
                    >
                      {approved
                        ? en
                          ? "Undo approval"
                          : "Jóváhagyás visszavonása"
                        : en
                          ? "Approve in demo"
                          : "Jóváhagyás a demóban"}
                    </button>
                    {approved && (
                      <p role="status" className="mt-2 text-sm text-slate-900">
                        {en
                          ? "Approved locally. No email was sent."
                          : "Helyben jóváhagyva. A demó nem küld e-mailt."}
                      </p>
                    )}
                  </div>
                </div>
              ) : (
                <p className="mt-3 text-sm leading-6 text-slate-600">
                  {en
                    ? "Open the analysis to review the next step, the source and the draft reply."
                    : "Nyisd meg az elemzést a javasolt teendő, a mintaforrás és a választervezet megtekintéséhez."}
                </p>
              )}
            </div>
          )}
        </div>
      </details>
    </div>
  );
}
