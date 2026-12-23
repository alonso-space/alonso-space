import { useState } from "react";
import {
  EXTRA_SECTION_PRICE,
  MAX_EXTRA_SECTIONS,
  extras,
} from "../data/pricing";
import { clampSections, formatPrice, getTotal } from "../utils/quote";

export default function QuoteBuilder() {
  const [extraSections, setExtraSections] = useState(0);
  const [selectedIds, setSelectedIds] = useState<string[]>([]);
  const total = getTotal(extraSections, selectedIds);
  const toggleExtra = (id: string) =>
    setSelectedIds((ids) =>
      ids.includes(id) ? ids.filter((other) => other !== id) : [...ids, id],
    );
  return (
    <div className="quote-card">
      <p id="sections-label" className="form-label">
        Secciones adicionales ({formatPrice(EXTRA_SECTION_PRICE)} cada una)
      </p>
      <div className="stepper" role="group" aria-labelledby="sections-label">
        <button
          type="button"
          aria-label="Quitar una sección"
          disabled={extraSections === 0}
          onClick={() => setExtraSections(clampSections(extraSections - 1))}
        >
          −
        </button>
        <output aria-live="polite">{extraSections}</output>
        <button
          type="button"
          aria-label="Agregar una sección"
          disabled={extraSections === MAX_EXTRA_SECTIONS}
          onClick={() => setExtraSections(clampSections(extraSections + 1))}
        >
          +
        </button>
      </div>
      {extras.map((extra) => (
        <div className="form-check" key={extra.id}>
          <input
            id={extra.id}
            type="checkbox"
            className="form-check-input"
            checked={selectedIds.includes(extra.id)}
            onChange={() => toggleExtra(extra.id)}
          />
          <label className="form-check-label" htmlFor={extra.id}>
            {extra.label} (+{formatPrice(extra.price)})
          </label>
        </div>
      ))}
      <p className="quote-total" aria-live="polite">
        Estimado: <strong>{formatPrice(total)}</strong>
      </p>
      <p>
        El precio final se confirma después de conversar lo que necesitas. La
        publicación es un servicio aparte.
      </p>
    </div>
  );
}
