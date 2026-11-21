import type { ReactNode } from "react";

export interface TotalsRow {
  label: ReactNode;
  value: ReactNode;
  /** Deducción (retención): valor en rojo con prefijo "− " que pone quien llama. */
  deduction?: boolean;
  /** Fila de total: borde superior + semibold. */
  total?: boolean;
}

// Manual 04 §23. En formularios va a la derecha:
//   <section className="grid grid-cols-12 gap-3 border-t border-(--border-color) pt-3">
//     <div className="col-span-12 sm:col-span-4 sm:col-start-9"><TotalsBox rows={…} /></div>
//   </section>
export function TotalsBox({ rows }: { rows: TotalsRow[] }) {
  return (
    <div className="flex flex-col gap-1 rounded border border-(--border-color) bg-(--bg-primary) p-3 text-xs">
      {rows.map((r, i) => (
        <div key={i} className={`flex justify-between gap-3 ${r.total ? "border-t border-(--border-color) pt-1 font-semibold" : ""}`}>
          <span className={r.total ? "text-(--text-primary)" : "text-(--text-secondary)"}>{r.label}</span>
          <span className={`font-mono ${r.deduction ? "text-(--color-danger-text)" : "text-(--text-primary)"}`}>{r.value}</span>
        </div>
      ))}
    </div>
  );
}

// Totales en línea para vistas de solo lectura: "Subtotal: $ … · Impuestos: $ … · A pagar: $ …".
export function InlineTotals({ rows }: { rows: TotalsRow[] }) {
  return (
    <div className="flex flex-wrap justify-end gap-4 text-xs text-(--text-secondary)">
      {rows.map((r, i) => (
        <span key={i} className={r.total ? "font-semibold" : undefined}>
          {r.label}:{" "}
          <span className={`font-mono ${r.deduction ? "text-(--color-danger-text)" : "text-(--text-primary)"}`}>{r.value}</span>
        </span>
      ))}
    </div>
  );
}
