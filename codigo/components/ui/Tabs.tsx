export interface TabItem {
  id: string;
  label: string;
  disabled?: boolean;
  /** Hay un campo con error dentro de esta pestaña (se marca con un punto rojo). */
  error?: boolean;
}

interface TabsProps {
  tabs: TabItem[];
  activeId: string;
  onChange: (id: string) => void;
}

// Manual 04 §9. Pestañas dentro de una página (36px). Para navegar entre rutas usar SubNav (40px).
// Formularios con pestañas (asistente o libre): manual 04 §9.1.
export function Tabs({ tabs, activeId, onChange }: TabsProps) {
  return (
    <div className="flex h-9 items-center border-b border-(--border-light)" role="tablist">
      {tabs.map((tab) => {
        const isActive = tab.id === activeId;
        return (
          <button
            key={tab.id}
            type="button"
            role="tab"
            aria-selected={isActive}
            disabled={tab.disabled}
            title={tab.disabled ? `${tab.label} (próximamente)` : undefined}
            onClick={() => onChange(tab.id)}
            className={`h-full border-b-2 px-3 text-xs font-medium transition-colors ${
              tab.disabled
                ? "cursor-not-allowed border-transparent text-(--text-muted) opacity-60"
                : isActive
                  ? "border-(--accent-primary) text-(--text-primary)"
                  : "border-transparent text-(--text-secondary) hover:text-(--text-primary)"
            }`}
          >
            <span className="inline-flex items-center">
              {tab.label}
              {tab.error && <span className="ml-1.5 h-1.5 w-1.5 rounded-full bg-(--color-danger)" aria-label="tiene errores" />}
            </span>
          </button>
        );
      })}
    </div>
  );
}
