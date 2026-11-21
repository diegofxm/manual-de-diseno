import { createContext, useCallback, useContext, useMemo, useState, type ReactNode } from "react";
import { ConfirmDialog, type ConfirmRequest } from "../components/ui/ConfirmDialog";

interface PendingConfirm extends ConfirmRequest {
  resolve: (confirmed: boolean) => void;
}

type ConfirmFn = (message: string, options?: Omit<ConfirmRequest, "message">) => Promise<boolean>;

const ConfirmContext = createContext<ConfirmFn | null>(null);

// Mismo contrato que window.confirm, pero con el diseño de la app:
//   if (!(await confirm("¿Eliminar este borrador?", { tone: "danger" }))) return;
export function ConfirmProvider({ children }: { children: ReactNode }) {
  const [pending, setPending] = useState<PendingConfirm | null>(null);

  const confirm = useCallback<ConfirmFn>(
    (message, options) => new Promise<boolean>((resolve) => setPending({ message, ...options, resolve })),
    [],
  );

  const value = useMemo(() => confirm, [confirm]);

  function settle(confirmed: boolean) {
    pending?.resolve(confirmed);
    setPending(null);
  }

  return (
    <ConfirmContext.Provider value={value}>
      {children}
      {pending && (
        <ConfirmDialog
          message={pending.message}
          title={pending.title}
          tone={pending.tone}
          confirmLabel={pending.confirmLabel}
          onConfirm={() => settle(true)}
          onCancel={() => settle(false)}
        />
      )}
    </ConfirmContext.Provider>
  );
}

export function useConfirm(): ConfirmFn {
  const ctx = useContext(ConfirmContext);
  if (!ctx) throw new Error("useConfirm debe usarse dentro de <ConfirmProvider>");
  return ctx;
}
