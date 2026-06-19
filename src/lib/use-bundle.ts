import { useCallback, useEffect, useMemo, useState } from "react";
import {
  products,
  seedActiveVariants,
  seedQuantities,
  steps,
  type Product,
} from "@/data/catalog";

const STORAGE_KEY = "bundle-builder:v1";

export type LineItem = {
  key: string;
  product: Product;
  variantId?: string;
  variantLabel?: string;
  quantity: number;
};

type PersistedState = {
  quantities: Record<string, number>;
  activeVariants: Record<string, string>;
};

function loadInitial(): PersistedState {
  if (typeof window === "undefined") {
    return { quantities: { ...seedQuantities }, activeVariants: { ...seedActiveVariants } };
  }
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw) as PersistedState;
      return {
        quantities: parsed.quantities ?? {},
        activeVariants: { ...seedActiveVariants, ...(parsed.activeVariants ?? {}) },
      };
    }
  } catch {
    /* ignore */
  }
  return { quantities: { ...seedQuantities }, activeVariants: { ...seedActiveVariants } };
}

export function keyFor(productId: string, variantId?: string) {
  return variantId ? `${productId}:${variantId}` : productId;
}

export function useBundle() {
  const [hydrated, setHydrated] = useState(false);
  const [quantities, setQuantities] = useState<Record<string, number>>(
    () => ({ ...seedQuantities }),
  );
  const [activeVariants, setActiveVariants] = useState<Record<string, string>>(
    () => ({ ...seedActiveVariants }),
  );
  const [openStep, setOpenStep] = useState<string>(steps[0].id);

  // Hydrate from localStorage after mount (SSR-safe)
  useEffect(() => {
    const initial = loadInitial();
    setQuantities(initial.quantities);
    setActiveVariants(initial.activeVariants);
    setHydrated(true);
  }, []);

  const setQty = useCallback((key: string, n: number) => {
    setQuantities((prev) => {
      const next = { ...prev };
      if (n <= 0) delete next[key];
      else next[key] = n;
      return next;
    });
  }, []);

  const inc = useCallback((key: string) => {
    setQuantities((prev) => ({ ...prev, [key]: (prev[key] ?? 0) + 1 }));
  }, []);

  const dec = useCallback((key: string) => {
    setQuantities((prev) => {
      const cur = prev[key] ?? 0;
      const next = { ...prev };
      if (cur <= 1) delete next[key];
      else next[key] = cur - 1;
      return next;
    });
  }, []);

  const setActiveVariant = useCallback((productId: string, variantId: string) => {
    setActiveVariants((prev) => ({ ...prev, [productId]: variantId }));
  }, []);

  const saveForLater = useCallback(() => {
    if (typeof window === "undefined") return;
    localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify({ quantities, activeVariants }),
    );
  }, [quantities, activeVariants]);

  // ---- Derived data ----

  const productQuantity = useCallback(
    (productId: string) => {
      const product = products[productId];
      if (!product?.variants) return quantities[productId] ?? 0;
      return product.variants.reduce(
        (sum, v) => sum + (quantities[keyFor(productId, v.id)] ?? 0),
        0,
      );
    },
    [quantities],
  );

  const selectedCountInStep = useCallback(
    (stepId: string) => {
      const step = steps.find((s) => s.id === stepId);
      if (!step) return 0;
      let count = 0;
      for (const pid of step.productIds) {
        const product = products[pid];
        if (!product) continue;
        if (product.variants) {
          for (const v of product.variants) {
            if ((quantities[keyFor(pid, v.id)] ?? 0) > 0) count += 1;
          }
        } else if ((quantities[pid] ?? 0) > 0) {
          count += 1;
        }
      }
      return count;
    },
    [quantities],
  );

  const lineItems: LineItem[] = useMemo(() => {
    const items: LineItem[] = [];
    for (const [key, qty] of Object.entries(quantities)) {
      if (qty <= 0) continue;
      const [pid, vid] = key.split(":");
      const product = products[pid];
      if (!product) continue;
      const variant = vid ? product.variants?.find((v) => v.id === vid) : undefined;
      items.push({
        key,
        product,
        variantId: variant?.id,
        variantLabel: variant?.label,
        quantity: qty,
      });
    }
    // Group order: cameras, sensors, accessory, plan
    const order: Record<string, number> = { camera: 0, sensor: 1, accessory: 2, plan: 3 };
    items.sort((a, b) => order[a.product.category] - order[b.product.category]);
    return items;
  }, [quantities]);

  const totals = useMemo(() => {
    let subtotal = 0;
    let compareAt = 0;
    for (const item of lineItems) {
      subtotal += item.product.price * item.quantity;
      compareAt += (item.product.compareAtPrice ?? item.product.price) * item.quantity;
    }
    const savings = compareAt - subtotal;
    return { subtotal, compareAt, savings };
  }, [lineItems]);

  const goToNextStep = useCallback(() => {
    const idx = steps.findIndex((s) => s.id === openStep);
    if (idx >= 0 && idx < steps.length - 1) setOpenStep(steps[idx + 1].id);
  }, [openStep]);

  return {
    hydrated,
    quantities,
    activeVariants,
    openStep,
    setOpenStep,
    setQty,
    inc,
    dec,
    setActiveVariant,
    saveForLater,
    productQuantity,
    selectedCountInStep,
    lineItems,
    totals,
    goToNextStep,
  };
}
