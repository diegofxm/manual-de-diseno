import type { ReactNode, TextareaHTMLAttributes } from "react";
import { Field } from "./Field";
import { fieldClass } from "./fieldStyles";

interface TextareaProps extends TextareaHTMLAttributes<HTMLTextAreaElement> {
  label?: ReactNode;
  hint?: ReactNode;
  error?: string;
}

// Manual 04 §6. Mismo look que Input, 80px mínimo, redimensionable en vertical.
export function Textarea({ label, hint, error, className = "", id, required, ...rest }: TextareaProps) {
  return (
    <Field label={label} required={required} hint={hint} error={error} htmlFor={id}>
      <textarea id={id} required={required} className={fieldClass("md", !!error, `min-h-20 resize-y ${className}`)} {...rest} />
    </Field>
  );
}
