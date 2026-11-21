import type { ReactNode } from "react";
import { ERROR_CLASS, HINT_CLASS, LABEL_CLASS, REQUIRED_MARK_CLASS } from "./fieldStyles";

interface FieldProps {
  label?: ReactNode;
  required?: boolean;
  hint?: ReactNode;
  error?: string;
  htmlFor?: string;
  /** Contenido extra junto al label (p. ej. un <InfoTip>). */
  labelAddon?: ReactNode;
  children: ReactNode;
}

// Envoltorio label → control → ayuda → error, común a Input/Select/Textarea (gap-1 = 4px).
export function Field({ label, required, hint, error, htmlFor, labelAddon, children }: FieldProps) {
  return (
    <label className="flex flex-col gap-1" htmlFor={htmlFor}>
      {label && (
        <span className="flex items-center gap-1.5">
          <span className={LABEL_CLASS}>
            {label}
            {required && <span className={REQUIRED_MARK_CLASS}>*</span>}
          </span>
          {labelAddon}
        </span>
      )}
      {children}
      {hint && !error && <span className={HINT_CLASS}>{hint}</span>}
      {error && <span className={ERROR_CLASS}>{error}</span>}
    </label>
  );
}
