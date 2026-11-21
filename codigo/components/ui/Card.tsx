import type { HTMLAttributes, ReactNode } from "react";

// Manual 04 §3. Contenedor grande: rounded-lg (8px), borde, sin sombra. El padding lo pone quien la usa
// (p-4 estándar, p-3 compacta).
export function Card({ className = "", children, ...rest }: HTMLAttributes<HTMLDivElement>) {
  return (
    <div className={`rounded-lg border border-(--border-color) bg-(--bg-secondary) ${className}`} {...rest}>
      {children}
    </div>
  );
}

// Encabezado con divisor (tarjetas de auth, onboarding). Ícono h-4/h-5 + título; `actions` a la derecha.
export function CardHeader({ icon, title, actions }: { icon?: ReactNode; title: ReactNode; actions?: ReactNode }) {
  return (
    <div className="flex items-center justify-between gap-2 border-b border-(--border-light) px-4 py-3">
      <div className="flex items-center gap-2">
        {icon}
        <h2 className="text-sm font-semibold text-(--text-primary)">{title}</h2>
      </div>
      {actions}
    </div>
  );
}

// Título + descripción + acciones dentro de una Card de configuración (manual 05 §6).
export function CardSection({
  title,
  description,
  actions,
  children,
  className = "",
}: {
  title: ReactNode;
  description?: ReactNode;
  actions?: ReactNode;
  children?: ReactNode;
  className?: string;
}) {
  return (
    <Card className={`flex flex-col gap-3 p-4 ${className}`}>
      <div className="flex flex-wrap items-center justify-between gap-2">
        <h2 className="text-xs font-semibold text-(--text-primary)">{title}</h2>
        {actions && <div className="flex items-center gap-2">{actions}</div>}
      </div>
      {description && <p className="text-xs text-(--text-secondary)">{description}</p>}
      {children}
    </Card>
  );
}
