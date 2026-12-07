import { IMAGES } from "../data";

/**
 * Selo "CNH do Brasil". O PNG original é quadrado (225×225) com margem branca,
 * então ele é recortado para mostrar só o símbolo (≈ x 20–205, y 65–160).
 */
export function CnhBadge({ width = 72 }: { width?: number }) {
  const scale = width / 185; // largura útil do símbolo no PNG
  return (
    <span
      className="relative inline-block shrink-0 overflow-hidden"
      style={{ width, height: Math.round(95 * scale) }}
    >
      <img
        src={IMAGES.cnh}
        alt="CNH do Brasil"
        width={225}
        height={225}
        className="absolute max-w-none"
        style={{ width: 225 * scale, height: 225 * scale, left: -20 * scale, top: -65 * scale }}
      />
    </span>
  );
}
