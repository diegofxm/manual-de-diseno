import type { ReactElement } from "react";
import { cloneElement } from "react";
import { NavLink, useLocation } from "react-router";

export interface NavItem {
  to: string;
  label: string;
  /** Ícono lucide sin clases: <Home />. Se pinta 14px. */
  icon: ReactElement<{ className?: string }>;
  /** Activo en cualquier subruta que empiece con este prefijo (/sales → /sales/123). */
  activePrefix?: string;
  /** Activo solo en coincidencia exacta (p. ej. una ruta "/" que es prefijo de todas). */
  end?: boolean;
  /** Sin página todavía: visible pero "próximamente". */
  disabled?: boolean;
}

export interface NavGroup {
  /** undefined = grupo sin título (los primeros ítems sueltos). */
  title?: string;
  items: NavItem[];
}

interface SidebarProps {
  collapsed: boolean;
  /** Grupos YA filtrados por permisos/plan por quien llama. Un grupo vacío no se renderiza. */
  groups: NavGroup[];
  /** Ítems anclados abajo (Configuración). */
  bottomItems?: NavItem[];
}

function ItemLabel({ label, collapsed }: { label: string; collapsed: boolean }) {
  return (
    <span
      className={`overflow-hidden whitespace-nowrap transition-[max-width,opacity,margin-left] duration-200 ${
        collapsed ? "ml-0 max-w-0 opacity-0" : "ml-2 max-w-30 opacity-100"
      }`}
    >
      {label}
    </span>
  );
}

// Manual 03 §3. 192px ↔ 40px en 200ms. pl-1.75 (7px) centra el ícono de 14px al colapsar.
export function Sidebar({ collapsed, groups, bottomItems = [] }: SidebarProps) {
  const { pathname } = useLocation();

  function isActive(item: NavItem) {
    if (item.end) return pathname === item.to;
    return pathname.startsWith(item.activePrefix ?? item.to);
  }

  function renderItem(item: NavItem) {
    const icon = <span className="shrink-0">{cloneElement(item.icon, { className: "h-3.5 w-3.5" })}</span>;
    if (item.disabled) {
      return (
        <div
          key={item.to}
          title={collapsed ? `${item.label} (próximamente)` : "Próximamente"}
          className="flex cursor-default items-center rounded py-1.5 pl-1.75 pr-2 text-xs font-medium text-(--text-muted) opacity-60"
        >
          {icon}
          <ItemLabel label={item.label} collapsed={collapsed} />
        </div>
      );
    }
    const active = isActive(item);
    return (
      <NavLink
        key={item.to}
        to={item.to}
        title={collapsed ? item.label : undefined}
        aria-current={active ? "page" : undefined}
        className={`flex items-center rounded py-1.5 pl-1.75 pr-2 text-xs font-medium transition-colors ${
          active ? "bg-(--bg-selected) text-(--accent-primary)" : "text-(--text-secondary) hover:bg-(--bg-hover)"
        }`}
      >
        {icon}
        <ItemLabel label={item.label} collapsed={collapsed} />
      </NavLink>
    );
  }

  return (
    <aside
      className={`flex h-full flex-col overflow-hidden border-r border-(--border-color) bg-(--bg-secondary) transition-[width] duration-200 ${
        collapsed ? "w-10" : "w-48"
      }`}
    >
      <nav className="flex flex-1 flex-col gap-px overflow-y-auto p-1.5 pt-2">
        {groups
          .filter((g) => g.items.length > 0)
          .map((group, gi) => (
            <div key={group.title ?? `g${gi}`} className="flex flex-col gap-px">
              {group.title && !collapsed && (
                <div className="mt-0.5 px-1.75 text-[8.5px] font-bold uppercase tracking-wide text-(--text-muted)">{group.title}</div>
              )}
              {group.items.map(renderItem)}
            </div>
          ))}
      </nav>
      {bottomItems.length > 0 && (
        <nav className="flex flex-col gap-px border-t border-(--border-color) p-1.5">{bottomItems.map(renderItem)}</nav>
      )}
    </aside>
  );
}
