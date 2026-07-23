import servicesData from "@/data/services.json";
import type { ServicesMenu, ServiceCategory, ServiceItem, ServiceSubcategory } from "@/types/services";

/**
 * Validates the menu shape and returns typed data.
 * Imported by the public page and /admin, so it runs at build time for the static site —
 * a malformed services.json fails `next build` loudly instead of shipping a broken menu.
 */
/**
 * Collects human-readable validation errors for a menu object (empty = valid).
 * Shared by the build-time guard (below) and the /admin editor's pre-export check,
 * so the site and the editor enforce exactly the same rules.
 */
export function collectMenuErrors(data: unknown): string[] {
  const errors: string[] = [];
  const m = data as ServicesMenu;

  if (!m || typeof m !== "object") return ["root is not an object"];
  if (typeof m.currency !== "string" || !m.currency) errors.push("currency must be a non-empty string");
  if (typeof m.priceNote !== "string") errors.push("priceNote must be a string");
  if (!Array.isArray(m.categories) || m.categories.length === 0) errors.push("categories must be a non-empty array");

  const catIds = new Set<string>();
  (m.categories ?? []).forEach((cat: ServiceCategory, ci) => {
    const where = cat?.label ? `“${cat.label}”` : `category[${ci}]`;
    if (!cat.id) errors.push(`${where}: missing id`);
    if (catIds.has(cat.id)) errors.push(`${where}: duplicate category id "${cat.id}"`);
    catIds.add(cat.id);
    if (!cat.label) errors.push(`${where}: missing label`);
    if (!Array.isArray(cat.subcategories)) errors.push(`${where}: subcategories must be an array`);

    const subIds = new Set<string>();
    (cat.subcategories ?? []).forEach((sub, si) => {
      const sw = `${where} › ${sub?.label || `sub[${si}]`}`;
      if (!sub.id) errors.push(`${sw}: missing id`);
      if (subIds.has(sub.id)) errors.push(`${sw}: duplicate subcategory id "${sub.id}"`);
      subIds.add(sub.id);
      if (!sub.label) errors.push(`${sw}: missing label`);
      if (!Array.isArray(sub.items)) errors.push(`${sw}: items must be an array`);
      (sub.items ?? []).forEach((item: ServiceItem, ii) => {
        const iw = `${sw} › item ${ii + 1}`;
        if (!item.name || !item.name.trim()) errors.push(`${iw}: empty name`);
        if (typeof item.price !== "string" || !item.price.trim())
          errors.push(`${iw}${item.name ? ` ("${item.name}")` : ""}: empty/invalid price`);
      });
    });
  });

  return errors;
}

function validateMenu(data: unknown): ServicesMenu {
  const errors = collectMenuErrors(data);
  if (errors.length) {
    throw new Error(`Invalid data/services.json:\n - ${errors.join("\n - ")}`);
  }
  return data as ServicesMenu;
}

export const menu: ServicesMenu = validateMenu(servicesData);

/** Prepend the currency symbol only to bare numeric prices; leave "2000 onwards" / notes intact. */
export function formatPrice(currency: string, price: string): string {
  const trimmed = price.trim();
  // "2000", "2000 onwards", "5000–7000" → prefix symbol; anything already symbolic is left alone.
  if (/^\d/.test(trimmed)) return `${currency}${trimmed}`;
  return trimmed;
}

/** Cheapest leading number across a subcategory's items, for a collapsed-row "from ₹X" hint. Null if none parse (e.g. "TODO"). */
export function startingPrice(sub: ServiceSubcategory): number | null {
  let min: number | null = null;
  for (const item of sub.items) {
    const match = item.price.match(/\d[\d,]*/);
    if (!match) continue;
    const value = Number(match[0].replace(/,/g, ""));
    if (Number.isFinite(value) && (min === null || value < min)) min = value;
  }
  return min;
}
