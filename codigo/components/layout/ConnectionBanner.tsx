import { useState } from "react";
import { AlertTriangle } from "lucide-react";

// Manual 03 §1. Aviso global cuando el servidor no responde (no es lo mismo que una sesión inválida).
// Montarlo UNA vez, fuera de las rutas, arriba de todo.
export function ConnectionBanner({ visible, onRetry }: { visible: boolean; onRetry: () => Promise<void> }) {
  const [retrying, setRetrying] = useState(false);
  if (!visible) return null;

  async function retry() {
    setRetrying(true);
    try {
      await onRetry();
    } finally {
      setRetrying(false);
    }
  }

  return (
    <div role="alert" className="flex items-center justify-center gap-3 bg-(--color-danger-bg) px-3 py-1.5 text-xs text-(--color-danger-text)">
      <AlertTriangle className="h-3.5 w-3.5 shrink-0" />
      <span>No se pudo conectar con el servidor — tu sesión sigue activa, pero ningún dato se está cargando.</span>
      <button type="button" onClick={retry} disabled={retrying} className="font-medium underline hover:no-underline disabled:cursor-not-allowed disabled:opacity-60">
        {retrying ? "Reintentando…" : "Reintentar"}
      </button>
    </div>
  );
}
