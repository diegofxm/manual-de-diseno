// Formatos de presentación (manual 05 §9). Ajustar locale/moneda/zona al proyecto destino.

const LOCALE = "es-CO";
const CURRENCY = "COP";
const BUSINESS_TIMEZONE = "America/Bogota";

export const formatMoney = new Intl.NumberFormat(LOCALE, {
  style: "currency",
  currency: CURRENCY,
  maximumFractionDigits: 2,
});

// Fecha de calendario (sin hora significativa: emisión, vencimiento…) como DD/MM/AAAA, armada a
// mano desde "YYYY-MM-DD". NO pasar por new Date(str): "2026-08-04" se interpreta como medianoche
// UTC y en una zona negativa se muestra un día antes.
export function formatDateOnly(value: string | null | undefined): string {
  if (!value) return "—";
  const match = /^(\d{4})-(\d{2})-(\d{2})/.exec(value);
  if (!match) return value;
  const [, y, m, d] = match;
  return `${d}/${m}/${y}`;
}

// Timestamp con hora (auditoría): "21 nov 2026 · 14:05".
export function formatDateTime(value: string): string {
  const date = new Date(value);
  const day = date.toLocaleDateString(LOCALE, { day: "2-digit", month: "short", year: "numeric" });
  const time = date.toLocaleTimeString(LOCALE, { hour: "2-digit", minute: "2-digit" });
  return `${day} · ${time}`;
}

// "Hoy" en la zona del negocio como YYYY-MM-DD (nunca new Date().toISOString().slice(0, 10)).
export function todayISO(): string {
  const parts = new Intl.DateTimeFormat("en-CA", { timeZone: BUSINESS_TIMEZONE }).formatToParts(new Date());
  const get = (type: string) => parts.find((p) => p.type === type)?.value ?? "";
  return `${get("year")}-${get("month")}-${get("day")}`;
}

// Tendencia contra el periodo anterior para KpiCard: "+12%", "−5%", "nuevo" o null si ambos son 0.
export function pctDelta(current: number, previous: number): { label: string; positive: boolean } | null {
  if (previous === 0 && current === 0) return null;
  if (previous === 0) return { label: "nuevo", positive: true };
  const pct = Math.round(((current - previous) / previous) * 100);
  return { label: `${pct > 0 ? "+" : ""}${pct}%`, positive: pct >= 0 };
}

// Iniciales del avatar del Navbar (máx. 2 letras).
export function initials(name: string | undefined): string {
  if (!name) return "?";
  const [first, second] = name.trim().split(/\s+/);
  return ((first?.[0] ?? "") + (second?.[0] ?? "")).toUpperCase();
}
