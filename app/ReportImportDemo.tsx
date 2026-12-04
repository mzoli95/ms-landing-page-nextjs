"use client";

import { useState } from "react";

const orders = [
  { id: "R-101", amount: 12500 },
  { id: "R-102", amount: 18000 },
  { id: "R-103", amount: 22000 },
];
const payments = ["R-101", "R-102"];
const cleanRefund = { id: "V-14", orderId: "R-102", amount: 3500 };

function calculateReport(includeDuplicate: boolean) {
  const refunds = includeDuplicate ? [cleanRefund, cleanRefund] : [cleanRefund];
  const paidOrders = orders.filter(({ id }) => payments.includes(id));
  const paidIds = new Set(paidOrders.map(({ id }) => id));
  const uniqueRefunds = [
    ...new Map(refunds.map((refund) => [refund.id, refund])).values(),
  ];
  const totalPaid = paidOrders.reduce((sum, { amount }) => sum + amount, 0);
  const netReceived =
    totalPaid -
    uniqueRefunds
      .filter(({ orderId }) => paidIds.has(orderId))
      .reduce((sum, { amount }) => sum + amount, 0);

  return {
    netReceived,
    duplicateCount: refunds.length - uniqueRefunds.length,
    missingPayment: orders.find(({ id }) => !paidIds.has(id)),
  };
}

export function ReportImportDemo({ en }: { en: boolean }) {
  const [includeDuplicate, setIncludeDuplicate] = useState(true);
  const [result, setResult] = useState<ReturnType<
    typeof calculateReport
  > | null>(null);
  const money = new Intl.NumberFormat(en ? "en-GB" : "hu-HU", {
    style: "currency",
    currency: "HUF",
    maximumFractionDigits: 0,
  });

  return (
    <div className="grid gap-4 rounded-2xl bg-[#12232d] p-4 text-white sm:p-7 lg:grid-cols-2">
      <div>
        <p className="text-sm font-bold text-[#a9c5d5]">
          {en
            ? "Interactive demo · Sample data"
            : "Kipróbálható demó · Mintaadatok"}
        </p>
        <h4 className="mt-2 text-xl font-bold">
          {en ? "Run the report check" : "Futtasd le a riport ellenőrzését"}
        </h4>
        <ul className="mt-4 flex flex-wrap gap-2 text-sm text-[#ddebf2]">
          {[
            en ? "Orders · 3" : "Rendelések · 3",
            en ? "Payments · 2" : "Fizetések · 2",
            en
              ? `Refunds · ${includeDuplicate ? 2 : 1}`
              : `Visszatérítés · ${includeDuplicate ? 2 : 1}`,
          ].map((label) => (
            <li
              className="min-w-0 rounded-lg bg-white/10 px-2 py-2 [overflow-wrap:anywhere] sm:px-3"
              key={label}
            >
              {label}
            </li>
          ))}
        </ul>
        <label className="mt-3 flex min-h-11 cursor-pointer items-center gap-3 text-sm text-[#e2e8f0]">
          <input
            type="checkbox"
            checked={includeDuplicate}
            className="size-4 accent-[#a9c5d5]"
            onChange={(event) => {
              setIncludeDuplicate(event.target.checked);
              setResult(null);
            }}
          />
          {en
            ? "Include a duplicate refund"
            : "Legyen egy duplikált visszatérítés"}
        </label>
        <button
          type="button"
          onClick={() => setResult(calculateReport(includeDuplicate))}
          className="mt-2 inline-flex min-h-11 items-center rounded-xl bg-[#a9c5d5] px-4 py-2 text-sm font-bold text-[#132635] hover:bg-[#c1d8e5]"
        >
          {en ? "Check sample data" : "Mintaadatok ellenőrzése"}
        </button>
      </div>
      <div
        aria-live="polite"
        className="min-w-0 rounded-xl border border-white/15 bg-[#172e39] p-4 sm:p-5"
      >
        <h5 className="font-bold">
          {en ? "Report and next actions" : "Riport és teendők"}
        </h5>
        {result ? (
          <div className="mt-3 text-sm leading-6 text-[#e2e8f0]">
            <p>
              {en
                ? "Payments received after refunds"
                : "Beérkezett összeg a visszatérítések után"}{" "}
              <strong data-demo-total className="block text-xl tabular-nums">
                {money.format(result.netReceived)}
              </strong>
            </p>
            <ul className="mt-3 list-disc space-y-2 pl-4">
              <li>
                {result.duplicateCount
                  ? en
                    ? "Refund V-14 appears twice. It was counted once. Check that the source file contains the same transaction twice."
                    : "A V-14-es visszatérítés kétszer szerepel. A riport egyszer számolja. Nézd meg, valóban ismétlődik-e a forrásfájlban."
                  : en
                    ? "No duplicate refund was found."
                    : "A mintában nincs duplikált visszatérítés."}
              </li>
              {result.missingPayment && (
                <li>
                  {en
                    ? `Order ${result.missingPayment.id} has no matching payment. Confirm its status before closing the report.`
                    : `A(z) ${result.missingPayment.id} rendeléshez nincs párosított fizetés. A riport lezárása előtt ellenőrizd a fizetés állapotát.`}
                </li>
              )}
            </ul>
          </div>
        ) : (
          <p className="mt-3 text-sm leading-6 text-[#cbd5e1]">
            {en
              ? "Run the check to see which rows need attention and how much was actually received."
              : "Futtasd az ellenőrzést. Itt jelenik meg, mely sorokat kell átnézni, és mennyi pénz érkezett be."}
          </p>
        )}
      </div>
    </div>
  );
}
