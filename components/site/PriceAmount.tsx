import { withVat, type PriceBasis } from "@/components/lib/price-vat";

export function PriceAmount({ price, en, basis }: { price: string; en: boolean; basis?: PriceBasis }) {
  const [amount, tax] = withVat(price, en, true, basis).split("\n");

  return (
    <span className="block">
      {amount}
      {tax && <span className="mt-1 block text-xs leading-5 font-medium">{tax}</span>}
    </span>
  );
}
