import type { InputHTMLAttributes } from "react";
import { Search } from "lucide-react";
import type { FieldSize } from "./fieldStyles";

interface SearchInputProps extends Omit<InputHTMLAttributes<HTMLInputElement>, "size" | "type"> {
  /** sm = barra de filtros de listados (w-48). md = buscador de catálogo. */
  size?: FieldSize;
  /** Ocupa todo el ancho (catálogos). */
  fullWidth?: boolean;
  /** Obligatorio: describe qué se busca. */
  "aria-label": string;
}

const SIZE = {
  sm: { icon: "left-2 h-3 w-3", input: "py-1 pl-6 pr-2" },
  md: { icon: "left-2.5 h-3.5 w-3.5", input: "py-1.5 pl-8 pr-3" },
} as const;

// Manual 04 §7. Unifica las variantes w-44/w-48/w-56/ancho completo del proyecto original.
export function SearchInput({ size = "sm", fullWidth, className = "", ...rest }: SearchInputProps) {
  return (
    <div className={`relative ${fullWidth ? "w-full" : "w-48"} ${className}`}>
      <Search className={`pointer-events-none absolute top-1/2 -translate-y-1/2 text-(--text-muted) ${SIZE[size].icon}`} />
      <input
        type="search"
        className={`w-full rounded border border-(--border-color) bg-(--bg-primary) text-xs text-(--text-primary) placeholder:text-(--text-muted) transition-colors ${SIZE[size].input}`}
        {...rest}
      />
    </div>
  );
}
