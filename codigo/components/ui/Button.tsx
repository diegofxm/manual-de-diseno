import type { ButtonHTMLAttributes, ReactNode } from "react";
import { Spinner } from "./Spinner";

export type ButtonVariant = "primary" | "success" | "danger" | "secondary" | "ghost";

const VARIANT_CLASSES: Record<ButtonVariant, string> = {
  primary: "bg-(--accent-primary) text-white hover:bg-(--accent-hover)",
  success: "bg-(--color-success) text-white hover:bg-(--color-success-hover)",
  danger: "bg-(--color-danger) text-white hover:bg-(--color-danger-hover)",
  secondary: "bg-(--bg-tertiary) text-(--text-primary) hover:bg-(--bg-hover)",
  ghost: "bg-transparent text-(--text-secondary) hover:bg-(--bg-hover)",
};

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  /** Ícono lucide de 14px: <Plus className="h-3.5 w-3.5" /> */
  icon?: ReactNode;
  /** Muestra un spinner en lugar del ícono y deshabilita el botón. */
  loading?: boolean;
}

// Manual 04 §1. `border border-transparent` iguala la altura con Input/Select (34px móvil, 30px ≥640px).
export function Button({ variant = "primary", icon, loading, children, className = "", disabled, type = "button", ...rest }: ButtonProps) {
  return (
    <button
      type={type}
      className={`inline-flex items-center justify-center gap-1.5 rounded border border-transparent px-3 py-2 text-xs font-medium transition-colors disabled:cursor-not-allowed disabled:opacity-60 sm:py-1.5 ${VARIANT_CLASSES[variant]} ${className}`}
      disabled={disabled || loading}
      {...rest}
    >
      {loading ? <Spinner className="h-3.5 w-3.5" /> : icon}
      {children}
    </button>
  );
}
