import { Loader2 } from "lucide-react";

// Manual 04 §19. Sin color propio: hereda currentColor (blanco dentro de un Button primary, muted en
// un bloque de carga).
export function Spinner({ className = "h-4 w-4" }: { className?: string }) {
  return <Loader2 className={`animate-spin ${className}`} aria-hidden="true" />;
}

// Primera carga de una página o lista: 128px de alto para que nada salte al llegar los datos.
export function PageLoader() {
  return (
    <div className="flex min-h-32 items-center justify-center" role="status" aria-label="Cargando">
      <Spinner className="h-5 w-5 text-(--text-muted)" />
    </div>
  );
}

// Carga dentro de una tarjeta o caja: 64px.
export function InlineLoader() {
  return (
    <div className="flex min-h-16 items-center justify-center" role="status" aria-label="Cargando">
      <Spinner className="h-4 w-4 text-(--text-muted)" />
    </div>
  );
}

// Verificando sesión / pantalla completa.
export function ScreenLoader() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-(--bg-primary)" role="status" aria-label="Cargando">
      <Spinner className="h-5 w-5 text-(--text-muted)" />
    </div>
  );
}
