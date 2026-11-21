import { useState, type KeyboardEvent } from "react";
import { X } from "lucide-react";
import { LABEL_CLASS } from "./fieldStyles";

interface TagInputProps {
  label?: string;
  values: string[];
  onChange: (values: string[]) => void;
  max?: number;
  placeholder?: string;
  /** Oculta el input libre: solo muestra/quita chips agregados por otro control. */
  disableInput?: boolean;
}

// Manual 04 §29. Enter o coma agrega; bloqueado al llegar a `max`.
export function TagInput({ label, values, onChange, max, placeholder, disableInput }: TagInputProps) {
  const [draft, setDraft] = useState("");
  const atLimit = max !== undefined && values.length >= max;

  function add() {
    const code = draft.trim();
    if (!code || atLimit || values.includes(code)) return;
    onChange([...values, code]);
    setDraft("");
  }

  function handleKeyDown(e: KeyboardEvent<HTMLInputElement>) {
    if (e.key === "Enter" || e.key === ",") {
      e.preventDefault();
      add();
    }
  }

  return (
    <div className="flex flex-col gap-1">
      {label && <span className={LABEL_CLASS}>{label}</span>}
      <div className="flex w-full flex-wrap items-center gap-1.5 rounded border border-(--border-color) bg-(--bg-primary) px-2 py-1.5">
        {values.map((code) => (
          <span key={code} className="flex items-center gap-1 rounded bg-(--bg-tertiary) px-1.5 py-0.5 font-mono text-xs text-(--text-primary)">
            {code}
            <button
              type="button"
              aria-label={`Quitar ${code}`}
              onClick={() => onChange(values.filter((v) => v !== code))}
              className="text-(--text-muted) transition-colors hover:text-(--color-danger)"
            >
              <X className="h-3 w-3" />
            </button>
          </span>
        ))}
        {!disableInput && !atLimit && (
          <input
            value={draft}
            onChange={(e) => setDraft(e.target.value)}
            onKeyDown={handleKeyDown}
            onBlur={add}
            placeholder={placeholder}
            aria-label={label ?? placeholder ?? "Agregar"}
            className="min-w-[6rem] flex-1 bg-transparent text-xs text-(--text-primary) outline-none placeholder:text-(--text-muted)"
          />
        )}
      </div>
      {atLimit && <span className="text-xs text-(--text-muted)">Máximo {max} códigos.</span>}
    </div>
  );
}
