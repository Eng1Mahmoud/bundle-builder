import type { Product } from "@/data/catalog";
import { QuantityStepper } from "./QuantityStepper";
import { VariantChips } from "./VariantChips";
import { keyFor } from "@/lib/use-bundle";

type Props = {
  product: Product;
  activeVariantId?: string;
  quantities: Record<string, number>;
  totalForProduct: number;
  onSelectVariant: (variantId: string) => void;
  onInc: (key: string) => void;
  onDec: (key: string) => void;
};

export function ProductCard({
  product,
  activeVariantId,
  quantities,
  totalForProduct,
  onSelectVariant,
  onInc,
  onDec,
}: Props) {
  const selected = totalForProduct > 0;
  const cardKey = product.variants
    ? keyFor(product.id, activeVariantId ?? product.variants[0].id)
    : product.id;
  const activeVariantQty = quantities[cardKey] ?? 0;

  return (
    <article
      className={`relative grid grid-cols-[92px_minmax(0,1fr)] gap-3 rounded-2xl border bg-card p-1 transition md:grid-cols-1 md:gap-2 md:p-2.5 lg:grid-cols-[96px_minmax(0,1fr)] lg:gap-3 lg:p-3 xl:grid-cols-[112px_minmax(0,1fr)] xl:gap-4 xl:p-4 ${
        selected ? "border-primary ring-2 ring-primary/30" : "border-border hover:border-primary/40"
      }`}
    >
      {product.badge ? (
        <span className="absolute left-1.5 top-1.5 z-10 inline-flex items-center rounded-md bg-primary px-1.5 py-0.5 text-[9px] font-semibold text-primary-foreground sm:text-[10px]">
          {product.badge}
        </span>
      ) : null}
      <div className="relative grid place-items-center overflow-hidden rounded-xl ">
        <img
          src={product.image}
          alt={product.title}
          loading="lazy"
          width={500}
          height={500}
          className="h-auto w-auto object-cover "
        />
      </div>

      <div className="flex min-w-0 flex-col gap-1">
        <div className="min-w-0">
          <h3 className="text-sm font-semibold leading-tight text-foreground sm:text-[15px]">
            {product.title}
          </h3>
          <p className="mt-1 line-clamp-3 text-xs leading-snug text-muted-foreground sm:text-[13px]">
            {product.description}{" "}
            <a
              href={product.learnMoreUrl}
              className="font-medium text-primary underline-offset-2 hover:underline"
            >
              Learn More
            </a>
          </p>
        </div>

        {product.variants ? (
          <VariantChips
            variants={product.variants}
            activeId={activeVariantId ?? product.variants[0].id}
            onSelect={onSelectVariant}
            quantities={quantities}
            productId={product.id}
          />
        ) : null}

        <div className=" flex flex-wrap items-center justify-between gap-x-2 gap-y-1 ">
          <QuantityStepper
            size="sm"
            value={activeVariantQty}
            onIncrement={() => onInc(cardKey)}
            onDecrement={() => onDec(cardKey)}
            ariaLabel={`Quantity of ${product.title}`}
          />
          <div className="flex flex-col items-end leading-tight">
            {product.compareAtPrice ? (
              <span className="text-xs text-destructive line-through">
                ${product.compareAtPrice.toFixed(2)}
              </span>
            ) : null}
            <span className="text-sm font-semibold text-foreground">
              {product.price === 0 ? "FREE" : `$${product.price.toFixed(2)}`}
              {product.category === "plan" && product.price > 0 ? (
                <span className="text-xs font-normal text-muted-foreground">/mo</span>
              ) : null}
            </span>
          </div>
        </div>
      </div>
    </article>
  );
}
