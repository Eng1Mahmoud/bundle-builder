# Bundle Builder

A multi-step bundle builder for a home security system, with a live review panel beside it. Built with React + Vite + Tailwind CSS v4.

## Run locally

```bash
# Install (use any package manager)
npm install
# or: pnpm install / bun install

# Start the dev server
npm run dev
```

Open http://localhost:8080.

### Build

```bash
npm run build
npm run preview
```

## What's inside

- **React 19 + Vite 8** — plain SPA, no framework router
- **Tailwind CSS v4** — theme tokens live in `src/styles.css`
- **shadcn/ui primitives** — only the ones actually used (accordion, dialog, separator, sonner, tooltip…)
- **Data-driven** — every product, badge, variant, and price comes from `src/data/catalog.ts`
- **Local persistence** — "Save my system for later" writes to `localStorage`

## Project structure

```
src/
  App.tsx                       # Two-column layout
  main.tsx                      # React entry
  styles.css                    # Tailwind v4 + theme tokens
  data/catalog.ts               # Product catalog + seeded selections
  lib/use-bundle.ts             # State, totals, persistence
  components/bundle/
    StepAccordion.tsx           # 4-step accordion
    ProductCard.tsx             # Card with badge / variant / stepper / price
    VariantChips.tsx            # Color/variant selector (per-variant qty)
    QuantityStepper.tsx         # +/- control
    ReviewPanel.tsx             # Live summary on the right
  components/ui/                # shadcn primitives
  assets/                       # Product imagery (PNG)
```

## Notes & decisions

- **Variant-aware quantities.** Quantities are keyed by `productId` or `productId:variantId`. Selecting a different color swaps the stepper to that variant's count without touching others. Every variant with qty > 0 shows as its own line in the review panel.
- **Pre-populated items.** A few items in the seed bundle (Sense Hub, MicroSD, Cam Unlimited plan) appear in the review panel but have no add-control in this view — matched to the Figma's "Review" state.
- **Persistence.** Hydration happens on mount. The "Save my system for later" link writes the current selection to `localStorage`; a reload restores it.
- **No backend.** The catalog is a local TypeScript module. Swapping it for a `fetch('/api/catalog')` call is a one-line change.
- **Routing.** Single page — TanStack/React Router was unnecessary, so the app is a plain `<App />` mounted at root.
- **Checkout.** The button shows a toast (`sonner`) — no real endpoint.

## Responsiveness

- **Desktop (≥ lg):** two columns, review panel sticks to the top.
- **Mobile:** single column, review panel renders below the accordion.
