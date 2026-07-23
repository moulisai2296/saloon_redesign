import type { ServiceItem } from "@/types/services";
import { formatPrice } from "@/lib/services";

/** One priced line: name (left) · dotted leader · price (right), with optional note. */
export function ServiceRow({ item, currency }: { item: ServiceItem; currency: string }) {
  return (
    <li className="flex flex-wrap items-baseline py-2.5">
      <span className="font-medium text-ink">{item.name}</span>
      <span className="leader" aria-hidden />
      <span className="whitespace-nowrap font-bold text-brand-700 tabular-nums">
        {formatPrice(currency, item.price)}
      </span>
      {item.note ? (
        <span className="mt-0.5 block w-full text-sm text-ink-mute">{item.note}</span>
      ) : null}
    </li>
  );
}
