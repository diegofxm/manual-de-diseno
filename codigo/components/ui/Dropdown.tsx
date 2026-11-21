import { useCallback, useRef, useState, type ReactNode } from "react";
import { useClickOutside } from "../../hooks/useClickOutside";

interface DropdownProps {
  /** Disparador. Recibe el estado para aria-expanded y el toggle. */
  trigger: (props: { open: boolean; toggle: () => void }) => ReactNode;
  /** Contenido del panel. Recibe close para cerrar al elegir un ítem. */
  children: (close: () => void) => ReactNode;
  /** Ancho del panel: "w-48" (menú de cuenta), "w-52", "w-80" (notificaciones). */
  width?: string;
  align?: "right" | "left";
}

// Manual 04 §18 y 02 §2.2. El panel queda montado y transiciona opacity+scale en 150ms ease-out;
// cierra con clic fuera, Escape o al elegir.
export function Dropdown({ trigger, children, width = "w-48", align = "right" }: DropdownProps) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  const close = useCallback(() => setOpen(false), []);
  const toggle = useCallback(() => setOpen((o) => !o), []);
  useClickOutside(ref, open, close);

  return (
    <div ref={ref} className="relative">
      {trigger({ open, toggle })}
      <div
        aria-hidden={!open}
        className={`absolute top-full z-30 mt-1 ${width} ${align === "right" ? "right-0 origin-top-right" : "left-0 origin-top-left"} rounded border border-(--border-light) bg-(--bg-secondary) text-(--text-primary) shadow-lg transition-all duration-150 ease-out ${
          open ? "scale-100 opacity-100" : "pointer-events-none scale-95 opacity-0"
        }`}
      >
        {children(close)}
      </div>
    </div>
  );
}

// Ítem de menú estándar. `danger` para acciones destructivas (Cerrar sesión).
export function DropdownItem({
  icon,
  children,
  onClick,
  danger,
  divided,
}: {
  icon?: ReactNode;
  children: ReactNode;
  onClick?: () => void;
  danger?: boolean;
  divided?: boolean;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`flex w-full items-center gap-1.5 px-3 py-2 text-left text-xs transition-colors hover:bg-(--bg-hover) ${
        danger ? "text-(--color-danger)" : "text-(--text-primary)"
      } ${divided ? "border-t border-(--border-light)" : ""}`}
    >
      {icon}
      {children}
    </button>
  );
}

// Título de grupo dentro de un menú.
export function DropdownLabel({ children }: { children: ReactNode }) {
  return <p className="px-3 pb-1 pt-2 text-[10px] font-semibold uppercase tracking-wider text-(--text-muted)">{children}</p>;
}
