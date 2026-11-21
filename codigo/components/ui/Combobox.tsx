import { useCallback, useId, useRef, useState, type KeyboardEvent } from "react";
import { useClickOutside } from "../../hooks/useClickOutside";
import { fieldClass, LABEL_CLASS } from "./fieldStyles";

export interface ComboboxOption {
  value: string;
  label: string;
}

interface ComboboxProps {
  label?: string;
  /** Nombre accesible cuando no hay label visible (celda de tabla). */
  ariaLabel?: string;
  value: string;
  onChange: (value: string) => void;
  options: ComboboxOption[];
  placeholder?: string;
  disabled?: boolean;
}

// Manual 04 §8. Select con búsqueda en memoria para catálogos chicos/medianos. onChange recibe solo
// el `value`, igual que un <select>.
export function Combobox({ label, ariaLabel, value, onChange, options, placeholder, disabled }: ComboboxProps) {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [highlighted, setHighlighted] = useState(0);
  const containerRef = useRef<HTMLDivElement>(null);
  const baseId = useId();
  const labelId = `${baseId}-label`;
  const listboxId = `${baseId}-listbox`;
  const optionId = (v: string) => `${baseId}-option-${v}`;

  const selected = options.find((o) => o.value === value);
  const q = query.trim().toLowerCase();
  const filtered = q === "" ? options : options.filter((o) => o.label.toLowerCase().includes(q));
  const active = open ? filtered[highlighted] : undefined;

  const close = useCallback(() => {
    setOpen(false);
    setQuery("");
  }, []);
  useClickOutside(containerRef, open, close);

  function select(option: ComboboxOption) {
    onChange(option.value);
    close();
  }

  function handleKeyDown(e: KeyboardEvent<HTMLInputElement>) {
    if (!open) {
      if (e.key === "ArrowDown" || e.key === "Enter") setOpen(true);
      return;
    }
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setHighlighted((h) => Math.min(h + 1, filtered.length - 1));
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setHighlighted((h) => Math.max(h - 1, 0));
    } else if (e.key === "Enter") {
      e.preventDefault();
      if (active) select(active);
    }
  }

  return (
    <div className="relative flex flex-col gap-1" ref={containerRef}>
      {label && (
        <span id={labelId} className={LABEL_CLASS}>
          {label}
        </span>
      )}
      <input
        role="combobox"
        aria-expanded={open}
        aria-controls={listboxId}
        aria-autocomplete="list"
        aria-activedescendant={active ? optionId(active.value) : undefined}
        aria-labelledby={label ? labelId : undefined}
        aria-label={!label ? ariaLabel : undefined}
        value={open ? query : (selected?.label ?? "")}
        onChange={(e) => {
          setQuery(e.target.value);
          setHighlighted(0);
          if (!open) setOpen(true);
        }}
        onFocus={() => {
          setOpen(true);
          setQuery("");
          setHighlighted(0);
        }}
        onKeyDown={handleKeyDown}
        placeholder={placeholder}
        disabled={disabled}
        className={fieldClass("md")}
      />
      {open && (
        <div
          id={listboxId}
          role="listbox"
          aria-labelledby={label ? labelId : undefined}
          className="absolute top-full z-30 mt-1 max-h-56 w-full overflow-auto rounded border border-(--border-light) bg-(--bg-secondary) shadow-lg"
        >
          {filtered.length === 0 ? (
            <div className="px-3 py-1.5 text-xs text-(--text-muted)">Sin resultados</div>
          ) : (
            filtered.map((option, i) => (
              <button
                key={option.value}
                id={optionId(option.value)}
                role="option"
                aria-selected={i === highlighted}
                type="button"
                onMouseDown={(e) => e.preventDefault()}
                onClick={() => select(option)}
                className={`block w-full truncate px-3 py-1.5 text-left text-xs hover:bg-(--bg-hover) ${
                  i === highlighted ? "bg-(--bg-hover) text-(--text-primary)" : "text-(--text-secondary)"
                }`}
              >
                {option.label}
              </button>
            ))
          )}
        </div>
      )}
    </div>
  );
}
