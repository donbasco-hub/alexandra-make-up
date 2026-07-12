import { formatPrice } from "@/lib/utils";

export function PriceTag({
  price,
  currency = "lei",
  prefix,
  promoPrice,
  className,
}: {
  price: number;
  currency?: string;
  prefix?: string;
  promoPrice?: number;
  className?: string;
}) {
  if (promoPrice && promoPrice < price) {
    return (
      <span className={className}>
        <span className="text-taupe-dark mr-2 line-through">{formatPrice(price, currency)}</span>
        <span className="text-espresso font-medium">
          {formatPrice(promoPrice, currency, prefix)}
        </span>
      </span>
    );
  }
  return <span className={className}>{formatPrice(price, currency, prefix)}</span>;
}
