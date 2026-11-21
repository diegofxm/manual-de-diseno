import { AlertCircle, AlertTriangle, CheckCircle2, Info } from "lucide-react";
import type { ReactNode } from "react";

export type BannerTone = "success" | "danger" | "warning" | "info";

const TONE_CLASSES: Record<BannerTone, string> = {
  success: "bg-(--color-success-bg) border-(--color-success-border) text-(--color-success-text)",
  danger: "bg-(--color-danger-bg) border-(--color-danger-border) text-(--color-danger-text)",
  warning: "bg-(--color-warning-bg) border-(--color-warning-border) text-(--color-warning-text)",
  info: "bg-(--color-info-bg) border-(--color-info-border) text-(--color-info-text)",
};

const TONE_ICONS: Record<BannerTone, ReactNode> = {
  success: <CheckCircle2 className="h-4 w-4 shrink-0" />,
  danger: <AlertCircle className="h-4 w-4 shrink-0" />,
  warning: <AlertTriangle className="h-4 w-4 shrink-0" />,
  info: <Info className="h-4 w-4 shrink-0" />,
};

// Manual 04 §13. Mensaje persistente sobre el ESTADO de la página. Para el resultado de una acción: toast.
export function Banner({ tone, children, className = "" }: { tone: BannerTone; children: ReactNode; className?: string }) {
  return (
    <div
      role={tone === "danger" ? "alert" : "status"}
      className={`flex items-start gap-2 rounded border px-3 py-2.5 text-xs ${TONE_CLASSES[tone]} ${className}`}
    >
      {TONE_ICONS[tone]}
      <div className="min-w-0 flex-1">{children}</div>
    </div>
  );
}
