import { useEffect, useState } from "react";

// Devuelve false en la primera pintura y true en el siguiente frame. Sirve para animar la ENTRADA
// de algo que se acaba de montar (modal, toast) solo con clases de Tailwind:
//   className={`transition-all duration-200 ${mounted ? "opacity-100 scale-100" : "opacity-0 scale-95"}`}
// Ver manual-de-diseno/02-movimiento-y-tiempos.md §2.1.
export function useMounted(): boolean {
  const [mounted, setMounted] = useState(false);
  useEffect(() => {
    const id = requestAnimationFrame(() => setMounted(true));
    return () => cancelAnimationFrame(id);
  }, []);
  return mounted;
}
