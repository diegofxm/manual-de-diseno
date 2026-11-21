import { useId } from "react";
import { AlertTriangle, HelpCircle } from "lucide-react";
import { Button } from "./Button";
import { Modal } from "./Modal";

export interface ConfirmRequest {
  message: string;
  title?: string;
  tone?: "danger" | "default";
  confirmLabel?: string;
}

interface ConfirmDialogProps extends ConfirmRequest {
  onConfirm: () => void;
  onCancel: () => void;
}

// Manual 04 §16. Reemplaza window.confirm. Se usa vía useConfirm() (context/ConfirmContext.tsx).
export function ConfirmDialog({ message, title, tone = "default", confirmLabel, onConfirm, onCancel }: ConfirmDialogProps) {
  const messageId = useId();
  return (
    <Modal onClose={onCancel} size="sm" padded={false} describedBy={messageId}>
      <div className="flex flex-col items-center gap-3 p-5 text-center">
        {tone === "danger" ? (
          <AlertTriangle className="h-8 w-8 text-(--color-danger-text)" />
        ) : (
          <HelpCircle className="h-8 w-8 text-(--accent-primary)" />
        )}
        <div className="flex flex-col gap-1">
          {title && <h2 className="text-sm font-semibold text-(--text-primary)">{title}</h2>}
          <p id={messageId} className="text-xs text-(--text-secondary)">
            {message}
          </p>
        </div>
      </div>
      <div className="flex justify-end gap-2 border-t border-(--border-light) p-3">
        <Button variant="secondary" onClick={onCancel}>
          Cancelar
        </Button>
        <Button variant={tone === "danger" ? "danger" : "primary"} onClick={onConfirm} autoFocus>
          {confirmLabel ?? (tone === "danger" ? "Eliminar" : "Confirmar")}
        </Button>
      </div>
    </Modal>
  );
}
