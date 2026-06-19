import { Minus, Plus } from "lucide-react";

type Props = {
  value: number;
  onIncrement: () => void;
  onDecrement: () => void;
  size?: "sm" | "md";
  ariaLabel?: string;
};

export function QuantityStepper({
  value,
  onIncrement,
  onDecrement,
  size = "md",
  ariaLabel = "Quantity",
}: Props) {
  const isZero = value <= 0;
  const btn =
    size === "sm"
      ? "h-7 w-7 rounded-md"
      : "h-9 w-9 rounded-lg";
  const text =
    size === "sm" ? "text-sm min-w-[18px]" : "text-base min-w-[22px]";

  return (
    <div
      role="group"
      aria-label={ariaLabel}
      className="inline-flex items-center gap-2"
    >
      <button
        type="button"
        onClick={onDecrement}
        disabled={isZero}
        aria-label="Decrease quantity"
        className={`${btn} grid place-items-center border border-border bg-card text-foreground/80 transition hover:border-primary hover:text-primary disabled:cursor-not-allowed disabled:opacity-40`}
      >
        <Minus className="h-3.5 w-3.5" />
      </button>
      <span
        className={`${text} text-center font-semibold tabular-nums text-foreground`}
        aria-live="polite"
      >
        {value}
      </span>
      <button
        type="button"
        onClick={onIncrement}
        aria-label="Increase quantity"
        className={`${btn} grid place-items-center border border-border bg-card text-foreground/80 transition hover:border-primary hover:text-primary`}
      >
        <Plus className="h-3.5 w-3.5" />
      </button>
    </div>
  );
}
