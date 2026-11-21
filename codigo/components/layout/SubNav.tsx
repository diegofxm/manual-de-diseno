import { NavLink, useLocation } from "react-router";

export interface SubNavItem {
  to: string;
  label: string;
  /** Color de identidad cuando está activa (p. ej. "var(--doc-nc)"); si no, el acento. */
  color?: string;
  /** Necesario cuando `to` es prefijo de otro ítem ("/sales" vs "/sales/quotes"). */
  end?: boolean;
}

export interface SubNavSection {
  prefix: string;
  items: SubNavItem[];
}

// Manual 03 §4. Pestañas de ruta bajo el Navbar (40px, alineadas con él). La primera suele ser "Panel".
export function SubNav({ sections }: { sections: SubNavSection[] }) {
  const { pathname } = useLocation();
  const section = sections.find((s) => pathname.startsWith(s.prefix));
  if (!section) return null;

  return (
    <nav className="flex h-10 shrink-0 overflow-x-auto border-b border-(--border-color) bg-(--bg-secondary) px-1">
      {section.items.map((item) => (
        <NavLink
          key={item.to}
          to={item.to}
          end={item.end}
          className={({ isActive }) =>
            `inline-flex h-full shrink-0 items-center gap-1.5 border-b-2 px-3 text-xs font-medium transition-colors ${
              isActive
                ? `-mb-px ${item.color ? "border-current" : "border-(--accent-primary) text-(--accent-primary)"}`
                : "border-transparent text-(--text-secondary) hover:text-(--text-primary)"
            }`
          }
          style={({ isActive }) => (item.color && isActive ? { color: item.color } : undefined)}
        >
          {item.label}
        </NavLink>
      ))}
    </nav>
  );
}
