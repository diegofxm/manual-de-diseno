import { Link } from "react-router";
import { ChevronRight } from "lucide-react";

export interface BreadcrumbItem {
  label: string;
  /** Ruta real a la que navegar. */
  to?: string;
  /** Volver dentro de la MISMA ruta (cerrar un formulario inline sin URL propia). */
  onClick?: () => void;
  /** Solo último ítem: cuando el label es un número de documento que el h1 ya repite. */
  muted?: boolean;
}

// Subrayado siempre visible para que un paso clicable se note sin depender del color.
const LINK_CLASSES =
  "text-(--accent-primary) underline decoration-(--accent-primary)/40 underline-offset-2 transition-colors hover:text-(--accent-hover) hover:decoration-(--accent-hover)";

// Manual 03 §5. Único componente de migas. Con un solo ítem no renderiza nada (el sidebar ya ubica).
export function Breadcrumbs({ items }: { items: BreadcrumbItem[] }) {
  if (items.length < 2) return null;
  return (
    <nav aria-label="Migas de pan" className="mb-1 flex flex-wrap items-center gap-1 text-xs">
      {items.map((item, i) => {
        const isLast = i === items.length - 1;
        return (
          <span key={i} className="flex items-center gap-1">
            {i > 0 && <ChevronRight className="h-3 w-3 shrink-0 text-(--text-muted) opacity-60" />}
            {!isLast && item.to ? (
              <Link to={item.to} className={LINK_CLASSES}>
                {item.label}
              </Link>
            ) : !isLast && item.onClick ? (
              <button type="button" onClick={item.onClick} className={LINK_CLASSES}>
                {item.label}
              </button>
            ) : (
              <span
                aria-current={isLast ? "page" : undefined}
                className={isLast && !item.muted ? "font-medium text-(--text-primary)" : "text-(--text-muted)"}
              >
                {item.label}
              </span>
            )}
          </span>
        );
      })}
    </nav>
  );
}
