import { useMemo, useState } from "react";
import { useNavigate } from "react-router";
import { Download, Pencil, Plus, ShoppingBag, Trash2, X } from "lucide-react";
import { PageHeader } from "../components/ui/PageHeader";
import { Button } from "../components/ui/Button";
import { IconButton } from "../components/ui/IconButton";
import { SearchInput } from "../components/ui/SearchInput";
import { Select } from "../components/ui/Select";
import { Input } from "../components/ui/Input";
import { Banner } from "../components/ui/Banner";
import { PageLoader } from "../components/ui/Spinner";
import { EmptyState } from "../components/ui/EmptyState";
import { StatusPill } from "../components/ui/StatusPill";
import { Pagination } from "../components/ui/Pagination";
import { useConfirm } from "../context/ConfirmContext";
import { useToast } from "../context/ToastContext";
import { TABLE, rowClass } from "../lib/tableStyles";
import { formatDateOnly, formatMoney } from "../lib/formatters";
import { PURCHASE_STATUS, type PurchaseStatus } from "../lib/statusExample";

// Receta completa de "página de listado" (manual 05 §1). Los datos son de ejemplo: el proyecto destino
// los trae de su propia API.
interface Row {
  id: string;
  number: string | null;
  supplier: string;
  total: number;
  status: PurchaseStatus;
  date: string;
}

const PAGE_SIZE = 10;

export function ListPageExample({ rows, loading, error }: { rows: Row[] | null; loading: boolean; error: string | null }) {
  const navigate = useNavigate();
  const confirm = useConfirm();
  const toast = useToast();
  const [search, setSearch] = useState("");
  const [status, setStatus] = useState<PurchaseStatus | "">("");
  const [from, setFrom] = useState("");
  const [offset, setOffset] = useState(0);

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return (rows ?? []).filter(
      (r) => (!q || r.supplier.toLowerCase().includes(q) || (r.number ?? "").toLowerCase().includes(q)) && (!status || r.status === status) && (!from || r.date >= from),
    );
  }, [rows, search, status, from]);
  const page = filtered.slice(offset, offset + PAGE_SIZE);
  const hasFilters = !!search || !!status || !!from;

  async function handleDelete(r: Row) {
    if (!(await confirm(`¿Eliminar la orden ${r.number ?? "(borrador)"}?`, { tone: "danger" }))) return;
    toast.success("Orden eliminada.");
  }

  return (
    <div className="p-4">
      <PageHeader
        icon={<ShoppingBag />}
        title="Compras"
        breadcrumbs={[{ label: "Compras", to: "/purchases" }, { label: "Órdenes" }]}
        actions={
          <Button icon={<Plus className="h-3.5 w-3.5" />} onClick={() => navigate("/purchases/new")}>
            Nueva orden
          </Button>
        }
      />

      <div className="mb-3 flex flex-wrap items-center gap-2">
        <SearchInput aria-label="Buscar por proveedor o número" placeholder="Proveedor o número…" value={search} onChange={(e) => { setSearch(e.target.value); setOffset(0); }} />
        <div className="flex w-full items-center gap-2 lg:contents">
          <Select size="sm" aria-label="Filtrar por estado" className="w-auto" value={status} onChange={(e) => setStatus(e.target.value as PurchaseStatus | "")}>
            <option value="">Todos los estados</option>
            {Object.entries(PURCHASE_STATUS).map(([v, s]) => (
              <option key={v} value={v}>{s.label}</option>
            ))}
          </Select>
          <Input size="sm" type="date" aria-label="Desde" title="Desde" className="w-auto" value={from} onChange={(e) => setFrom(e.target.value)} />
          {hasFilters && (
            <button type="button" onClick={() => { setSearch(""); setStatus(""); setFrom(""); setOffset(0); }} className="flex items-center gap-1 text-xs text-(--text-muted) transition-colors hover:text-(--text-primary)">
              <X className="h-3 w-3" />
              <span className="hidden lg:inline">Limpiar</span>
            </button>
          )}
        </div>
      </div>

      {error && <Banner tone="danger" className="mb-3">{error}</Banner>}

      {loading || rows === null ? (
        <PageLoader />
      ) : page.length === 0 ? (
        <EmptyState>{hasFilters ? "No hay órdenes que coincidan con los filtros." : "Todavía no has creado ninguna orden de compra."}</EmptyState>
      ) : (
        <>
          <div className={TABLE.wrapper}>
            <table className={TABLE.table}>
              <thead className={TABLE.thead}>
                <tr>
                  <th className={TABLE.th}>Número</th>
                  <th className={TABLE.th}>Proveedor</th>
                  <th className={TABLE.thRight}>Total</th>
                  <th className={TABLE.th}>Estado</th>
                  <th className={TABLE.th}>Fecha</th>
                  <th className={TABLE.thAction} />
                </tr>
              </thead>
              <tbody>
                {page.map((r, i) => (
                  <tr key={r.id} className={rowClass(i, { clickable: true })} onClick={() => navigate(`/purchases/${r.id}`)}>
                    <td className={TABLE.tdMonoPrimary}>{r.number ?? "Borrador"}</td>
                    <td className={TABLE.td}>{r.supplier}</td>
                    <td className={TABLE.tdMoney}>{formatMoney.format(r.total)}</td>
                    <td className={TABLE.td}><StatusPill {...PURCHASE_STATUS[r.status]} /></td>
                    <td className={`${TABLE.td} whitespace-nowrap`}>{formatDateOnly(r.date)}</td>
                    <td className={TABLE.tdActions} onClick={(e) => e.stopPropagation()}>
                      <div className={TABLE.actions}>
                        <IconButton icon={<Download />} label="Exportar" />
                        <IconButton icon={<Pencil />} label={`Editar ${r.number ?? "borrador"}`} onClick={() => navigate(`/purchases/${r.id}`)} />
                        <IconButton icon={<Trash2 />} label={`Eliminar ${r.number ?? "borrador"}`} tone="danger" onClick={() => handleDelete(r)} />
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <Pagination
            offset={offset}
            count={page.length}
            hasNext={offset + PAGE_SIZE < filtered.length}
            onPrev={() => setOffset((o) => Math.max(0, o - PAGE_SIZE))}
            onNext={() => setOffset((o) => o + PAGE_SIZE)}
          />
        </>
      )}
    </div>
  );
}
