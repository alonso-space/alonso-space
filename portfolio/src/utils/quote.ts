import {
  BASE_PRICE,
  EXTRA_SECTION_PRICE,
  MAX_EXTRA_SECTIONS,
  extras,
} from "../data/pricing.ts";

export function clampSections(value: number): number {
  if (!Number.isFinite(value)) return 0;
  return Math.min(Math.max(Math.trunc(value), 0), MAX_EXTRA_SECTIONS);
}

export function getTotal(extraSections: number, extraIds: string[]): number {
  const extrasTotal = extras
    .filter((extra) => extraIds.includes(extra.id))
    .reduce((sum, extra) => sum + extra.price, 0);
  return (
    BASE_PRICE +
    clampSections(extraSections) * EXTRA_SECTION_PRICE +
    extrasTotal
  );
}

export function formatPrice(value: number): string {
  return `$${value.toLocaleString("es-CL")}`;
}
