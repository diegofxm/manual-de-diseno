import { useNavigate } from "react-router";
import { CheckCircle2, Clock, FileText, TrendingUp } from "lucide-react";
import { Card } from "../components/ui/Card";
import { PageHeader } from "../components/ui/PageHeader";
import { KpiCard, SeeAllLink, ShortcutCard, WidgetHeader } from "../components/ui/KpiCard";
import { PageLoader } from "../components/ui/Spinner";
import { EmptyState } from "../components/ui/EmptyState";
import { StatusPill, type StatusTone } from "../components/ui/StatusPill";
import { Tag } from "../components/ui/Tag";
import { TABLE, compactRowClass } from "../lib/tableStyles";
import { formatDateOnly, formatMoney, pctDelta } from "../lib/formatters";

// ─────────────────────────────────────────────────────────────────────────────────────────────
// EJEMPLO — receta del "Panel" de un módulo (manual 05 §5). Es la pantalla que aparece al hacer
// clic en "Documentos" en el Sidebar (ruta /documents, primera pestaña del SubNav). Los textos y
// métricas son de ejemplo; la estructura (KPIs → atajos → actividad reciente) es la norma.
// Las estadísticas se calculan en el frontend a partir de los listados que ya expone la API.
// ─────────────────────────────────────────────────────────────────────────────────────────────

type DocType = "fe" | "nc" | "nd" | "ds" | "na";
const DOC: Record<DocType, { short: string; label: string; route: string }> = {
  fe: { short: "FE", label: "Factura Electrónica", route: "/documents/invoices" },
  nc: { short: "NC", label: "Nota Crédito", route: "/documents/credit-notes" },
  nd: { short: "ND", label: "Nota Débito", route: "/documents/debit-notes" },
  ds: { short: "DS", label: "Documento Soporte", route: "/documents/support-documents" },
  na: { short: "NA", label: "Nota de Ajuste", route: "/documents/adjustment-notes" },
};

interface RecentDoc {
  id: string;
  type: DocType;
  number: string | null;
  party: string;
  total: number;
  date: string;
  status: { tone: StatusTone; label: string };
}

interface PanelData {
  revenueThisMonth: number;
  revenueLastMonth: number;
  issuedThisMonth: number;
  issuedLastMonth: number;
  acceptanceRate: number; // 0–100
  drafts: number;
  byType: Record<DocType, number>;
  recent: RecentDoc[];
}

export function DocumentsPanelExample({ data, companyName }: { data: PanelData | null; companyName: string }) {
  const navigate = useNavigate();

  return (
    <div className="p-4">
      <PageHeader icon={<FileText />} title="Documentos" subtitle={companyName} />

      {data === null ? (
        <PageLoader />
      ) : (
        <>
          {/* 1. KPIs: siempre 4, en grilla 1 → 2 → 4 columnas */}
          <div className="mb-4 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
            <KpiCard label="Ingresos del mes" value={formatMoney.format(data.revenueThisMonth)} icon={<TrendingUp />} trend={pctDelta(data.revenueThisMonth, data.revenueLastMonth)} />
            <KpiCard label="Documentos emitidos" value={data.issuedThisMonth} icon={<FileText />} trend={pctDelta(data.issuedThisMonth, data.issuedLastMonth)} />
            <KpiCard label="Tasa de aprobación" value={`${data.acceptanceRate}%`} icon={<CheckCircle2 />} detail="aceptados / emitidos" />
            <KpiCard label="Borradores pendientes" value={data.drafts} icon={<Clock />} detail="sin confirmar" />
          </div>

          {/* 2. Atajos: uno por subpágina importante (máx. 3 por fila) */}
          <div className="mb-4 grid grid-cols-1 gap-3 sm:grid-cols-3">
            <ShortcutCard title="Facturas" value={data.byType.fe} caption="emitidas este mes" newLabel="Nueva factura" onNew={() => navigate("/documents/invoices/new")} onView={() => navigate("/documents/invoices")} />
            <ShortcutCard title="Notas" value={data.byType.nc + data.byType.nd} caption="crédito y débito este mes" onView={() => navigate("/documents/credit-notes")} />
            <ShortcutCard title="Documento Soporte" value={data.byType.ds} caption="emitidos este mes" newLabel="Nuevo DS" onNew={() => navigate("/documents/support-documents/new")} onView={() => navigate("/documents/support-documents")} />
          </div>

          {/* 3. Actividad reciente: tabla compacta, 5–8 filas, cada una lleva al editor */}
          <Card className="p-4">
            <WidgetHeader title="Actividad reciente" action={<SeeAllLink onClick={() => navigate("/documents/invoices")} />} />
            {data.recent.length === 0 ? (
              <EmptyState variant="card">Aún no hay documentos emitidos</EmptyState>
            ) : (
              <div className={TABLE.compactWrapper}>
                <table className={TABLE.table}>
                  <thead className={TABLE.compactThead}>
                    <tr>
                      <th className={TABLE.compactTh}>Fecha</th>
                      <th className={TABLE.compactTh}>Número</th>
                      <th className={TABLE.compactTh}>Tipo</th>
                      <th className={TABLE.compactTh}>Tercero</th>
                      <th className={`${TABLE.compactTh} text-right`}>Total</th>
                      <th className={TABLE.compactThLast}>Estado</th>
                    </tr>
                  </thead>
                  <tbody>
                    {data.recent.map((d, i) => (
                      <tr key={d.id} className={compactRowClass(i, { clickable: true })} onClick={() => navigate(`${DOC[d.type].route}/${d.id}`)}>
                        <td className={TABLE.compactTd}>{formatDateOnly(d.date)}</td>
                        <td className={`${TABLE.compactTdPrimary} font-mono`}>{d.number ?? "Borrador"}</td>
                        <td className={TABLE.compactTd}>
                          <Tag color={`var(--doc-${d.type})`} noTranslate>{DOC[d.type].short}</Tag>
                        </td>
                        <td className={`${TABLE.compactTd} max-w-45 truncate`}>{d.party}</td>
                        <td className={`${TABLE.compactTdPrimary} text-right font-mono`}>{formatMoney.format(d.total)}</td>
                        <td className={TABLE.compactTdLast}>
                          <StatusPill {...d.status} />
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </Card>
        </>
      )}
    </div>
  );
}
