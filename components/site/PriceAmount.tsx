import { withVat, type PriceBasis } from "@/components/lib/price-vat";

export function PriceAmount({ price, en, basis, starred = false }: { price: string; en: boolean; basis?: PriceBasis; starred?: boolean }) {
  const [amount, tax] = withVat(price, en, true, basis).split("\n");
  const netLabel = en ? "net" : "nettó";
  const netMarker = `${netLabel} `;

  return (
    <span className="block">
      {amount.replace(netMarker, "")}
      {amount.includes(netMarker) && (
        starred
          ? <sup className="ml-0.5 text-xs font-semibold">*</sup>
          : <sub className="ml-1.5 whitespace-nowrap text-xs font-medium">{netLabel}</sub>
      )}
      {tax && <span className="mt-1 block text-xs leading-5 font-medium">{tax}</span>}
    </span>
  );
}
