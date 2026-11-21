// ─────────────────────────────────────────────────────────────────────────────────────────────
// EJEMPLO EDITABLE — no es parte del diseño. Es el menú ACORDADO para la fase actual del proyecto
// destino (manual 03 §7). Las rutas, nombres e íconos se cambian aquí sin tocar ningún componente.
// ─────────────────────────────────────────────────────────────────────────────────────────────
import { Building2, Files, Package, Settings, ShoppingCart, Users } from "lucide-react";
import type { NavGroup, NavItem } from "../components/layout/Sidebar";
import type { SubNavSection } from "../components/layout/SubNav";

// Fase actual: Documentos, Empresas, Clientes, Productos.
// Ventas se deja visible como "Próximamente" (disabled) para preparar la siguiente fase:
// al construirla, quitar `disabled: true` y descomentar su sección del SubNav.
export const NAV_GROUPS: NavGroup[] = [
  {
    title: "Operación",
    items: [
      { to: "/documents", label: "Documentos", icon: <Files />, activePrefix: "/documents" },
      { to: "/sales", label: "Ventas", icon: <ShoppingCart />, activePrefix: "/sales", disabled: true },
    ],
  },
  {
    title: "Catálogos",
    items: [
      { to: "/companies", label: "Empresas", icon: <Building2 />, activePrefix: "/companies" },
      { to: "/customers", label: "Clientes", icon: <Users />, activePrefix: "/customers" },
      { to: "/products", label: "Productos", icon: <Package />, activePrefix: "/products" },
    ],
  },
];

export const BOTTOM_NAV_ITEMS: NavItem[] = [
  { to: "/settings", label: "Configuración", icon: <Settings />, activePrefix: "/settings" },
];

// Ruta inicial: no hay página de Inicio. "/" redirige al primer módulo:
//   <Route path="/" element={<Navigate to={HOME_ROUTE} replace />} />
export const HOME_ROUTE = "/documents";

// Secciones con subpáginas. La primera pestaña de cada una es SIEMPRE "Panel" (sus estadísticas),
// que es lo que se ve al hacer clic en el ítem del Sidebar.
export const SUB_NAV_SECTIONS: SubNavSection[] = [
  {
    prefix: "/documents",
    items: [
      { to: "/documents", label: "Panel", end: true },
      { to: "/documents/invoices", label: "Factura Electrónica", color: "var(--doc-fe)" },
      { to: "/documents/credit-notes", label: "Nota Crédito", color: "var(--doc-nc)" },
      { to: "/documents/debit-notes", label: "Nota Débito", color: "var(--doc-nd)" },
      { to: "/documents/support-documents", label: "Documento Soporte", color: "var(--doc-ds)" },
      { to: "/documents/adjustment-notes", label: "Nota de Ajuste", color: "var(--doc-na)" },
    ],
  },
  // Fase siguiente — Ventas:
  // {
  //   prefix: "/sales",
  //   items: [
  //     { to: "/sales", label: "Panel", end: true },
  //     { to: "/sales/quotes", label: "Cotizaciones" },
  //     { to: "/sales/orders", label: "Ventas" },
  //     { to: "/sales/receivables", label: "Cartera" },
  //   ],
  // },
  {
    prefix: "/settings",
    items: [
      { to: "/settings/general", label: "General" },
      { to: "/settings/account", label: "Mi cuenta" },
      { to: "/settings/company", label: "Empresa" },
    ],
  },
];
