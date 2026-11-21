import type { StatusTone } from "../components/ui/StatusPill";

// Patrón: cada módulo define UNA vez su mapa estado → { tone, label } y lo importa en listado,
// editor y dashboard. Tonos según manual 04 §11:
//   neutral = borrador/inactivo · info = en curso/esperando · success = completado/aceptado
//   warning = requiere revisión/por vencer · danger = rechazado/anulado/vencido

export type PurchaseStatus = "draft" | "confirmed" | "received" | "cancelled";

export const PURCHASE_STATUS: Record<PurchaseStatus, { tone: StatusTone; label: string }> = {
  draft: { tone: "neutral", label: "Borrador" },
  confirmed: { tone: "info", label: "Confirmada" },
  received: { tone: "success", label: "Recibida" },
  cancelled: { tone: "danger", label: "Anulada" },
};

// Uso: <StatusPill {...PURCHASE_STATUS[p.status]} />
