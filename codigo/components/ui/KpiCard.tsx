import type { ReactElement, ReactNode } from "react";
import { cloneElement } from "react";
import { ArrowRight } from "lucide-react";
import { Card } from "./Card";

interface KpiCardProps {
  label: string;
  value: ReactNode;
  /** Ícono lucide sin clases: se pinta 14px en el acento a la derecha del label. */
  icon?: ReactElement<{ className?: string }>;
  /** Tendencia (de lib/formatters.pctDelta) — verde si positive. */
  trend?: { label: string; positive: boolean } | null;
  /** Texto de detalle cuando no hay tendencia ("sin confirmar", "de 4 registradas"). */
  detail?: ReactNode;
  /** Colorea el valor: danger (stock bajo, vencido) o success (resultado positivo). */
  valueTone?: "danger" | "success";
  /** Valores monetarios en tablas-resumen (cartera): font-mono. */
  mono?: boolean;
}

// Manual 04 §24. Fila de 4: <div className="mb-4 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">.
export function KpiCard({ label, value, icon, trend, detail, valueTone, mono }: KpiCardProps) {
  const valueColor =
    valueTone === "danger" ? "text-(--color-danger-text)" : valueTone === "success" ? "text-(--color-success-text)" : "text-(--text-primary)";
  return (
    <Card className="p-4">
      <div className="flex items-center justify-between gap-2 text-xs font-semibold uppercase tracking-wider text-(--text-muted)">
        {label}
        {icon && cloneElement(icon, { className: "h-3.5 w-3.5 shrink-0 text-(--accent-primary)" })}
      </div>
      <div className={`mt-2 text-xl font-bold tabular-nums ${mono ? "font-mono" : ""} ${valueColor}`}>{value}</div>
      {trend ? (
        <div className={`mt-1 text-xs ${trend.positive ? "text-(--color-success-text)" : "text-(--color-danger-text)"}`}>{trend.label} vs mes anterior</div>
      ) : detail ? (
        <div className="mt-1 text-xs text-(--text-secondary)">{detail}</div>
      ) : null}
    </Card>
  );
}

interface ShortcutCardProps {
  title: string;
  value: ReactNode;
  caption: string;
  valueTone?: "danger";
  newLabel?: string;
  onNew?: () => void;
  viewLabel?: string;
  onView: () => void;
}

// Fila de 3 bajo los KPIs: <div className="mb-4 grid grid-cols-1 gap-3 sm:grid-cols-3">.
export function ShortcutCard({ title, value, caption, valueTone, newLabel, onNew, viewLabel = "Ver", onView }: ShortcutCardProps) {
  return (
    <Card className="flex flex-col p-4">
      <div className="text-xs font-semibold text-(--text-primary)">{title}</div>
      <div className={`mt-2 text-lg font-bold tabular-nums ${valueTone === "danger" ? "text-(--color-danger-text)" : "text-(--text-primary)"}`}>{value}</div>
      <span className="mt-0.5 text-xs text-(--text-muted)">{caption}</span>
      <div
        className={`mt-3 flex flex-1 items-end gap-2 border-t border-(--border-light) pt-2 text-xs ${onNew ? "justify-between" : "justify-end"}`}
      >
        {onNew && (
          <button type="button" onClick={onNew} className="font-medium text-(--accent-primary) hover:underline">
            {newLabel}
          </button>
        )}
        <button type="button" onClick={onView} className="flex items-center gap-1 text-(--text-secondary) transition-colors hover:text-(--accent-primary)">
          {viewLabel} <ArrowRight className="h-3 w-3" />
        </button>
      </div>
    </Card>
  );
}

// Cabecera de un widget/tarjeta de dashboard: eyebrow a la izquierda, acción o nota a la derecha.
export function WidgetHeader({ title, action }: { title: string; action?: ReactNode }) {
  return (
    <div className="mb-2 flex items-center justify-between gap-2">
      <h2 className="text-xs font-semibold uppercase tracking-wider text-(--text-muted)">{title}</h2>
      {action}
    </div>
  );
}

// "Ver todos →" de los widgets.
export function SeeAllLink({ onClick, children = "Ver todos" }: { onClick: () => void; children?: ReactNode }) {
  return (
    <button type="button" onClick={onClick} className="flex items-center gap-1 text-xs text-(--accent-primary) hover:underline">
      {children} <ArrowRight className="h-3 w-3" />
    </button>
  );
}
