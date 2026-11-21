import { CheckCircle2, X, XCircle } from "lucide-react";
import { useMounted } from "../../hooks/useMounted";

export type ToastTone = "success" | "danger";

const TONE_CLASSES: Record<ToastTone, string> = {
  success: "bg-(--color-success-bg) border-(--color-success-border) text-(--color-success-text)",
  danger: "bg-(--color-danger-bg) border-(--color-danger-border) text-(--color-danger-text)",
};

const TONE_ICON = { success: CheckCircle2, danger: XCircle } as const;

// Manual 04 §14. Entra desde 16px a la derecha en 300ms; se va sola (ToastContext: 4s / 6s).
export function Toast({ tone, message, onClose }: { tone: ToastTone; message: string; onClose: () => void }) {
  const mounted = useMounted();
  const Icon = TONE_ICON[tone];

  return (
    <div
      role={tone === "danger" ? "alert" : "status"}
      className={`flex w-80 items-start gap-2 rounded border px-3 py-2 text-xs shadow-lg transition-all duration-300 ${TONE_CLASSES[tone]} ${
        mounted ? "translate-x-0 opacity-100" : "translate-x-4 opacity-0"
      }`}
    >
      <Icon className="mt-0.5 h-3.5 w-3.5 shrink-0" />
      <p className="flex-1">{message}</p>
      <button type="button" onClick={onClose} aria-label="Cerrar" className="shrink-0 opacity-70 transition-opacity hover:opacity-100">
        <X className="h-3.5 w-3.5" />
      </button>
    </div>
  );
}
