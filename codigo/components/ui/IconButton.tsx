import type { ButtonHTMLAttributes, ReactElement } from "react";
import { cloneElement } from "react";

export type IconButtonTone = "neutral" | "danger" | "success" | "onDark";
export type IconButtonSize = "sm" | "md" | "lg";

const TONE_CLASSES: Record<IconButtonTone, string> = {
  neutral: "text-(--text-secondary) hover:bg-(--bg-hover) hover:text-(--text-primary)",
  danger: "text-(--color-danger) hover:bg-(--bg-hover)",
  success: "text-(--color-success) hover:bg-(--bg-hover)",
  // Dentro del Navbar (fondo oscuro): hereda --navbar-text.
  onDark: "opacity-80 hover:bg-white/10 hover:opacity-100",
};

const SIZE: Record<IconButtonSize, { button: string; icon: string }> = {
  sm: { button: "p-0.5", icon: "h-3 w-3" },
  md: { button: "p-1", icon: "h-3.5 w-3.5" },
  lg: { button: "p-1.5", icon: "h-4 w-4" },
};

interface IconButtonProps extends Omit<ButtonHTMLAttributes<HTMLButtonElement>, "children"> {
  /** Ícono lucide SIN clases de tamaño: <Pencil />. El tamaño lo pone `size`. */
  icon: ReactElement<{ className?: string }>;
  /** Obligatorio: nombre accesible y tooltip nativo. */
  label: string;
  tone?: IconButtonTone;
  size?: IconButtonSize;
}

// Manual 04 §2. Reemplaza los botones-ícono escritos a mano en filas de tabla, chips y modales.
export function IconButton({ icon, label, tone = "neutral", size = "md", className = "", type = "button", ...rest }: IconButtonProps) {
  return (
    <button
      type={type}
      title={label}
      aria-label={label}
      className={`inline-flex shrink-0 items-center justify-center rounded transition-colors disabled:cursor-not-allowed disabled:opacity-60 ${SIZE[size].button} ${TONE_CLASSES[tone]} ${className}`}
      {...rest}
    >
      {cloneElement(icon, { className: SIZE[size].icon })}
    </button>
  );
}
