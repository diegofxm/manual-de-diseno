interface SegmentedControlProps<T extends string> {
  options: { value: T; label: string }[];
  value: T;
  onChange: (value: T) => void;
  "aria-label": string;
  className?: string;
}

// Manual 04 §10. Vista exclusiva (tipo de reporte, tipo de impuesto). Antes estaba copiado a mano en
// dos páginas de contabilidad.
export function SegmentedControl<T extends string>({ options, value, onChange, className = "mb-3", ...rest }: SegmentedControlProps<T>) {
  return (
    <div role="radiogroup" aria-label={rest["aria-label"]} className={`flex h-9 w-fit overflow-hidden rounded border border-(--border-color) ${className}`}>
      {options.map((o) => {
        const active = o.value === value;
        return (
          <button
            key={o.value}
            type="button"
            role="radio"
            aria-checked={active}
            onClick={() => onChange(o.value)}
            className={`px-3 text-xs font-medium transition-colors ${
              active ? "bg-(--accent-primary) text-white" : "bg-(--bg-secondary) text-(--text-secondary) hover:bg-(--bg-hover)"
            }`}
          >
            {o.label}
          </button>
        );
      })}
    </div>
  );
}
