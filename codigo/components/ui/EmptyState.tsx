import type { ReactElement, ReactNode } from "react";
import { cloneElement } from "react";

interface EmptyStateProps {
  children: ReactNode;
  /** page: lista/página (izquierda, secondary) · card: dentro de tarjeta (centrado, muted) · panel: con ícono (paneles flotantes) */
  variant?: "page" | "card" | "panel";
  /** Solo variant="panel": ícono lucide sin clases, se pinta 24px muted. */
  icon?: ReactElement<{ className?: string }>;
}

// Manual 04 §20. El texto dice qué hacer ("Todavía no has creado ninguna factura.").
export function EmptyState({ children, variant = "page", icon }: EmptyStateProps) {
  if (variant === "card") return <p className="py-4 text-center text-xs text-(--text-muted)">{children}</p>;
  if (variant === "panel")
    return (
      <div className="flex flex-col items-center gap-2 px-4 py-8 text-center">
        {icon && cloneElement(icon, { className: "h-6 w-6 text-(--text-muted)" })}
        <p className="text-xs text-(--text-muted)">{children}</p>
      </div>
    );
  return <p className="text-xs text-(--text-secondary)">{children}</p>;
}
