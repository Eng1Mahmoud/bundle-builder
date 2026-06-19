import camIndoor from "@/assets/cam-indoor.png";
import camOutdoor from "@/assets/cam-outdoor.png";
import camFloodlight from "@/assets/cam-floodlight.png";
import camDuoDoorbell from "@/assets/cam-duo-doorbell.png";
import camBatteryPro from "@/assets/cam-battery-pro.png";
import sensorMotion from "@/assets/sensor-motion.png";
import sensorHub from "@/assets/sensor-hub.png";
import microsd from "@/assets/microsd.png";

export type Category = "camera" | "plan" | "sensor" | "accessory";

export type Variant = {
  id: string;
  label: string;
  swatch: string;
};

export type Product = {
  id: string;
  category: Category;
  title: string;
  description: string;
  learnMoreUrl: string;
  image: string;
  badge?: string;
  price: number;
  compareAtPrice?: number;
  variants?: Variant[];
  /** Pre-bundled/required item — review panel hides stepper, shows quantity only. */
  reviewLocked?: boolean;
  /** Custom group label for the review panel (overrides category label). */
  reviewGroup?: string;
};

export type Step = {
  id: string;
  title: string;
  productIds: string[];
};

export const products: Record<string, Product> = {
  "cam-v4": {
    id: "cam-v4",
    category: "camera",
    title: "Wyze Cam v4",
    description: "The clearest Wyze Cam ever made.",
    learnMoreUrl: "#",
    image: camIndoor,
    badge: "Save 22%",
    price: 27.98,
    compareAtPrice: 35.98,
    variants: [
      { id: "white", label: "White", swatch: "#f5f5f3" },
      { id: "grey", label: "Grey", swatch: "#9a9a9a" },
      { id: "black", label: "Black", swatch: "#1f1f1f" },
    ],
  },
  "cam-pan-v3": {
    id: "cam-pan-v3",
    category: "camera",
    title: "Wyze Cam Pan v3",
    description: "360° pan and 180° tilt security camera.",
    learnMoreUrl: "#",
    image: camOutdoor,
    badge: "Save 12%",
    price: 23.99,
    compareAtPrice: 28.99,
    variants: [
      { id: "white", label: "White", swatch: "#f5f5f3" },
      { id: "black", label: "Black", swatch: "#1f1f1f" },
    ],
  },
  "cam-floodlight": {
    id: "cam-floodlight",
    category: "camera",
    title: "Wyze Cam Floodlight v2",
    description:
      "2K floodlight camera with a 160° wide-angle view for your garage.",
    learnMoreUrl: "#",
    image: camFloodlight,
    badge: "Save 22%",
    price: 69.98,
    compareAtPrice: 89.98,
    variants: [
      { id: "white", label: "White", swatch: "#f5f5f3" },
      { id: "black", label: "Black", swatch: "#1f1f1f" },
    ],
  },
  "cam-duo-doorbell": {
    id: "cam-duo-doorbell",
    category: "camera",
    title: "Wyze Duo Cam Doorbell",
    description:
      "Two cameras. Two views. Double the porch protection.",
    learnMoreUrl: "#",
    image: camDuoDoorbell,
    price: 69.98,
  },
  "cam-battery-pro": {
    id: "cam-battery-pro",
    category: "camera",
    title: "Wyze Battery Cam Pro",
    description:
      "Protect anywhere. See everything in 2.5K HDR. No power outlet or electrician needed.",
    learnMoreUrl: "#",
    image: camBatteryPro,
    price: 89.98,
    variants: [
      { id: "white", label: "White", swatch: "#f5f5f3" },
      { id: "black", label: "Black", swatch: "#1f1f1f" },
    ],
  },
  "plan-cam-unlimited": {
    id: "plan-cam-unlimited",
    category: "plan",
    title: "Cam Unlimited",
    description:
      "Unlimited cloud video for every Wyze Cam on your account.",
    learnMoreUrl: "#",
    image: sensorHub,
    badge: "Most popular",
    price: 9.99,
    compareAtPrice: 12.99,
    reviewLocked: true,
    reviewGroup: "Plan",
  },
  "plan-cam-plus": {
    id: "plan-cam-plus",
    category: "plan",
    title: "Cam Plus",
    description: "Person, package, pet, and vehicle detection per camera.",
    learnMoreUrl: "#",
    image: sensorHub,
    price: 1.99,
  },
  "sensor-motion": {
    id: "sensor-motion",
    category: "sensor",
    title: "Wyze Sense Motion Sensor",
    description: "Detects movement up to 25ft. Pet-friendly sensitivity.",
    learnMoreUrl: "#",
    image: sensorMotion,
    price: 29.99,
  },
  "sensor-hub": {
    id: "sensor-hub",
    category: "sensor",
    title: "Wyze Sense Hub (Required)",
    description: "The brain of your sensor network. Included free with sensors.",
    learnMoreUrl: "#",
    image: sensorHub,
    price: 0,
    compareAtPrice: 29.92,
    reviewLocked: true,
  },
  "microsd-256": {
    id: "microsd-256",
    category: "accessory",
    title: "Wyze MicroSD Card (256GB)",
    description:
      "Local storage for continuous recording. Plug-and-play with any Wyze Cam.",
    learnMoreUrl: "#",
    image: microsd,
    price: 20.98,
  },
};

export const steps: Step[] = [
  {
    id: "cameras",
    title: "Choose your cameras",
    productIds: [
      "cam-v4",
      "cam-pan-v3",
      "cam-floodlight",
      "cam-duo-doorbell",
      "cam-battery-pro",
    ],
  },
  { id: "plan", title: "Choose your plan", productIds: ["plan-cam-unlimited", "plan-cam-plus"] },
  { id: "sensors", title: "Choose your sensors", productIds: ["sensor-motion", "sensor-hub"] },
  { id: "protection", title: "Add extra protection", productIds: ["microsd-256"] },
];

/** Seed state — matches the design's pre-populated review panel. */
export const seedQuantities: Record<string, number> = {
  "cam-v4:white": 1,
  "cam-pan-v3:white": 2,
  "sensor-motion": 2,
  "sensor-hub": 1,
  "microsd-256": 2,
  "plan-cam-unlimited": 1,
};

export const seedActiveVariants: Record<string, string> = {
  "cam-v4": "white",
  "cam-pan-v3": "white",
  "cam-floodlight": "white",
  "cam-battery-pro": "white",
};
