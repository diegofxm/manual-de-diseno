import { useState } from "react";
import { Boxes, Check, FileText, Mail, Palette, Pencil, Plus, Send, Star, Trash2, TrendingUp, Wallet } from "lucide-react";
import { PageHeader } from "../components/ui/PageHeader";
import { Card, CardSection } from "../components/ui/Card";
import { Button } from "../components/ui/Button";
import { IconButton } from "../components/ui/IconButton";
import { Input } from "../components/ui/Input";
import { Select } from "../components/ui/Select";
import { Textarea } from "../components/ui/Textarea";
import { SearchInput } from "../components/ui/SearchInput";
import { Combobox } from "../components/ui/Combobox";
import { TagInput } from "../components/ui/TagInput";
import { Tabs } from "../components/ui/Tabs";
import { SegmentedControl } from "../components/ui/SegmentedControl";
import { StatusPill } from "../components/ui/StatusPill";
import { Tag } from "../components/ui/Tag";
import { Banner } from "../components/ui/Banner";
import { Modal } from "../components/ui/Modal";
import { InfoTip } from "../components/ui/InfoTip";
import { InlineLoader } from "../components/ui/Spinner";
import { EmptyState } from "../components/ui/EmptyState";
import { KpiCard, SeeAllLink, ShortcutCard, WidgetHeader } from "../components/ui/KpiCard";
import { DetailField, KeyValueList } from "../components/ui/DetailField";
import { InlineTotals, TotalsBox } from "../components/ui/TotalsBox";
import { SelectableChip } from "../components/ui/SelectableChip";
import { ThemeToggle } from "../components/ui/ThemeToggle";
import { useConfirm } from "../context/ConfirmContext";
import { useToast } from "../context/ToastContext";
import { TABLE, compactRowClass } from "../lib/tableStyles";

// Página de verificación visual: montarla en una ruta temporal (/style-guide) del proyecto destino y
// compararla, en tema claro y oscuro, contra la checklist del manual (07 §5). Borrarla al terminar.
export function StyleGuidePage() {
  const toast = useToast();
  const confirm = useConfirm();
  const [tab, setTab] = useState("a");
  const [seg, setSeg] = useState<"pl" | "bs">("pl");
  const [combo, setCombo] = useState("");
  const [tags, setTags] = useState(["4711", "6201"]);
  const [chip, setChip] = useState(1);
  const [modal, setModal] = useState(false);

  return (
    <div className="flex flex-col gap-4 p-4">
      <PageHeader
        icon={<Palette />}
        title="Guía de estilos"
        subtitle="Todos los componentes en un solo lugar"
        titleAddon={<InfoTip>Usa esta página para comparar <strong>tema claro y oscuro</strong> contra el manual.</InfoTip>}
        breadcrumbs={[{ label: "Configuración", to: "/settings" }, { label: "Guía de estilos" }]}
        actions={
          <>
            <StatusPill tone="neutral" label="Borrador" />
            <ThemeToggle />
          </>
        }
      />

      <CardSection title="Botones">
        <div className="flex flex-wrap items-center gap-2">
          <Button icon={<Plus className="h-3.5 w-3.5" />}>Primario</Button>
          <Button variant="success" icon={<Send className="h-3.5 w-3.5" />}>Confirmar y enviar</Button>
          <Button variant="danger" icon={<Trash2 className="h-3.5 w-3.5" />}>Eliminar</Button>
          <Button variant="secondary">Secundario</Button>
          <Button variant="ghost">Ghost</Button>
          <Button loading>Cargando</Button>
          <Button disabled>Deshabilitado</Button>
          <IconButton icon={<Pencil />} label="Editar" />
          <IconButton icon={<Trash2 />} label="Eliminar" tone="danger" />
          <IconButton icon={<Check />} label="Restaurar" tone="success" />
        </div>
        <div className="flex flex-wrap items-end gap-2">
          <Input label="Alineado con el botón" placeholder="Altura 34/30px" />
          <Button>Buscar</Button>
        </div>
      </CardSection>

      <CardSection title="Campos">
        <div className="grid grid-cols-12 gap-3">
          <div className="col-span-12 sm:col-span-4"><Input label="Nombre" required placeholder="Texto" /></div>
          <div className="col-span-12 sm:col-span-4"><Input label="Con error" error="Este campo es obligatorio" /></div>
          <div className="col-span-12 sm:col-span-4"><Input label="Con ayuda" hint="Próximo número: SETP990000013" /></div>
          <div className="col-span-12 sm:col-span-4">
            <Select label="Select" labelAddon={<InfoTip>Explicación del campo.</InfoTip>}>
              <option>Selecciona…</option>
            </Select>
          </div>
          <div className="col-span-12 sm:col-span-4">
            <Combobox label="Combobox" value={combo} onChange={setCombo} options={[{ value: "94", label: "94 — Unidad" }, { value: "KGM", label: "KGM — Kilogramo" }]} placeholder="Buscar unidad…" />
          </div>
          <div className="col-span-12 sm:col-span-4"><TagInput label="Códigos CIIU" values={tags} onChange={setTags} max={4} placeholder="Código + Enter" /></div>
          <div className="col-span-12"><Textarea label="Notas" /></div>
          <div className="col-span-12 flex flex-wrap items-center gap-2">
            <SearchInput aria-label="Buscar" placeholder="Barra de filtros…" />
            <Select size="sm" aria-label="Estado" className="w-auto"><option>Todos los estados</option></Select>
            <Input size="sm" type="date" aria-label="Desde" className="w-auto" />
            <label className="flex cursor-pointer items-center gap-2 text-xs text-(--text-primary)"><input type="checkbox" defaultChecked /> Checkbox</label>
          </div>
          <div className="col-span-12"><SearchInput size="md" fullWidth aria-label="Buscar en catálogo" placeholder="Buscar por nombre o identificación…" /></div>
        </div>
      </CardSection>

      <Card className="flex flex-col gap-3 p-4">
        <Tabs tabs={[{ id: "a", label: "Identificación" }, { id: "b", label: "Ubicación" }, { id: "c", label: "Próximamente", disabled: true }]} activeId={tab} onChange={setTab} />
        <SegmentedControl aria-label="Reporte" value={seg} onChange={setSeg} options={[{ value: "pl", label: "Estado de resultados" }, { value: "bs", label: "Balance general" }]} />
        <div className="flex flex-wrap items-center gap-2">
          <StatusPill tone="neutral" label="Borrador" />
          <StatusPill tone="info" label="Enviado" />
          <StatusPill tone="success" label="Aceptado" />
          <StatusPill tone="warning" label="Sin confirmar" />
          <StatusPill tone="danger" label="Rechazado" />
          <Tag color="var(--doc-nc)" noTranslate>NC</Tag>
          <Tag color="var(--doc-nd)" noTranslate>ND</Tag>
          <Tag tone="warning" icon={<Star className="h-2.5 w-2.5 fill-current" />}>Por defecto</Tag>
          <Tag tone="danger">Stock bajo</Tag>
        </div>
        <div className="flex flex-wrap gap-2">
          {["Bancolombia", "Davivienda"].map((n, i) => (
            <SelectableChip key={n} selected={chip === i} onSelect={() => setChip(i)} meta="•••4521">{n}</SelectableChip>
          ))}
        </div>
      </Card>

      <div className="flex flex-col gap-2">
        <Banner tone="info">La empresa todavía no tiene certificado — complétalo en Configuración → Empresa.</Banner>
        <Banner tone="success">Configuración guardada.</Banner>
        <Banner tone="warning">El certificado vence en 12 días.</Banner>
        <Banner tone="danger">No se pudieron cargar las facturas.</Banner>
        <div className="flex flex-wrap gap-2">
          <Button variant="secondary" onClick={() => toast.success("Cliente eliminado.")}>Toast éxito</Button>
          <Button variant="secondary" onClick={() => toast.error("No se pudo guardar el cliente")}>Toast error</Button>
          <Button variant="secondary" onClick={() => confirm("¿Eliminar este borrador? Esta acción no se puede deshacer.", { tone: "danger" })}>ConfirmDialog</Button>
          <Button variant="secondary" icon={<Mail className="h-3.5 w-3.5" />} onClick={() => setModal(true)}>Modal</Button>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
        <KpiCard label="Ingresos del mes" value="$ 12.450.000" icon={<TrendingUp />} trend={{ label: "+12%", positive: true }} />
        <KpiCard label="Documentos" value="48" icon={<FileText />} trend={{ label: "-5%", positive: false }} />
        <KpiCard label="Stock bajo" value="3" icon={<Boxes />} valueTone="danger" detail="productos bajo el mínimo" />
        <KpiCard label="Por cobrar" value="$ 3.200.000" icon={<Wallet />} mono detail="2 vencidas" />
      </div>
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
        <ShortcutCard title="Cotizaciones" value={4} caption="pendientes de respuesta" newLabel="Nueva cotización" onNew={() => {}} onView={() => {}} />
        <ShortcutCard title="Cartera" value={2} caption="facturas vencidas" valueTone="danger" viewLabel="Ver cartera" onView={() => {}} />
        <Card className="p-4"><WidgetHeader title="Cargando" /><InlineLoader /></Card>
      </div>

      <Card className="p-4">
        <WidgetHeader title="Actividad reciente" action={<SeeAllLink onClick={() => {}} />} />
        <div className={TABLE.compactWrapper}>
          <table className={TABLE.table}>
            <thead className={TABLE.compactThead}>
              <tr><th className={TABLE.compactTh}>Fecha</th><th className={TABLE.compactTh}>Número</th><th className={TABLE.compactThLast}>Estado</th></tr>
            </thead>
            <tbody>
              {[0, 1, 2].map((i) => (
                <tr key={i} className={compactRowClass(i, { clickable: true })}>
                  <td className={TABLE.compactTd}>21/11/2026</td>
                  <td className={`${TABLE.compactTdPrimary} font-mono`}>VTA-000{i + 1}</td>
                  <td className={TABLE.compactTdLast}><StatusPill tone="success" label="Confirmada" /></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <EmptyState variant="card">Aún no hay movimientos registrados</EmptyState>
      </Card>

      <Card className="flex flex-col gap-4 p-4">
        <div className="grid grid-cols-12 gap-3 text-xs">
          <DetailField className="col-span-6 sm:col-span-3" label="Cliente" value="ACME S.A.S." sub="NIT 900123456" />
          <DetailField className="col-span-6 sm:col-span-3" label="Total" value="$ 1.190.000" mono />
          <DetailField className="col-span-12" label="CUFE" value="a1b2c3d4e5f6…" mono breakAll />
        </div>
        <KeyValueList rows={[{ label: "Software ID", value: "abc-123", mono: true }, { label: "PIN", value: "configurado", secondary: true }]} />
        <div className="grid grid-cols-12 gap-3">
          <div className="col-span-12 sm:col-span-4 sm:col-start-9">
            <TotalsBox rows={[{ label: "Subtotal", value: "$ 1.000.000" }, { label: "IVA", value: "$ 190.000" }, { label: "Retención", value: "− $ 25.000", deduction: true }, { label: "A pagar", value: "$ 1.165.000", total: true }]} />
          </div>
        </div>
        <InlineTotals rows={[{ label: "Subtotal", value: "$ 1.000.000" }, { label: "A pagar", value: "$ 1.190.000", total: true }]} />
      </Card>

      {modal && (
        <Modal
          onClose={() => setModal(false)}
          title="Enviar por correo"
          icon={<Mail className="h-4 w-4 text-(--accent-primary)" />}
          description="El PDF y el XML se adjuntan automáticamente."
          footer={
            <>
              <Button variant="secondary" onClick={() => setModal(false)}>Cancelar</Button>
              <Button onClick={() => setModal(false)}>Enviar</Button>
            </>
          }
        >
          <div className="flex flex-col gap-3">
            <Input label="Para" type="email" placeholder="correo@ejemplo.com" autoFocus />
            <Input label="CC" hint="Opcional — separa múltiples correos con comas" />
          </div>
        </Modal>
      )}
    </div>
  );
}
