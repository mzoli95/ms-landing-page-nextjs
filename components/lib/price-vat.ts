const VAT_PERCENT = 27;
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

function vatAndGross(values: number[], en: boolean, ending: string): string {
  const sum = (factor: number) => {
    const formatted = values.map((value) => formatForints(value * factor / 100, en));
    if (formatted.length === 2) {
      formatted[0] = formatted[0].replace(/ (?:Ft|HUF)$/, "");
    }
    return formatted.join("–") + ending;
  };
  const vat = sum(VAT_PERCENT);
  const gross = sum(100 + VAT_PERCENT);
  return en ? `${VAT_PERCENT}% VAT: ${vat} · Gross: ${gross}` : `${VAT_PERCENT}% áfa: ${vat} · Bruttó: ${gross}`;
}

export function vatSummary(net: number, en: boolean, unit = ""): string {
  return vatAndGross([net], en, unit);
}

export function withVat(text: string, en: boolean, separate = false): string {
  return text.replace(pricePattern, (match: string, prefix: string | undefined, suffix: string | undefined, unit: string | undefined, starting: string | undefined) => {
    const values = (prefix ?? suffix ?? "").split(/[–-]/).map((value) => Number(value.replace(/[^\d]/g, "")));
    const breakdown = vatAndGross(values, en, (unit ?? "") + (starting ?? ""));
    const net = `${en ? "net" : "nettó"} ${match}`;
    return separate ? `${net}\n${breakdown}` : `${net} (${breakdown})`;
  });
}
