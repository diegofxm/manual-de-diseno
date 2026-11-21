import { Info } from "lucide-react";
import { useCallback, useEffect, useId, useRef, useState, type ReactNode } from "react";
import { useClickOutside } from "../../hooks/useClickOutside";

const POPOVER_W = 320; // w-80
const POPOVER_H_ESTIMATE = 160;
const OPEN_DELAY_MS = 150; // evita que se abra al pasar el mouse "de paso"
const CLOSE_DELAY_MS = 120; // da tiempo de cruzar el hueco entre el ícono y el recuadro

/**
 * Manual 04 §17. Ícono ⓘ con una explicación. ÚNICO componente de ayuda contextual: no acepta
 * className — entre páginas solo cambia el texto (children). Para resaltar: <strong>; términos: <em>.
 *
 * Apertura híbrida (patrón de GitHub, Atlassian, Stripe):
 *  - Mouse: se abre al pasar por encima (150ms) y se cierra al salir (120ms).
 *  - Clic: lo "fija" abierto (para leer con calma o en pantallas táctiles, donde no hay hover).
 *    Se cierra con otro clic, clic fuera o Escape.
 *  - Teclado: se abre al enfocar el ícono con Tab y se cierra al salir o con Escape.
 *
 * Forma: recuadro de 320px con una puntica (flecha) que apunta al centro del ícono. Abre debajo; si
 * no caben ~160px abajo, arriba (la puntica pasa al borde inferior). Se alinea a la izquierda del ícono
 * o, si no caben 320px a la derecha, a la derecha. La puntica es un cuadrado de 10px girado 45° con
 * borde solo en sus dos lados exteriores, así se funde con el borde del recuadro sin cortes.
 */
export function InfoTip({ children }: { children: ReactNode }) {
  const [hovered, setHovered] = useState(false);
  const [focused, setFocused] = useState(false);
  const [pinned, setPinned] = useState(false);
  const [visible, setVisible] = useState(false); // para la transición de entrada
  const [flipUp, setFlipUp] = useState(false);
  const [flipLeft, setFlipLeft] = useState(false);
  const btnRef = useRef<HTMLButtonElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const timer = useRef<number | undefined>(undefined);
  const tooltipId = useId();

  const open = hovered || focused || pinned;

  const closeAll = useCallback(() => {
    setPinned(false);
    setHovered(false);
    setFocused(false);
  }, []);
  useClickOutside(containerRef, open, closeAll);

  // Recalcula hacia dónde abrir justo antes de mostrarse; la transición arranca un frame después.
  useEffect(() => {
    if (!open) {
      setVisible(false);
      return;
    }
    if (btnRef.current) {
      const rect = btnRef.current.getBoundingClientRect();
      setFlipUp(window.innerHeight - rect.bottom < POPOVER_H_ESTIMATE);
      setFlipLeft(window.innerWidth - rect.left < POPOVER_W);
    }
    const id = requestAnimationFrame(() => setVisible(true));
    return () => cancelAnimationFrame(id);
  }, [open]);

  useEffect(() => () => window.clearTimeout(timer.current), []);

  function schedule(next: boolean, delay: number) {
    window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => setHovered(next), delay);
  }

  const vert = flipUp ? "bottom-full mb-2.5" : "top-full mt-2.5";
  const horiz = flipLeft ? "-right-2" : "-left-2";
  const arrowVert = flipUp ? "-bottom-[5px] border-r border-b" : "-top-[5px] border-l border-t";
  const arrowHoriz = flipLeft ? "right-[9px]" : "left-[9px]"; // centro de la puntica = centro del ícono (6px)
  const enterFrom = flipUp ? "translate-y-1" : "-translate-y-1";

  return (
    <div
      ref={containerRef}
      className="relative inline-flex items-center"
      onPointerEnter={(e) => e.pointerType === "mouse" && schedule(true, OPEN_DELAY_MS)}
      onPointerLeave={(e) => e.pointerType === "mouse" && schedule(false, CLOSE_DELAY_MS)}
    >
      <button
        ref={btnRef}
        type="button"
        onClick={() => setPinned((p) => !p)}
        onFocus={(e) => e.currentTarget.matches(":focus-visible") && setFocused(true)}
        onBlur={() => setFocused(false)}
        aria-label="Más información"
        aria-expanded={open}
        aria-describedby={open ? tooltipId : undefined}
        className={`flex items-center rounded-full transition-colors hover:text-(--accent-primary) ${open ? "text-(--accent-primary)" : "text-(--text-muted)"}`}
      >
        <Info className="h-3 w-3" />
      </button>
      {open && (
        <div
          id={tooltipId}
          role="tooltip"
          className={`absolute ${vert} ${horiz} z-50 w-80 rounded border border-(--border-color) bg-(--bg-primary) p-3 shadow-lg transition-[opacity,translate] duration-150 ease-out ${
            visible ? "translate-y-0 opacity-100" : `${enterFrom} opacity-0`
          }`}
        >
          <span aria-hidden="true" className={`absolute h-2.5 w-2.5 rotate-45 border-(--border-color) bg-(--bg-primary) ${arrowVert} ${arrowHoriz}`} />
          <p className="relative text-[11px] font-normal leading-relaxed text-(--text-secondary) [&_strong]:font-semibold [&_strong]:text-(--text-primary)">
            {children}
          </p>
        </div>
      )}
    </div>
  );
}
