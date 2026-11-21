import type { ReactNode } from "react";

// Manual 04 §25. Campo de solo lectura: label secondary (sin font-medium) + valor primary.
//   <div className="grid grid-cols-12 gap-3 text-xs">
//     <DetailField className="col-span-6 sm:col-span-3" label="Cliente" value="ACME" sub="NIT 900123456" />
//     <DetailField className="col-span-12" label="CUFE" value={cufe} mono breakAll />
//   </div>
export function DetailField({
  label,
  value,
  sub,
  mono,
  breakAll,
  className = "",
}: {
  label: string;
  value: ReactNode;
  sub?: ReactNode;
  mono?: boolean;
  breakAll?: boolean;
  className?: string;
}) {
  return (
    <div className={`text-xs ${className}`}>
      <span className="block text-(--text-secondary)">{label}</span>
      <p className={`text-(--text-primary) ${mono ? "font-mono" : ""} ${breakAll ? "break-all" : ""}`}>{value ?? "—"}</p>
      {sub && <p className="text-(--text-muted)">{sub}</p>}
    </div>
  );
}

// Caja de datos configurados (software, certificado, discrepancia). Etiqueta de ancho fijo w-24 (96px).
export function KeyValueList({ rows }: { rows: { label: string; value: ReactNode; mono?: boolean; secondary?: boolean }[] }) {
  return (
    <div className="flex flex-col gap-1.5 rounded border border-(--border-color) bg-(--bg-primary) px-3 py-2.5 text-xs">
      {rows.map((r) => (
        <div key={r.label} className="flex items-center gap-2">
          <span className="w-24 shrink-0 text-(--text-muted)">{r.label}</span>
          <span className={`${r.secondary ? "text-(--text-secondary)" : "text-(--text-primary)"} ${r.mono ? "font-mono" : ""}`}>{r.value}</span>
        </div>
      ))}
    </div>
  );
}
