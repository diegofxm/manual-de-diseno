import { useEffect, useState, type ReactNode } from "react";
import { Outlet, useLocation } from "react-router";
import { STORAGE_KEYS } from "../../lib/storageKeys";
import { Navbar } from "./Navbar";
import { Sidebar, type NavGroup, type NavItem } from "./Sidebar";
import { SubNav, type SubNavSection } from "./SubNav";

function readCollapsed(): boolean {
  try {
    const saved = localStorage.getItem(STORAGE_KEYS.sidebarCollapsed);
    if (saved !== null) return saved === "true";
  } catch {
    /* sin almacenamiento: usar el default por ancho */
  }
  return window.innerWidth < 1024; // tablet y pantalla dividida arrancan colapsados
}

interface AppShellProps {
  brandName: string;
  navGroups: NavGroup[];
  bottomNavItems?: NavItem[];
  subNavSections?: SubNavSection[];
  contextLabel?: string;
  user?: { name: string; email: string };
  onLogout: () => void;
  /** Botones extra del Navbar (NotificationBell…). */
  navbarActions?: ReactNode;
}

// Manual 03 §1. Solo <main> hace scroll. En < 768px el sidebar es un drawer que no tapa el Navbar.
// Usar como elemento de una ruta padre: <Route element={<AppShell …/>}> … </Route>
export function AppShell({ brandName, navGroups, bottomNavItems, subNavSections = [], contextLabel, user, onLogout, navbarActions }: AppShellProps) {
  const location = useLocation();
  const [collapsed, setCollapsed] = useState(readCollapsed);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    setMobileOpen(false);
  }, [location.pathname]);

  function toggleSidebar() {
    if (window.innerWidth < 768) {
      setMobileOpen((o) => !o);
      return;
    }
    setCollapsed((c) => {
      const next = !c;
      try {
        localStorage.setItem(STORAGE_KEYS.sidebarCollapsed, String(next));
      } catch {
        /* ignorar */
      }
      return next;
    });
  }

  return (
    <div className="flex h-screen flex-col">
      <Navbar brandName={brandName} onToggleSidebar={toggleSidebar} contextLabel={contextLabel} user={user} onLogout={onLogout} actions={navbarActions} />
      <div className="relative flex flex-1 overflow-hidden">
        <div className="hidden h-full shrink-0 md:flex">
          <Sidebar collapsed={collapsed} groups={navGroups} bottomItems={bottomNavItems} />
        </div>

        <div
          className={`absolute inset-0 z-40 flex transition-opacity duration-200 md:hidden ${
            mobileOpen ? "pointer-events-auto opacity-100" : "pointer-events-none opacity-0"
          }`}
          aria-hidden={!mobileOpen}
        >
          <div className={`shrink-0 shadow-xl transition-transform duration-200 ${mobileOpen ? "translate-x-0" : "-translate-x-full"}`}>
            <Sidebar collapsed={false} groups={navGroups} bottomItems={bottomNavItems} />
          </div>
          <div className="flex-1 bg-black/50" onClick={() => setMobileOpen(false)} />
        </div>

        <div className="flex min-w-0 flex-1 flex-col overflow-hidden">
          <SubNav sections={subNavSections} />
          <main className="flex-1 overflow-auto bg-(--bg-primary)">
            <Outlet />
          </main>
        </div>
      </div>
    </div>
  );
}
