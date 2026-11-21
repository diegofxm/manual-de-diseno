import type { ReactNode } from "react";

interface SelectableChipProps {
  selected: boolean;
  onSelect: () => void;
  children: ReactNode;
  /** Dato secundario en muted ("(2026)", número de cuenta). */
  meta?: ReactNode;
  inactive?: boolean;
  /** IconButton size="sm" (editar/archivar) dentro del chip. */
  actions?: ReactNode;
}

// Manual 04 §26. Elegir uno entre varios visibles. Contenedor: <div className="mb-3 flex flex-wrap items-center gap-2">.
export function SelectableChip({ selected, onSelect, children, meta, inactive, actions }: SelectableChipProps) {
  return (
    <div
      className={`flex items-center gap-1 rounded border text-xs transition-colors ${actions ? "py-0.5 pl-3 pr-1" : ""} ${
        selected
          ? "border-(--accent-primary) bg-(--bg-selected) text-(--accent-primary)"
          : "border-(--border-color) text-(--text-secondary) hover:bg-(--bg-hover)"
      } ${inactive ? "opacity-60" : ""}`}
    >
      <button type="button" aria-pressed={selected} onClick={onSelect} className={actions ? "py-1 text-left" : "px-3 py-1.5 text-left"}>
        {children}
        {meta && <span className="ml-1 text-(--text-muted)">{meta}</span>}
      </button>
      {actions}
    </div>
  );
}
