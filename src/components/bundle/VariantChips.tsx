import type { Variant } from "@/data/catalog";

type Props = {
  variants: Variant[];
  activeId: string;
  onSelect: (variantId: string) => void;
  quantities: Record<string, number>;
  productId: string;
};

export function VariantChips({ variants, activeId, onSelect, quantities, productId }: Props) {
  return (
    <div role="radiogroup" aria-label="Choose color" className="flex flex-wrap gap-1.5">
      {variants.map((v) => {
        const isActive = v.id === activeId;
        const qty = quantities[`${productId}:${v.id}`] ?? 0;
        return (
          <button
            key={v.id}
            type="button"
            role="radio"
            aria-checked={isActive}
            onClick={() => onSelect(v.id)}
            className={`group inline-flex items-center gap-1.5 rounded-md border px-2 py-1 text-xs transition ${
              isActive
                ? "border-[#0AA288] bg-[#0aa28908] text-foreground"
                : "border-border text-foreground/70 hover:border-primary/40"
            }`}
          >
            <span
              aria-hidden
              className="inline-block h-3 w-3 rounded-full border border-border"
              style={{ background: v.swatch }}
            />
            <span className="font-medium">{v.label}</span>
            {qty > 0 ? (
              <span className="ml-0.5 text-[10px] tabular-nums text-muted-foreground">
                ×{qty}
              </span>
            ) : null}
          </button>
        );
      })}
    </div>
  );
}
