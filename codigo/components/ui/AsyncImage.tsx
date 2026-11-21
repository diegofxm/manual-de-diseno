import { Spinner } from "./Spinner";

interface AsyncImageProps {
  src: string | null;
  loading: boolean;
  alt: string;
  /** Debe incluir el tamaño (h-12 w-12): se aplica igual al recuadro de carga y a la imagen. */
  className?: string;
}

// Manual 04 §30. Mientras carga: recuadro del mismo tamaño con spinner (nada "salta"). Sin imagen: nada.
export function AsyncImage({ src, loading, alt, className = "" }: AsyncImageProps) {
  if (loading) {
    return (
      <div className={`flex items-center justify-center rounded border border-(--border-color) bg-(--bg-primary) ${className}`}>
        <Spinner className="h-4 w-4 text-(--text-muted)" />
      </div>
    );
  }
  if (!src) return null;
  return <img src={src} alt={alt} className={`object-contain ${className}`} />;
}
