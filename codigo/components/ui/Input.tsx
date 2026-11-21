import type { InputHTMLAttributes, ReactNode } from "react";
import { Field } from "./Field";
import { fieldClass, type FieldSize } from "./fieldStyles";

interface InputProps extends Omit<InputHTMLAttributes<HTMLInputElement>, "size"> {
  label?: ReactNode;
  hint?: ReactNode;
  error?: string;
  size?: FieldSize;
  labelAddon?: ReactNode;
}

// Manual 04 §4. Fondo bg-primary (más "hundido" que la Card). Sin foco propio: lo da :focus-visible global.
// Sin label visible (celda de tabla, filtro) pasar aria-label.
export function Input({ label, hint, error, size = "md", labelAddon, className = "", id, required, ...rest }: InputProps) {
  const input = (
    <input id={id} required={required} aria-invalid={error ? true : undefined} className={fieldClass(size, !!error, className)} {...rest} />
  );
  if (!label && !hint && !error) return input;
  return (
    <Field label={label} required={required} hint={hint} error={error} htmlFor={id} labelAddon={labelAddon}>
      {input}
    </Field>
  );
}
