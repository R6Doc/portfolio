/** One entry per scroll chapter, in page order. Drives the accent colour and the WebGL stage. */
export type Chapter = {
  id: string;
  shape: "valley" | "layers" | "locations" | "gem" | "ledger" | "conveyor" | "redirects" | "prompt" | "drift" | "word";
  accent: string;
  /** Horizontal side the object sits on (desktop): -1 left, 0 centre, 1 right. */
  side: -1 | 0 | 1;
  /** Names pinned to points on the object, in the object's own coordinates. */
  labels?: { at: [number, number, number]; text: string }[];
};

// Accents are a code: what kind of work this is.
export const AI = "#4fe3a1";
export const CLOUD = "#62adff";
export const COMMERCE = "#ffb84d";

export const BG = "#0b0e12";
export const STRUCTURE = "#8297ab";

export const chapters: Chapter[] = [
  { id: "top", shape: "valley", accent: CLOUD, side: 0 },
  {
    id: "art-studio", shape: "layers", accent: AI, side: 1,
    labels: [
      { at: [-1.25, 1.55, -1.7], text: "background" },
      { at: [0.85, 0.35, -0.85], text: "cutout" },
      { at: [1, -0.75, 0], text: "headline" },
      { at: [1.05, 1.15, 1.7], text: "logo" },
    ],
  },
  {
    id: "ordering-app", shape: "locations", accent: COMMERCE, side: -1,
    labels: [
      { at: [0.68, 1.35, 0], text: "app" },
      { at: [2.5, 0, 0], text: "Toast POS" },
      { at: [-1.64, -1.55, 0], text: "11 locations" },
    ],
  },
  {
    id: "zadok", shape: "gem", accent: COMMERCE, side: 1,
    labels: [
      { at: [0, 1.25, 1.15], text: "storefront" },
      { at: [2.2, 0.5, 0], text: "metafields" },
      { at: [0, -1.9, 0], text: "asset uploader" },
    ],
  },
  {
    id: "intacct", shape: "ledger", accent: CLOUD, side: -1,
    labels: [
      { at: [0.6, 2.35, 0], text: "EventBridge, daily" },
      { at: [-2.35, 0, 0], text: "PeopleVine" },
      { at: [0.95, 0.9, 0.65], text: "AR invoices" },
    ],
  },
  {
    id: "product-pipeline", shape: "conveyor", accent: COMMERCE, side: 1,
    labels: [
      { at: [-2.35, 0, 0], text: "vendor link" },
      { at: [-0.85, 0.2, 0], text: "design" },
      { at: [0.65, 0.42, 0], text: "approval" },
      { at: [2.15, 0.64, 0], text: "Shopify draft" },
    ],
  },
  {
    id: "seo-recovery", shape: "redirects", accent: CLOUD, side: -1,
    labels: [
      { at: [-2.85, 2.3, 0], text: "old URLs" },
      { at: [2.1, 2.3, 0], text: "live pages" },
    ],
  },
  {
    id: "aria", shape: "prompt", accent: AI, side: 1,
    labels: [
      { at: [0.25, -1.1, 0.4], text: "waiting for input" },
      { at: [-0.4, 0, 2.6], text: "context, 96k tokens" },
    ],
  },
  { id: "more", shape: "drift", accent: CLOUD, side: 0 },
  { id: "play", shape: "word", accent: AI, side: 0 },
  { id: "contact", shape: "valley", accent: AI, side: 0 },
];
