const VAT_PERCENT = 27;
export type PriceBasis = "net" | "net-and-gross";
const amount = String.raw`\d{1,3}(?:[ ,\u00a0\u202f]\d{3})+|\d+`;
const range = String.raw`(?:${amount})(?:[–-](?:${amount}))?`;
const pricePattern = new RegExp(
  String.raw`(?:\bHUF\s+(?<prefix>${range})|(?<suffix>${range})\s+(?:Ft|HUF))(?<unit>\s*\/\s*(?:hó|óra|km|csomag|alkalom|month|hour|package|session)(?![\p{L}]))?(?<starting>-tól)?`,
  "gu",
);

export function formatForints(value: number, en: boolean): string {
  const formatted = new Intl.NumberFormat(en ? "en-GB" : "hu-HU", {
    maximumFractionDigits: 2,
    useGrouping: "always",
  }).format(value);
  return en ? `${formatted} HUF` : `${formatted} Ft`;
}

function formatPriceRange(values: number[], factor: number, en: boolean): string {
  const formatted = values.map((value) => formatForints(value * factor / 100, en));
  if (formatted.length === 2) {
    formatted[0] = formatted[0].replace(/ (?:Ft|HUF)$/, "");
  }
  return formatted.join("–");
}

export function netPriceNote(en: boolean): string {
  return en ? "* Starred prices exclude VAT." : "* A csillaggal jelölt árak nettó összegek.";
}

export function formatGrossForints(net: number, en: boolean): string {
  return formatForints(net * (100 + VAT_PERCENT) / 100, en);
}

export function withVat(text: string, en: boolean, separate = false, basis?: PriceBasis): string {
  return text.replace(pricePattern, (match: string, prefix: string | undefined, suffix: string | undefined, unit: string | undefined, starting: string | undefined) => {
    const net = `${en ? "net" : "nettó"} ${match}`;
    if (basis === "net") return net;

    const values = (prefix ?? suffix ?? "").split(/[–-]/).map((value) => Number(value.replace(/[^\d]/g, "")));
    const ending = (unit ?? "") + (starting ?? "");
    const gross = formatPriceRange(values, 100 + VAT_PERCENT, en) + ending;
    const grossLabel = `${en ? "Gross" : "Bruttó"}: ${gross}`;
    if (basis === "net-and-gross") return separate ? `${net}\n${grossLabel}` : `${net} (${grossLabel})`;

    const vat = formatPriceRange(values, VAT_PERCENT, en) + ending;
    const breakdown = `${VAT_PERCENT}% ${en ? "VAT" : "áfa"}: ${vat} · ${grossLabel}`;
    return separate ? `${net}\n${breakdown}` : `${net} (${breakdown})`;
  });
}
