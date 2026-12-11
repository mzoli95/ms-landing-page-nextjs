import { withVat } from "@/components/lib/price-vat";

export function PriceAmount({ price, en }: { price: string; en: boolean }) {
  const [net, tax] = withVat(price, en, true).split("\n");

  return (
    <span className="block">
      {net}
      {tax && <span className="mt-1 block text-xs leading-5 font-medium">{tax}</span>}
    </span>
  );
}
