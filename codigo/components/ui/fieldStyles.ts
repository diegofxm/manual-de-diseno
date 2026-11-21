// Clases compartidas por Input, Select, Textarea y Combobox (manual 04 §4–§8).

export type FieldSize = "sm" | "md";

const BASE =
  "rounded border bg-(--bg-primary) text-xs text-(--text-primary) placeholder:text-(--text-muted) transition-colors disabled:cursor-not-allowed disabled:opacity-60";

// md: 34px de alto en móvil, 30px desde 640px. sm: 26px (barras de filtro, celdas de tabla editables).
const SIZE: Record<FieldSize, string> = {
  md: "px-3 py-2 sm:py-1.5",
  sm: "px-2 py-1",
};

export function fieldClass(size: FieldSize = "md", hasError = false, extra = ""): string {
  const border = hasError ? "border-(--color-danger-border)" : "border-(--border-color)";
  // Ancho completo por defecto, salvo que quien llama pase su propio ancho (w-28, w-auto, w-48…).
  const width = /(^|\s)w-/.test(extra) ? "" : "w-full";
  return `${BASE} ${width} ${border} ${SIZE[size]} ${extra}`;
}

export const LABEL_CLASS = "text-xs font-medium text-(--text-secondary)";
export const HINT_CLASS = "text-xs text-(--text-muted)";
export const ERROR_CLASS = "text-xs text-(--color-danger-text)";
export const REQUIRED_MARK_CLASS = "ml-0.5 text-(--color-danger-text)";
