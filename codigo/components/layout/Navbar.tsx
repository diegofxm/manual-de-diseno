import type { ReactNode } from "react";
import { Link } from "react-router";
import { ChevronDown, LogOut, Menu, Server, UserCircle } from "lucide-react";
import { BrandLockup } from "../brand/BrandLogo";
import { Dropdown, DropdownItem } from "../ui/Dropdown";
import { initials } from "../../lib/formatters";

interface NavbarProps {
  brandName: string;
  onToggleSidebar: () => void;
  /** Contexto activo (empresa, sede, proyecto). Se muestra desde 640px. */
  contextLabel?: string;
  /** Prefijo del contexto ("Empresa:"). */
  contextPrefix?: string;
  user?: { name: string; email: string };
  onLogout: () => void;
  /** Ruta de "Mi cuenta". */
  accountTo?: string;
  /** Botones-ícono extra a la izquierda del menú de cuenta (IconButton tone="onDark" size="lg", NotificationBell). */
  actions?: ReactNode;
}

function HamburgerCell({ onClick, className }: { onClick: () => void; className: string }) {
  return (
    <div className={`w-10 shrink-0 items-center justify-center self-stretch border-r border-white/15 ${className}`}>
      <button
        type="button"
        onClick={onClick}
        title="Menú"
        aria-label="Abrir menú de navegación"
        className="rounded p-1.5 opacity-70 transition-colors hover:bg-white/10 hover:opacity-100"
      >
        <Menu className="h-4 w-4" />
      </button>
    </div>
  );
}

// Manual 03 §2. 40px, única franja oscura. La celda de marca mide 192px = ancho del sidebar expandido,
// y la hamburguesa 40px = sidebar colapsado, así los bordes quedan alineados.
export function Navbar({ brandName, onToggleSidebar, contextLabel, contextPrefix = "Empresa:", user, onLogout, accountTo = "/settings/account", actions }: NavbarProps) {
  return (
    <header className="flex h-10 shrink-0 items-stretch bg-(--navbar-bg) text-(--navbar-text)">
      {/* Escritorio: celda de marca w-48 */}
      <div className="hidden w-48 shrink-0 items-center md:flex">
        <HamburgerCell onClick={onToggleSidebar} className="flex" />
        <Link to="/" className="px-3">
          <BrandLockup name={brandName} />
        </Link>
      </div>

      {/* Móvil: hamburguesa sola */}
      <HamburgerCell onClick={onToggleSidebar} className="flex md:hidden" />

      {contextLabel && <span className="hidden h-4 w-px self-center bg-(--navbar-text) opacity-30 md:block" />}

      <div className="flex min-w-0 flex-1 items-center justify-between px-3">
        <div className="flex min-w-0 items-center gap-3">
          <Link to="/" className="flex shrink-0 md:hidden">
            <BrandLockup name={brandName} />
          </Link>
          {contextLabel && (
            <div className="hidden min-w-0 items-center gap-1.5 text-xs opacity-70 sm:flex">
              <Server className="h-3.5 w-3.5 shrink-0" />
              <span className="shrink-0">{contextPrefix}</span>
              <span className="truncate font-mono">{contextLabel}</span>
            </div>
          )}
        </div>

        <div className="flex items-center gap-1">
          {actions}
          <Dropdown
            width="w-48"
            trigger={({ open, toggle }) => (
              <button
                type="button"
                onClick={toggle}
                title={user?.name}
                aria-label={`Menú de cuenta${user?.name ? ` de ${user.name}` : ""}`}
                aria-haspopup="menu"
                aria-expanded={open}
                className="flex items-center gap-1 rounded px-1.5 py-1 transition-colors hover:bg-white/10"
              >
                <span className="flex h-5 w-5 items-center justify-center rounded-full bg-(--accent-primary) text-[10px] font-semibold text-white">
                  {initials(user?.name)}
                </span>
                <ChevronDown className="h-3 w-3" />
              </button>
            )}
          >
            {(close) => (
              <>
                <div className="border-b border-(--border-light) px-3 py-2">
                  <p className="text-xs font-medium">{user?.name}</p>
                  <p className="text-xs text-(--text-muted)">{user?.email}</p>
                </div>
                <Link
                  to={accountTo}
                  onClick={close}
                  className="flex items-center gap-1.5 px-3 py-2 text-xs text-(--text-primary) transition-colors hover:bg-(--bg-hover)"
                >
                  <UserCircle className="h-3.5 w-3.5" />
                  Mi cuenta
                </Link>
                <DropdownItem icon={<LogOut className="h-3.5 w-3.5" />} onClick={onLogout} danger divided>
                  Cerrar sesión
                </DropdownItem>
              </>
            )}
          </Dropdown>
        </div>
      </div>
    </header>
  );
}
