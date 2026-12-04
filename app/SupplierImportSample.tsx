"use client";

import { useState } from "react";
import { Download, Sheet } from "lucide-react";
import source from "./supplier-sample.json";

const categories: Record<string, string> = {
  kábel: "cables",
  "usb kábel": "cables",
  "usb hub": "usb-hubs",
};

function prepareImport(markup: number) {
  const seen = new Set<string>();
  const rows = [];
  const issues = [];

  for (const [index, item] of source.entries()) {
    const sku = item.sku
      .trim()
      .toUpperCase()
      .replace(/[\s_-]+/g, "-");
    const costText = item.cost.replace(/\s|Ft/gi, "");
    const normalizedCost = costText
      .replace(/\.(?=\d{3}(?:[.,]|$))/g, "")
      .replace(",", ".");
    const cost = Number(normalizedCost);
    const category = categories[item.category.trim().toLowerCase()];
    const stockText = item.stock.replace(/\s|db/gi, "");
    const stock = Number(stockText);
    const duplicate = seen.has(sku);
    seen.add(sku);
    if (duplicate) {
      issues.push({ row: index + 2, sku, reason: "duplicate" as const });
    } else if (
      !category ||
      !/^\d+(?:\.\d{1,2})?$/.test(normalizedCost) ||
      !/^\d+$/.test(stockText) ||
      cost <= 0
    ) {
      issues.push({ row: index + 2, sku, reason: "invalid" as const });
    } else {
      rows.push({
        sku,
        category,
        price:
          Math.ceil((Math.round(cost * 100) * (100 + markup)) / 100000) * 10,
        stock,
      });
    }
  }
  return { rows, issues };
}

function downloadImport(rows: ReturnType<typeof prepareImport>["rows"]) {
  const csv = [
    "sku,category_slug,price_huf,stock",
    ...rows.map(({ sku, category, price, stock }) =>
      [sku, category, price, stock].join(","),
    ),
  ].join("\r\n");
  const url = URL.createObjectURL(
    new Blob([csv], { type: "text/csv;charset=utf-8" }),
  );
  const link = document.createElement("a");
  link.href = url;
  link.download = "webshop-import-minta.csv";
  link.click();
  window.setTimeout(() => URL.revokeObjectURL(url), 1000);
}

const action =
  "primary-action inline-flex min-h-11 items-center justify-center rounded-xl bg-blue-700 px-4 py-2 text-sm font-bold text-white transition-colors hover:bg-blue-800 dark:bg-blue-300 dark:hover:bg-blue-200";
const textAction =
  "inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-blue-700 underline underline-offset-4 dark:text-blue-300";

export function SupplierImportSample({ en }: { en: boolean }) {
  const [markup, setMarkup] = useState(30);
  const [result, setResult] = useState<ReturnType<typeof prepareImport> | null>(
    null,
  );
  const formatPrice = new Intl.NumberFormat(en ? "en-GB" : "hu-HU");

  return (
    <article
      data-landing-reveal
      className="min-w-0 rounded-2xl border border-slate-200 bg-white p-5 sm:p-6"
    >
      <h3 className="flex items-center gap-2.5 text-xl font-bold">
        <Sheet
          aria-hidden="true"
          className="shrink-0 size-5 text-blue-700 dark:text-blue-300"
        />
        <span>
          {en
            ? "From a supplier price list to a shop import"
            : "Beszállítói árlistából webshopimport"}
        </span>
      </h3>
      <p className="mt-2 text-sm leading-6 text-slate-600">
        {en
          ? "Standardise SKUs, map categories and use a markup rule to create the import price. Rows with errors stay out of the export."
          : "Egységesítjük a cikkszámokat és kategóriákat, majd a felár alapján kiszámoljuk az importárat. A hibás sorok kimaradnak az exportból."}
      </p>
      <div className="mt-4 overflow-x-auto rounded-xl border border-slate-200">
        <table className="w-full text-left text-sm">
          <caption className="sr-only">
            {en ? "Original supplier rows" : "Eredeti beszállítói sorok"}
          </caption>
          <thead className="bg-blue-50 text-slate-900 dark:bg-blue-950">
            <tr>
              <th scope="col" className="px-2.5 py-2">
                {en ? "Supplier SKU" : "Beszállítói cikkszám"}
              </th>
              <th scope="col" className="px-2.5 py-2">
                {en ? "Category" : "Kategória"}
              </th>
              <th scope="col" className="px-2.5 py-2 text-right">
                {en ? "Cost" : "Beszerzési ár"}
              </th>
            </tr>
          </thead>
          <tbody>
            {source.map((item, index) => (
              <tr
                key={index}
                className="border-t border-slate-200 text-slate-600"
              >
                <td className="px-2.5 py-2 font-mono">{item.sku.trim()}</td>
                <td className="px-2.5 py-2">{item.category}</td>
                <td className="px-2.5 py-2 text-right">{item.cost}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <div className="mt-4 flex flex-wrap items-end gap-3">
        <label className="grid gap-1 text-sm font-semibold text-slate-900">
          {en ? "Markup" : "Felár"}
          <select
            value={markup}
            onChange={(event) => {
              const value = Number(event.target.value);
              setMarkup(value);
              if (result) setResult(prepareImport(value));
            }}
            className="min-h-11 rounded-xl border border-slate-200 bg-white px-3 text-slate-900"
          >
            {[20, 30, 40].map((value) => (
              <option key={value} value={value}>
                {value}%
              </option>
            ))}
          </select>
        </label>
        <button
          type="button"
          className={action}
          onClick={() => setResult(prepareImport(markup))}
        >
          {en ? "Prepare import" : "Import előkészítése"}
        </button>
        <a
          download
          href="/samples/beszallito-minta.xlsx"
          className={textAction}
        >
          <Download className="size-4" aria-hidden="true" />
          {en ? "Sample Excel" : "Minta Excel"}
        </a>
      </div>
      <div aria-live="polite">
        {result && (
          <div className="mt-4 rounded-xl border border-slate-200 bg-slate-50 p-3 sm:p-4">
            <p className="font-bold text-slate-900">
              {en ? "Preview · ready to export" : "Importálható tételek"}
            </p>
            <p className="mt-1 text-xs text-slate-600">
              {en
                ? "Prices are rounded up to HUF 10."
                : "Az importárakat 10 Ft-ra kerekítjük felfelé."}
            </p>
            <ul className="mt-2 divide-y divide-slate-200 text-sm text-slate-900">
              {result.rows.map(({ sku, category, price, stock }) => (
                <li
                  key={sku}
                  className="flex flex-wrap justify-between gap-x-3 py-2"
                >
                  <span>
                    <strong>{sku}</strong> · {category} · {stock}{" "}
                    {en ? "pcs" : "db"}
                  </span>
                  <strong className="tabular-nums">
                    {formatPrice.format(price)} {en ? "HUF" : "Ft"}
                  </strong>
                </li>
              ))}
            </ul>
            <p className="mt-2 text-sm font-bold text-slate-900">
              {en ? "Review before importing" : "Ellenőrizendő sorok"}
            </p>
            <ul className="mt-1 list-disc space-y-1 pl-4 text-sm leading-6 text-slate-600">
              {result.issues.map(({ row, sku, reason }) => (
                <li key={row}>
                  {row}. · {sku}:{" "}
                  {reason === "duplicate"
                    ? en
                      ? "duplicate SKU with a different price"
                      : "ismétlődő cikkszám eltérő árral"
                    : en
                      ? "missing numeric price or unmapped category"
                      : "hibás ár vagy nem megfeleltetett kategória"}
                  .
                </li>
              ))}
            </ul>
            <button
              type="button"
              className={textAction}
              onClick={() => downloadImport(result.rows)}
            >
              <Download className="size-4" aria-hidden="true" />
              {en ? "Download import CSV" : "Import CSV letöltése"}
            </button>
          </div>
        )}
      </div>
    </article>
  );
}
