import type { ReactElement, ReactNode } from "react";
import { cloneElement } from "react";
import { Breadcrumbs, type BreadcrumbItem } from "./Breadcrumbs";

interface PageHeaderProps {
  /** Ícono lucide de la sección SIN clases: <Users />. Se pinta 16px en el acento. */
  icon: ReactElement<{ className?: string }>;
  title: ReactNode;
  subtitle?: ReactNode;
  breadcrumbs?: BreadcrumbItem[];
  /** InfoTip u otro adorno junto al título. */
  titleAddon?: ReactNode;
  /** StatusPill primero, luego botones (gap-1.5). */
  actions?: ReactNode;
}

// Manual 03 §6. Migas (mb-1) → h1 text-sm semibold con ícono → acciones a la derecha desde 1024px.
export function PageHeader({ icon, title, subtitle, breadcrumbs, titleAddon, actions }: PageHeaderProps) {
  return (
    <>
      {breadcrumbs && <Breadcrumbs items={breadcrumbs} />}
      <div className="mb-3 flex flex-col gap-2 lg:flex-row lg:items-center lg:justify-between">
        <div className="min-w-0">
          <div className="flex items-center gap-2">
            <h1 className="flex items-center gap-2 text-sm font-semibold text-(--text-primary)">
              {cloneElement(icon, { className: "h-4 w-4 shrink-0 text-(--accent-primary)" })}
              {title}
            </h1>
            {titleAddon}
          </div>
          {subtitle && <p className="mt-0.5 text-xs text-(--text-secondary)">{subtitle}</p>}
        </div>
        {actions && <div className="flex flex-wrap items-center gap-1.5">{actions}</div>}
      </div>
    </>
  );
}
