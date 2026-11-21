// Clases de tabla canónicas (manual 04 §22). Se usan como constantes en vez de un componente <Table>
// porque cada listado arma sus columnas a mano y así el JSX queda legible:
//
//   <div className={TABLE.wrapper}>
//     <table className={TABLE.table}>
//       <thead className={TABLE.thead}><tr><th className={TABLE.th}>Número</th>…<th className={TABLE.thAction} /></tr></thead>
//       <tbody>{rows.map((r, i) => (
//         <tr key={r.id} className={rowClass(i, { clickable: true })} onClick={…}>
//           <td className={TABLE.tdPrimary}>…</td>
//           <td className={TABLE.tdMono}>…</td>
//         </tr>))}</tbody>
//     </table>
//   </div>

export const TABLE = {
  // Estándar (listados, líneas de documento)
  wrapper: "overflow-x-auto rounded border border-(--border-color)",
  table: "w-full text-left text-xs",
  thead: "bg-(--bg-tertiary) text-(--text-secondary)",
  th: "px-3 py-2 font-medium",
  thRight: "px-3 py-2 text-right font-medium",
  thAction: "px-3 py-2",
  td: "px-3 py-2 text-(--text-secondary)",
  tdPrimary: "px-3 py-2 text-(--text-primary)",
  tdMono: "px-3 py-2 font-mono text-(--text-secondary)",
  tdMonoPrimary: "px-3 py-2 font-mono text-(--text-primary)",
  tdMoney: "px-3 py-2 text-right font-mono text-(--text-primary)",
  tdActions: "px-3 py-2",
  actions: "flex justify-end gap-1",

  // Compacta (actividad reciente dentro de una Card)
  compactWrapper: "overflow-x-auto",
  compactThead: "text-(--text-secondary)",
  compactTh: "py-1.5 pr-3 font-medium",
  compactThLast: "py-1.5 font-medium",
  compactTd: "py-1.5 pr-3 text-(--text-secondary)",
  compactTdPrimary: "py-1.5 pr-3 text-(--text-primary)",
  compactTdLast: "py-1.5",

  // Financiera (reportes)
  groupRow: "bg-(--bg-tertiary)",
  groupCell: "px-3 py-2 font-semibold text-(--text-primary)",
  accountCell: "px-3 py-1.5 pl-6 text-(--text-secondary)",
  amountCell: "px-3 py-1.5 text-right font-mono text-(--text-primary)",
  subtotalRow: "border-t border-(--border-light) font-medium",
  totalRow: "border-t-2 border-(--border-color) font-semibold",
} as const;

interface RowOptions {
  clickable?: boolean;
  selected?: boolean;
  editing?: boolean;
}

// Fila estándar con cebra: par = bg-primary, impar = bg-secondary.
export function rowClass(index: number, { clickable, selected, editing }: RowOptions = {}): string {
  const base = editing
    ? "bg-(--color-info-bg) outline-1 outline-(--color-info-border)"
    : selected
      ? "bg-(--bg-selected)"
      : index % 2 === 1
        ? "bg-(--bg-secondary)"
        : "bg-(--bg-primary)";
  return clickable ? `${base} cursor-pointer transition-colors hover:bg-(--bg-hover)` : base;
}

// Fila compacta: divisor superior y cebra solo en impares (el fondo par es el de la Card).
export function compactRowClass(index: number, { clickable }: RowOptions = {}): string {
  const base = `border-t border-(--border-light) ${index % 2 === 1 ? "bg-(--bg-secondary)" : ""}`;
  return clickable ? `${base} cursor-pointer transition-colors hover:bg-(--bg-hover)` : base;
}
