import { Truck } from "lucide-react";
import satisfactionBadge from "@/assets/icons/Satisfaction Badge-05 1.svg";
import { toast } from "sonner";
import { QuantityStepper } from "./QuantityStepper";
import type { useBundle, LineItem } from "@/lib/use-bundle";

const GROUP_LABELS: Record<string, string> = {
  camera: "Cameras",
  sensor: "Sensors",
  accessory: "Accessories",
  plan: "Home Monitoring Plan",
};

type BundleApi = ReturnType<typeof useBundle>;

function Group({
  title,
  items,
  onInc,
  onDec,
}: {
  title: string;
  items: LineItem[];
  onInc: (k: string) => void;
  onDec: (k: string) => void;
}) {
  if (items.length === 0) return null;
  return (
    <div className="space-y-3">
      <h3 className="text-[10px] font-semibold uppercase tracking-[0.14em] text-muted-foreground">
        {title === "Home Monitoring Plan" ? (
          <>
            <span className="md:hidden">Home Monitoring Plan</span>
            <span className="hidden md:inline">Plan</span>
          </>
        ) : (
          title
        )}
      </h3>
      <ul className="space-y-3">
        {items.map((item) => {
          const isPlan = item.product.category === "plan";
          const lineTotal = item.product.price * item.quantity;
          const lineCompare = (item.product.compareAtPrice ?? item.product.price) * item.quantity;
          return (
            <li
              key={item.key}
              className="grid grid-cols-[36px_minmax(0,1fr)_auto] items-center gap-3"
            >
              <div className="grid h-9 w-9 shrink-0 place-items-center rounded-md bg-card">
                <img
                  src={item.product.image}
                  alt={item.product.title}
                  loading="lazy"
                  width={36}
                  height={36}
                  className="h-7 w-7 object-contain"
                />
              </div>
              <div className="min-w-0 text-sm">
                {isPlan ? (
                  <div className="truncate">
                    <span className="text-primary">Cam</span>{" "}
                    <span className="font-semibold text-primary underline underline-offset-2">
                      Unlimited
                    </span>
                  </div>
                ) : (
                  <div className="truncate font-medium text-foreground">{item.product.title}</div>
                )}
              </div>
              <div className="flex items-center gap-2">
                <QuantityStepper
                  size="sm"
                  value={item.quantity}
                  onIncrement={() => onInc(item.key)}
                  onDecrement={() => onDec(item.key)}
                  ariaLabel={`Quantity of ${item.product.title}`}
                />

                <div className="flex w-16 flex-col items-end text-xs leading-tight">
                  {lineCompare > lineTotal ? (
                    <span className="text-[#6F7882] line-through">
                      ${lineCompare.toFixed(2)}
                      {isPlan ? "/mo" : ""}
                    </span>
                  ) : null}
                  <span className="text-sm font-semibold text-primary">
                    {lineTotal === 0 ? "FREE" : `$${lineTotal.toFixed(2)}`}
                    {isPlan && lineTotal > 0 ? "/mo" : ""}
                  </span>
                </div>
              </div>
            </li>
          );
        })}
      </ul>
    </div>
  );
}

export function ReviewPanel({ bundle }: { bundle: BundleApi }) {
  const groups: Array<["camera" | "sensor" | "accessory" | "plan", LineItem[]]> = [
    ["camera", bundle.lineItems.filter((i) => i.product.category === "camera")],
    ["sensor", bundle.lineItems.filter((i) => i.product.category === "sensor")],
    ["accessory", bundle.lineItems.filter((i) => i.product.category === "accessory")],
    ["plan", bundle.lineItems.filter((i) => i.product.category === "plan")],
  ];

  const monthly = bundle.lineItems
    .filter((i) => i.product.category === "plan")
    .reduce((s, i) => s + i.product.price * i.quantity, 0);
  const oneTime = bundle.totals.subtotal - monthly;
  const compareOneTime =
    bundle.totals.compareAt -
    bundle.lineItems
      .filter((i) => i.product.category === "plan")
      .reduce((s, i) => s + (i.product.compareAtPrice ?? i.product.price) * i.quantity, 0);
  const hasSavings = bundle.totals.savings > 0;
  const monthlyFinance = (oneTime / 18).toFixed(2);

  const handleCheckout = () => {
    toast.success("Checkout placeholder", {
      description: "Wire up your payment flow here.",
    });
  };

  const handleSave = () => {
    bundle.saveForLater();
    toast.success("System saved", {
      description: "We'll restore it when you come back.",
    });
  };

  return (
    <aside className="rounded-2xl bg-accent/40 p-5 sm:p-6">
      <div className="md:grid md:grid-cols-2 md:gap-x-8 lg:block">
        <div className="md:contents lg:block">
          <div className="md:col-start-1">
            <div className="text-[10px] font-semibold uppercase tracking-[0.18em] text-muted-foreground">
              Review
            </div>
            <h2 className="mt-2 text-xl font-bold text-foreground sm:text-2xl">
              Your security system
            </h2>
            <p className="mt-1 text-sm text-muted-foreground">
              Review your personalized protection system designed to keep what matters most safe.
            </p>

            <div className="mt-5 space-y-5">
              {groups.map(([cat, items]) =>
                items.length ? (
                  <Group
                    key={cat}
                    title={GROUP_LABELS[cat]}
                    items={items}
                    onInc={bundle.inc}
                    onDec={bundle.dec}
                  />
                ) : null,
              )}

              {bundle.lineItems.length === 0 ? (
                <p className="text-sm text-muted-foreground">
                  Your system is empty. Add products from the steps to get started.
                </p>
              ) : null}
            </div>

            <div className="mt-5 grid grid-cols-[36px_minmax(0,1fr)_auto] items-center gap-3 border-t border-border pt-4">
              <div className="grid h-9 w-9 place-items-center rounded-md bg-card">
                <Truck className="h-5 w-5 text-emerald-600" />
              </div>
              <span className="text-sm font-medium text-foreground">Fast Shipping</span>
              <div className="flex flex-col items-end text-xs leading-tight">
                <span className="text-[#6F7882] line-through">$5.99</span>
                <span className="text-sm font-semibold text-primary">FREE</span>
              </div>
            </div>
          </div>

          <div className="md:col-start-2 md:row-start-1 md:mt-0 lg:mt-5">
            <div className="mt-5 md:mt-0">
              <div className="flex items-center md:items-start lg:items-center justify-between md:justify-start lg:justify-between gap-3">
                <img
                  src={satisfactionBadge}
                  alt="100% Wyze satisfaction guarantee"
                  width={56}
                  height={56}
                  className="h-14 w-14 shrink-0 rounded-full object-contain"
                />

                {/* Tablet Satisfaction Text */}
                <div className="hidden md:block lg:hidden min-w-0 flex-1">
                  <h3 className="text-sm font-semibold text-foreground">
                    30-day hassle-free returns
                  </h3>
                  <p className="mt-0.5 text-xs leading-snug text-muted-foreground">
                    If you're not totally in love with the product, we will refund you 100%.
                  </p>
                </div>
                
                {/* Mobile & Desktop Pricing (Next to badge) */}
                <div className="flex md:hidden lg:flex flex-col items-end gap-1">
                  <span className="rounded-md bg-[#4E2FD2] px-2 py-0.5 text-[11px] font-semibold text-white">
                    as low as ${monthlyFinance}/mo
                  </span>
                  <div className="flex items-baseline gap-2 mt-1">
                    {hasSavings ? (
                      <span className="text-sm text-muted-foreground line-through">
                        ${compareOneTime.toFixed(2)}
                      </span>
                    ) : null}
                    <span className="text-2xl font-bold text-primary">${oneTime.toFixed(2)}</span>
                  </div>
                </div>
              </div>

              {/* Tablet Pricing (Below badge) */}
              <div className="hidden md:flex lg:hidden mt-4 items-center justify-between">
                <span className="rounded-md bg-[#4E2FD2] px-2 py-0.5 text-[11px] font-semibold text-white">
                  as low as ${monthlyFinance}/mo
                </span>
                <div className="flex items-baseline gap-2">
                  {hasSavings ? (
                    <span className="text-sm text-muted-foreground line-through">
                      ${compareOneTime.toFixed(2)}
                    </span>
                  ) : null}
                  <span className="text-2xl font-bold text-primary">${oneTime.toFixed(2)}</span>
                </div>
              </div>
            </div>

            {hasSavings ? (
              <p className="mt-3 text-center text-xs font-medium text-[#0AA288]">
                Congrats! You're saving ${bundle.totals.savings.toFixed(2)} on your security bundle!
              </p>
            ) : null}

            <button
              type="button"
              onClick={handleCheckout}
              className="mt-4 w-full rounded-md bg-primary py-3 text-sm font-semibold text-primary-foreground transition hover:bg-primary/90"
            >
              Checkout
            </button>
            <button
              type="button"
              onClick={handleSave}
              className="mt-3 block w-full text-center text-sm font-medium text-muted-foreground underline underline-offset-4 hover:text-foreground"
            >
              Save my system for later
            </button>
          </div>
        </div>
      </div>
    </aside>
  );
}
