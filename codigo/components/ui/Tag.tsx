import type { ReactNode } from "react";
import type { StatusTone } from "./StatusPill";

const TONE_CLASSES: Record<StatusTone, string> = {
  neutral: "bg-(--bg-tertiary) text-(--text-secondary)",
  info: "bg-(--color-info-bg) text-(--color-info-text)",
  success: "bg-(--color-success-bg) text-(--color-success-text)",
  warning: "bg-(--color-warning-bg) text-(--color-warning-text)",
  danger: "bg-(--color-danger-bg) text-(--color-danger-text)",
};

interface TagProps {
  children: ReactNode;
  tone?: StatusTone;
  /** Color de identidad (p. ej. "var(--doc-nc)"): texto de ese color sobre un tinte del 15%. Ignora `tone`.
   *  Funciona igual en claro y oscuro porque los --doc-* cambian por tema. */
  color?: string;
  /** Ícono lucide de 10px: <Star className="h-2.5 w-2.5 fill-current" /> */
  icon?: ReactNode;
  /** true para siglas (NC, ND…) que el traductor del navegador no debe tocar. */
  noTranslate?: boolean;
}

// Manual 04 §12. Etiqueta corta NO-estado: rectangular (4px), 10px, sin punto. Para estados: StatusPill.
export function Tag({ children, tone = "neutral", color, icon, noTranslate }: TagProps) {
  return (
    <span
      translate={noTranslate ? "no" : undefined}
      className={`inline-flex items-center gap-0.5 whitespace-nowrap rounded px-1.5 py-0.5 text-[10px] font-medium ${color ? "" : TONE_CLASSES[tone]}`}
      style={color ? { color, backgroundColor: `color-mix(in srgb, ${color} 15%, transparent)` } : undefined}
    >
      {icon}
      {children}
    </span>
  );
}
