// Single source of truth for the services menu schema.
// The public Services section and the /admin editor both render from this shape.
// Keep this in sync with data/services.json (validated at build time by lib/validateServices.ts).

export interface ServiceItem {
  /** Display name, e.g. "Regular Haircut". Required, non-empty. */
  name: string;
  /**
   * Price as a string so it can carry ranges / qualifiers:
   * "150", "2000 onwards", "5000–7000". The currency symbol is added by the UI.
   */
  price: string;
  /** Optional qualifier shown under/next to the item, e.g. "below 10 yrs" or "Premium ₹60". */
  note?: string;
}

export interface ServiceSubcategory {
  /** Stable slug, unique within its category. Used as a React key and anchor. */
  id: string;
  /** Section heading, e.g. "Hair Colour". */
  label: string;
  items: ServiceItem[];
}

export interface ServiceCategory {
  /** Stable slug, unique across the menu. Drives the tab and the URL hash. */
  id: string;
  /** Tab label, e.g. "Men". */
  label: string;
  subcategories: ServiceSubcategory[];
}

export interface ServicesMenu {
  /** Currency symbol prepended to every numeric price, e.g. "₹". */
  currency: string;
  /** Fine-print shown at the bottom of the Services section. */
  priceNote: string;
  /** Top-level categories rendered as toggle tabs (config-driven: 2, 3, or more). */
  categories: ServiceCategory[];
}
