import type { ReactNode, SelectHTMLAttributes } from "react";
import { Field } from "./Field";
import { fieldClass, type FieldSize } from "./fieldStyles";

interface SelectProps extends Omit<SelectHTMLAttributes<HTMLSelectElement>, "size"> {
  label?: ReactNode;
  hint?: ReactNode;
  error?: string;
  size?: FieldSize;
  labelAddon?: ReactNode;
}

// Manual 04 §5. Mismo aspecto que Input. Mientras carga: disabled + <option>Cargando…</option>.
export function Select({ label, hint, error, size = "md", labelAddon, className = "", id, required, children, ...rest }: SelectProps) {
  const select = (
    <select id={id} required={required} aria-invalid={error ? true : undefined} className={fieldClass(size, !!error, className)} {...rest}>
      {children}
    </select>
  );
  if (!label && !hint && !error) return select;
  return (
    <Field label={label} required={required} hint={hint} error={error} htmlFor={id} labelAddon={labelAddon}>
      {select}
    </Field>
  );
}
