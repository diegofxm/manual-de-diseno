import { useEffect, useId, type ReactNode } from "react";
import { X } from "lucide-react";
import { useMounted } from "../../hooks/useMounted";

export type ModalSize = "sm" | "md" | "lg" | "xl";

const SIZE: Record<ModalSize, string> = {
  sm: "max-w-sm", // 384px — confirmaciones, formularios de 1–2 campos
  md: "max-w-md", // 448px — captura (registrar pago, ajuste, enviar correo)
  lg: "max-w-lg", // 512px — con lista (conciliar, plan)
  xl: "max-w-2xl", // 672px — contenido ancho (sincronizar rangos)
};

interface ModalProps {
  onClose: () => void;
  title?: ReactNode;
  /** Ícono lucide de 16px junto al título: <Mail className="h-4 w-4 text-(--accent-primary)" /> */
  icon?: ReactNode;
  description?: ReactNode;
  footer?: ReactNode;
  size?: ModalSize;
  /** false = sin padding ni header (ConfirmDialog arma su propio cuerpo). */
  padded?: boolean;
  /** id del texto que describe el diálogo (aria-describedby). */
  describedBy?: string;
  children?: ReactNode;
}

// Manual 04 §15. Único modal de la app: overlay negro 50%, tarjeta bg-secondary rounded-lg, entrada
// 200ms (fade + scale 95→100), cierra con overlay, X o Escape. Máx. 90% del alto con scroll interno.
export function Modal({ onClose, title, icon, description, footer, size = "md", padded = true, describedBy, children }: ModalProps) {
  const mounted = useMounted();
  const titleId = useId();

  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      if (e.key === "Escape") onClose();
    }
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [onClose]);

  return (
    <div
      className={`fixed inset-0 z-50 flex items-center justify-center p-4 transition-all duration-200 ${mounted ? "bg-black/50" : "bg-black/0"}`}
      onClick={onClose}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby={title ? titleId : undefined}
        aria-describedby={describedBy}
        onClick={(e) => e.stopPropagation()}
        className={`max-h-[90vh] w-full overflow-y-auto rounded-lg border border-(--border-color) bg-(--bg-secondary) shadow-xl transition-all duration-200 ${SIZE[size]} ${
          padded ? "p-5" : ""
        } ${mounted ? "scale-100 opacity-100" : "scale-95 opacity-0"}`}
      >
        {padded && title && (
          <div className="mb-4 flex items-center justify-between gap-2">
            <div className="flex min-w-0 items-center gap-2">
              {icon}
              <h2 id={titleId} className="truncate text-sm font-semibold text-(--text-primary)">
                {title}
              </h2>
            </div>
            <button
              type="button"
              onClick={onClose}
              aria-label="Cerrar"
              title="Cerrar"
              className="shrink-0 rounded p-1 text-(--text-muted) transition-colors hover:bg-(--bg-hover) hover:text-(--text-primary)"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        )}
        {padded && description && <p className="mb-3 text-xs text-(--text-secondary)">{description}</p>}
        {children}
        {padded && footer && <div className="mt-5 flex justify-end gap-2">{footer}</div>}
      </div>
    </div>
  );
}
