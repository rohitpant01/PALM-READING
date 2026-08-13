interface PriceDisplayProps {
  currentPrice: number;
  compareAtPrice?: number | null;
  className?: string;
}

export function PriceDisplay({ currentPrice, compareAtPrice, className = "" }: PriceDisplayProps) {
  const isDiscounted = compareAtPrice != null && compareAtPrice > currentPrice;

  return (
    <div className={`flex items-baseline gap-3 ${className}`}>
      {isDiscounted && (
        <span className="text-muted-foreground line-through text-lg font-medium opacity-70">
          ~₹{compareAtPrice.toLocaleString("en-IN")}~
        </span>
      )}
      <span className="text-3xl font-bold text-foreground">
        ₹{currentPrice.toLocaleString("en-IN")}
      </span>
      {isDiscounted && (
        <span className="ml-2 text-emerald-500 font-semibold text-sm tracking-wide">
          Save {Math.round(((compareAtPrice - currentPrice) / compareAtPrice) * 100)}%
        </span>
      )}
    </div>
  );
}
