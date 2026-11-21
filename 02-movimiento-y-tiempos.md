# 02 — Movimiento, transiciones y tiempos

Principio: **movimiento corto y funcional**. Nada rebota, nada tarda más de 300ms, no hay delays
encadenados. Las transiciones existen para que un cambio de estado no sea un salto brusco.

## 1. Valores base (Tailwind v4.3.1)

| Concepto | Valor |
|---|---|
| Duración por defecto de `transition-*` | **150ms** |
| Easing por defecto | `cubic-bezier(0.4, 0, 0.2, 1)` (ease-in-out estándar) |
| `ease-out` | `cubic-bezier(0, 0, 0.2, 1)` |
| `animate-spin` | `spin 1s linear infinite` |
| Delays (`delay-*`) | **No se usan en ningún lugar.** Mantenerlo así |

## 2. Catálogo de transiciones (unificado)

| Elemento | Propiedad | Duración / easing | De → a | Cómo se dispara |
|---|---|---|---|---|
| Botones, links, inputs, selects, ítems de nav, pestañas, filas clicables, botones-ícono | `transition-colors` | 150ms, default | color/fondo/borde | `hover:` / estado activo |
| Botón del InfoTip | `transition-colors` | 150ms | `--text-muted` → `--accent-primary` | hover o mientras está abierto |
| Popover del InfoTip | `transition-[opacity,translate]` | **150ms `ease-out`** | `opacity-0` + 4px hacia el ícono → `opacity-100 translate-y-0` | abrir (hover tras 150ms, foco o clic) |
| Ancho del Sidebar | `transition-[width]` | **200ms**, default | `w-48` ↔ `w-10` | botón hamburguesa |
| Etiqueta de ítem del Sidebar | `transition-[max-width,opacity,margin-left]` | **200ms** | `max-w-30 opacity-100 ml-2` ↔ `max-w-0 opacity-0 ml-0` | colapsar |
| Drawer móvil — contenedor + backdrop | `transition-opacity` | **200ms** | `opacity-0 pointer-events-none` ↔ `opacity-100` | hamburguesa en < 768px |
| Drawer móvil — panel | `transition-transform` | **200ms** | `-translate-x-full` ↔ `translate-x-0` | ídem |
| Dropdowns (usuario, notificaciones) | `transition-all` | **150ms `ease-out`**, `origin-top-right` | `opacity-0 scale-95 pointer-events-none` ↔ `opacity-100 scale-100` | clic en el disparador |
| Modal / ConfirmDialog — overlay | `transition-all` | **200ms** | `bg-black/0` → `bg-black/50` | al montar |
| Modal / ConfirmDialog — tarjeta | `transition-all` | **200ms** | `opacity-0 scale-95` → `opacity-100 scale-100` | al montar |
| Toast | `transition-all` | **300ms** | `opacity-0 translate-x-4` (16px a la derecha) → `opacity-100 translate-x-0` | al montar |
| Spinner | `animate-spin` | 1s lineal infinito | — | mientras carga |
| Chevron de "mostrar inactivos" | cambio de ícono (`ChevronRight` ↔ `ChevronDown`) | instantáneo | — | clic |

### 2.1 Técnica de "entrada" (sin librería de animación)

Modales y toasts se montan con el estado de salida y pasan al de entrada en el **siguiente frame**:

```tsx
const [mounted, setMounted] = useState(false);
useEffect(() => {
  const id = requestAnimationFrame(() => setMounted(true));
  return () => cancelAnimationFrame(id);
}, []);
// className={`transition-all duration-200 ${mounted ? "opacity-100 scale-100" : "opacity-0 scale-95"}`}
```

Está encapsulado en `codigo/hooks/useMounted.ts`.

### 2.2 Técnica de dropdowns

El panel **queda montado siempre** y se oculta con `opacity-0 scale-95 pointer-events-none`; así la
salida también se anima. Se cierra con `mousedown` fuera del contenedor (hook
`codigo/hooks/useClickOutside.ts`) y — en la versión unificada — también con `Escape`.

### 2.3 Salidas

Modales y toasts **no tienen animación de salida**: se desmontan al instante. Es deliberado
(simplicidad); no agregar salidas en un componente y no en otros.

## 3. Lo que NO se anima (a propósito)

- Lista del Combobox (aparece instantánea al enfocar).
- Cambio de pestaña o de página (sin transición de ruta).
- `@keyframes fade-in` declarado en el `index.css` original **no lo usa nadie** — se elimina.

## 4. Estados de cursor durante interacción

| Situación | Cursor |
|---|---|
| Fila de tabla que navega | `cursor-pointer` |
| Elemento deshabilitado | `disabled:cursor-not-allowed` |
| Ítem "próximamente" del sidebar | `cursor-default` |

## 5. Tiempos en JavaScript

| Qué | Tiempo | Dónde |
|---|---|---|
| Toast de éxito, auto-cierre | **4000ms** | `ToastContext` |
| Toast de error, auto-cierre | **6000ms** (más texto, más tiempo de lectura) | `ToastContext` |
| Debounce de la búsqueda server-side en listados | **400ms**, y vuelve a la página 1 | páginas de documentos |
| InfoTip: espera antes de abrir al pasar el mouse | **150ms** (evita aperturas al pasar de largo) | `InfoTip` |
| InfoTip: espera antes de cerrar al salir | **120ms** (permite cruzar el hueco hasta el recuadro) | `InfoTip` |
| Feedback "copiado" (ícono `Copy` → `Check` verde) | **2000ms** | panel de autorregistro |
| Liberar `URL.createObjectURL` de una descarga | 5000ms | exportar datos / descargas |
| Liberar blob abierto en pestaña nueva (PDF) | 60000ms | `openInNewTab` |
| Timeout de toda petición HTTP | 20000ms | `apiClient` |

Búsquedas sobre listas ya cargadas en memoria (clientes, productos, proveedores, cuentas) filtran
**en cada pulsación sin debounce**.

## 6. Accesibilidad del movimiento

Recomendado en la versión unificada (incluido en `codigo/styles/index.css`): respetar
`prefers-reduced-motion` reduciendo todas las transiciones a ~0ms.
