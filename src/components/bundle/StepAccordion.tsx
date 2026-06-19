import { ChevronDown, ChevronUp } from "lucide-react";
import { products, steps } from "@/data/catalog";
import { ProductCard } from "./ProductCard";
import type { useBundle } from "@/lib/use-bundle";
import iconCameras from "@/assets/icons/step-cameras.svg";
import iconPlan from "@/assets/icons/step-plan.svg";
import iconSensors from "@/assets/icons/step-sensors.svg";
import iconProtection from "@/assets/icons/step-protection.svg";

const STEP_ICONS: Record<string, string> = {
  cameras: iconCameras,
  plan: iconPlan,
  sensors: iconSensors,
  protection: iconProtection,
};

type BundleApi = ReturnType<typeof useBundle>;

export function StepAccordion({ bundle }: { bundle: BundleApi }) {
  return (
    <div className="flex flex-col">
      {steps.map((step, index) => {
        const iconSrc = STEP_ICONS[step.id] ?? iconCameras;
        const isOpen = bundle.openStep === step.id;
        const selectedCount = bundle.selectedCountInStep(step.id);
        const nextStep = steps[index + 1];

        const header = (
          <>
            <div className="px-1 pt-4 text-[10px] font-semibold uppercase tracking-[0.14em] text-muted-foreground sm:px-2 sm:pt-5">
              Step {index + 1} of {steps.length}
            </div>
            <button
              type="button"
              onClick={() => bundle.setOpenStep(isOpen ? "" : step.id)}
              aria-expanded={isOpen}
              className="grid w-full grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-3 px-1 pb-4 pt-2 text-left sm:gap-4 sm:px-2 sm:pb-5"
            >
              <img
                src={iconSrc}
                alt=""
                aria-hidden="true"
                className="h-6 w-6 shrink-0 sm:h-7 sm:w-7"
              />
              <h2 className="min-w-0 text-base font-semibold leading-tight text-foreground sm:text-xl">
                {step.title}
              </h2>
              <div className="flex shrink-0 items-center gap-1.5 text-primary">
                {selectedCount > 0 ? (
                  <span className="text-xs font-medium sm:text-sm">
                    {selectedCount} selected
                  </span>
                ) : null}
                {isOpen ? (
                  <ChevronUp className="h-4 w-4" />
                ) : (
                  <ChevronDown className="h-4 w-4" />
                )}
              </div>
            </button>
          </>
        );

        return (
          <section
            key={step.id}
            className="border-b border-border last:border-b-0"
          >
            {header}
            {isOpen ? (
              <div className="px-1 pb-5 sm:px-2 sm:pb-6">
                <div className="mx-auto max-w-5xl">
                  <div className="grid grid-cols-1 justify-center gap-3 md:grid-cols-5 md:gap-3 lg:grid-cols-2 lg:gap-4 [&>*:last-child:nth-child(odd)]:lg:col-span-2 [&>*:last-child:nth-child(odd)]:lg:mx-auto [&>*:last-child:nth-child(odd)]:lg:w-1/2">
                    {step.productIds.map((pid) => {
                      const product = products[pid];
                      if (!product) return null;
                      return (
                        <ProductCard
                          key={pid}
                          product={product}
                          activeVariantId={bundle.activeVariants[pid]}
                          quantities={bundle.quantities}
                          totalForProduct={bundle.productQuantity(pid)}
                          onSelectVariant={(vid) => bundle.setActiveVariant(pid, vid)}
                          onInc={bundle.inc}
                          onDec={bundle.dec}
                        />
                      );
                    })}
                  </div>
                </div>

                {nextStep ? (
                  <div className="mt-4 flex justify-center">
                    <button
                      type="button"
                      onClick={bundle.goToNextStep}
                      className="inline-flex items-center gap-2 rounded-md border border-primary bg-transparent px-5 py-2 text-sm font-semibold text-primary transition hover:bg-primary hover:text-primary-foreground"
                    >
                      Next: {nextStep.title}
                    </button>
                  </div>
                ) : null}
              </div>
            ) : null}
          </section>
        );
      })}
    </div>
  );
}
