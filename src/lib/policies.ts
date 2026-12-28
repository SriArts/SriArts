import { SITE } from "@/lib/products";

// Business rules used by the policy pages. These are DRAFT defaults for the owner to approve.
// Change a value here and every policy page updates. Set `approved: true` only after the owner has
// read and agreed to the wording (the pages show a "draft" banner and stay out of search until then).
export const POLICY = {
  approved: true,
  updated: "25 December 2026",
  businessName: "SriArts",
  email: SITE.email,
  cancelHours: 24, // free cancellation window after ordering, before crafting starts
  returnDays: 30, // returns accepted within this many days of delivery; buyer pays return shipping
  damageReportHours: 48, // time to report damage after delivery
  refundTime: "5 to 7 business days",
  shipsTo: "all of India",
};
