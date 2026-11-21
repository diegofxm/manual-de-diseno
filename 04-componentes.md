# 04 — Componentes

Cada sección indica el archivo de referencia en `codigo/components/ui/`. Las clases listadas son las
**canónicas** (ya unificadas). Regla general: si existe el componente, **nunca** se reescriben sus
clases a mano en una página.

---

## 1. Button — `Button.tsx`

Base (todas las variantes):
```
inline-flex items-center justify-center gap-1.5 rounded border border-transparent
px-3 py-2 sm:py-1.5 text-xs font-medium transition-colors
disabled:cursor-not-allowed disabled:opacity-60
```
- `border border-transparent` es nuevo: iguala la altura del botón con la de los inputs
  (34px / 30px), que sí tienen borde. Sin esto el botón mide 2px menos y había que forzar alturas a mano.
- `loading`: reemplaza el ícono por `Spinner h-3.5 w-3.5` y deshabilita el botón. El texto se mantiene.
- `icon`: nodo lucide `h-3.5 w-3.5` a la izquierda del texto.

| Variante | Clases | Cuándo |
|---|---|---|
| `primary` (default) | `bg-(--accent-primary) text-white hover:bg-(--accent-hover)` | Acción principal: crear, guardar, enviar, buscar |
| `success` | `bg-(--color-success) text-white hover:bg-(--color-success-hover)` | Confirmar/emitir algo irreversible positivo ("Confirmar y enviar", "Confirmar venta") |
| `danger` | `bg-(--color-danger) text-white hover:bg-(--color-danger-hover)` | Eliminar, anular, quitar certificado |
| `secondary` | `bg-(--bg-tertiary) text-(--text-primary) hover:bg-(--bg-hover)` | Cancelar, Atrás, acciones secundarias (Ver PDF, Clonar, Agregar línea, Paginación) |
| `ghost` | `bg-transparent text-(--text-secondary) hover:bg-(--bg-hover)` | Cancelar dentro de un sub-formulario anidado, "Cambiar" cliente, Cancelar del asistente |

Reglas de uso:
- Ancho completo en formularios de auth: `className="w-full"`.
- Pie de formulario de entidad (dentro de una Card de página): dos botones `flex-1` en `div.flex.gap-2`
  → `[Cancelar secondary][Guardar primary]`.
- Pie de modal, de tarjeta de configuración o de formulario inline: `div.flex.justify-end.gap-2`.
- Un botón que debe alinearse con inputs con label se pone en `div.flex.flex-wrap.items-end.gap-2`.
- Nunca `style={{ backgroundColor }}` sobre un Button (rompe el hover).

## 2. IconButton — `IconButton.tsx` (nuevo, unifica ~40 botones-ícono a mano)

```
inline-flex items-center justify-center rounded transition-colors
disabled:cursor-not-allowed disabled:opacity-60
```
| Prop | Valores |
|---|---|
| `tone` | `neutral`: `text-(--text-secondary) hover:bg-(--bg-hover) hover:text-(--text-primary)` · `danger`: `text-(--color-danger) hover:bg-(--bg-hover)` · `success`: `text-(--color-success) hover:bg-(--bg-hover)` · `onDark` (navbar): `opacity-80 hover:bg-white/10 hover:opacity-100` |
| `size` | `md`: `p-1` + ícono `h-3.5 w-3.5` (acciones de fila) · `sm`: `p-0.5` + ícono `h-3 w-3` (dentro de chips) · `lg`: `p-1.5` + ícono `h-4 w-4` (navbar, toolbar) |

- Obligatorio `aria-label` (y `title` con el mismo texto para el tooltip nativo).
- Acciones de fila: contenedor `div.flex.justify-end.gap-1` en la última columna (`<th>` vacío).
- Orden de acciones de fila: exportar/secundarias → editar (`Pencil`) → eliminar (`Trash2`, danger).

## 3. Card — `Card.tsx`

`rounded-lg border border-(--border-color) bg-(--bg-secondary)` — **sin sombra**.

- Padding lo pone quien la usa: `p-4` estándar, `p-3` para tarjetas de ajuste en línea (Configuración →
  General) y resúmenes.
- Tarjeta con encabezado: `div.flex.items-center.gap-2.border-b.border-(--border-light).px-4.py-3`
  + cuerpo `p-4`.
- Título interno: `h2.text-xs.font-semibold.text-(--text-primary)`; descripción debajo
  `p.text-xs.text-(--text-secondary)`; contenedor `flex flex-col gap-3 p-4`.
- Sub-bloques dentro de una Card (caja de datos, editor de línea): `rounded border
  border-(--border-color) bg-(--bg-primary) p-3` (hundido) o `bg-(--bg-secondary)` si la Card ya
  es el fondo (`bg-secondary` sobre `bg-secondary` + borde = caja "flotante" del sub-editor).

## 4. Input — `Input.tsx`

```
label.flex.flex-col.gap-1
├─ span.text-xs.font-medium.text-(--text-secondary)   {label}{required && <span class="ml-0.5 text-(--color-danger-text)">*</span>}
├─ input  (clases abajo)
├─ span.text-xs.text-(--text-muted)                    {hint}   (opcional)
└─ span.text-xs.text-(--color-danger-text)             {error}  (opcional)
```
Input `size="md"` (default):
```
w-full rounded border border-(--border-color) bg-(--bg-primary) px-3 py-2 sm:py-1.5
text-xs text-(--text-primary) placeholder:text-(--text-muted) transition-colors
disabled:cursor-not-allowed disabled:opacity-60
```
`size="sm"` (barras de filtro, celdas de tabla editable): cambia a `px-2 py-1`.

- **Sin estado de foco propio**: el foco lo da la regla global `:focus-visible` (outline 2px acento,
  offset 2px). No usar `focus:ring-*` ni `focus:outline-none`.
- Error: además del texto, borde `border-(--color-danger-border)`.
- Tipos usados: `text`, `email`, `password`, `number` (montos, con `min="0"` y `step`), `date`, `file`
  (mismo estilo; el botón nativo del archivo se deja como está), `color` (ver BrandColor en 05).
- Siempre con `label`. Si el label no debe verse (celda de tabla), usar `aria-label`.

## 5. Select — `Select.tsx`

Idéntico a Input (mismos tamaños, mismo label/hint/error), elemento `<select>` nativo, sin
placeholder. Opciones de carga: `<option>Cargando…</option>` con el select `disabled`. Opción vacía
explícita: `Selecciona…`, `Sin especificar`, `No aplica` o `Todos los estados` según el caso.

## 6. Textarea — `Textarea.tsx`

Mismo look que Input, `min-h-20` (80px), `resize-y`.

## 7. SearchInput — `SearchInput.tsx` (nuevo, unifica 3 variantes)

```
div.relative (w-48 por defecto | w-full con fullWidth)
├─ Search  pointer-events-none absolute top-1/2 -translate-y-1/2 text-(--text-muted)
│          sm: left-2 h-3 w-3      md: left-2.5 h-3.5 w-3.5
└─ input type="search"  rounded border border-(--border-color) bg-(--bg-primary) text-xs
           text-(--text-primary) placeholder:text-(--text-muted) transition-colors w-full
           sm: py-1 pl-6 pr-2      md: py-1.5 pl-8 pr-3
```
- `size="sm"` en la barra de filtros de listados (junto a selects/fechas `size="sm"`).
- `size="md" fullWidth` arriba de los catálogos (clientes, productos, proveedores), `mb-3`.
- Placeholder con puntos suspensivos: "Cliente, NIT o número…", "Buscar por nombre o identificación…".
- Siempre `aria-label` describiendo qué busca.

## 8. Combobox — `Combobox.tsx`

Select con búsqueda en memoria (catálogos de decenas a cientos de opciones: unidades de medida,
CIIU, cuentas contables, productos).

- Mismo label que Input; input `w-full rounded border border-(--border-color) bg-(--bg-primary)
  px-3 py-2 sm:py-1.5 text-xs …` (unificado a la altura de Input).
- Al enfocar: abre la lista y limpia la consulta; muestra el `label` de la opción elegida cuando está cerrado.
- Lista: `absolute top-full z-30 mt-1 max-h-56 w-full overflow-auto rounded border
  border-(--border-light) bg-(--bg-secondary) shadow-lg`.
- Opción: `block w-full truncate px-3 py-1.5 text-left text-xs hover:bg-(--bg-hover)`;
  resaltada `bg-(--bg-hover) text-(--text-primary)`; resto `text-(--text-secondary)`.
- Sin resultados: `px-3 py-1.5 text-xs text-(--text-muted)` → "Sin resultados".
- Teclado: ↓/↑ mueve, Enter elige, Escape cierra. ARIA combobox completo (`aria-activedescendant`).
- `onMouseDown={e => e.preventDefault()}` en las opciones para que el blur no cierre antes del clic.

## 9. Tabs — `Tabs.tsx`

Pestañas **dentro de una misma página** (no cambian la URL). Ver la tabla de "qué navegación usar"
en 03 §8.

- Barra `flex h-9 items-center border-b border-(--border-light)` (36px), `role="tablist"`.
- Pestaña `h-full border-b-2 px-3 text-xs font-medium transition-colors`:
  activa `border-(--accent-primary) text-(--text-primary)` · inactiva `border-transparent
  text-(--text-secondary) hover:text-(--text-primary)` · deshabilitada `cursor-not-allowed
  border-transparent text-(--text-muted) opacity-60` con `title="{label} (próximamente)"`.
- Diferencia con el SubNav: en Tabs la pestaña activa lleva el **texto en color primario** y solo el
  subrayado en acento; en el SubNav texto y subrayado van en acento (o en el color del documento).

### 9.1 Formularios con pestañas

Cuándo: un formulario con **3 o más grupos de campos** que no caben cómodos en un solo scroll (regla
práctica: más de ~15 campos). Con menos, usar **secciones** (`section` con `h2` y `border-t pt-3`,
05 §2) — es lo preferido en editores de documentos porque se ve todo de una vez.

Dos modos:

| Modo | Uso | Pie del formulario |
|---|---|---|
| **Asistente** (pasos en orden) | Alta de una entidad compleja la primera vez (crear empresa: Identificación · Ubicación y contacto · Información tributaria · Revisión) | `flex items-center gap-2 px-4 pb-4` → `[Cancelar ghost]` · espaciador `flex-1` · `[Atrás secondary]` `[Siguiente primary]`; en el último paso, la acción final (`Crear empresa`) |
| **Libre** (cualquier orden) | Editar una entidad ya creada con muchos datos | Un solo pie para todo el formulario, fuera de las pestañas: `[Cancelar secondary flex-1][Guardar cambios primary flex-1]` |

Reglas:
- Las pestañas van **pegadas arriba** dentro de la Card, sin padding propio; el contenido de cada
  pestaña lleva `p-4` y su grilla de 12 columnas.
- Cambiar de pestaña **no** pierde lo escrito (el estado vive en el formulario padre).
- El último paso del asistente es **Revisión**: resumen por secciones (caja `rounded border` con
  cabecera `bg-(--bg-tertiary) px-3 py-1.5` + link "Editar" que salta a su pestaña) y, si faltan datos
  obligatorios, un `Banner danger` con la lista; cada campo faltante es un botón `underline` que lleva
  a su pestaña. El botón final queda deshabilitado mientras falten datos.
- Un campo con error en una pestaña no visible se señala en la pestaña con un punto
  `ml-1.5 h-1.5 w-1.5 rounded-full bg-(--color-danger)` a la derecha del label (prop `error` de `TabItem`).
- No anidar pestañas dentro de pestañas.

## 10. SegmentedControl — `SegmentedControl.tsx` (nuevo, extraído de Reportes/Declaraciones)

Selector de vista exclusiva (tipo de reporte, tipo de impuesto).

- Contenedor `flex h-9 w-fit overflow-hidden rounded border border-(--border-color)`.
- Opción `px-3 text-xs font-medium transition-colors`: activa `bg-(--accent-primary) text-white`,
  inactiva `bg-(--bg-secondary) text-(--text-secondary) hover:bg-(--bg-hover)`.
- Va con `mb-3` bajo el título de página.

## 11. StatusPill — `StatusPill.tsx`

**Único** componente para estados de un registro (borrador, aceptado, vencido…).

```
span.inline-flex.items-center.gap-1.5.rounded-full.px-2.5.py-0.5.text-xs.font-medium.{tono}
└─ span.h-1.5.w-1.5.shrink-0.rounded-full.{punto}
```
| Tono | Fondo + texto | Punto |
|---|---|---|
| `neutral` | `bg-(--bg-tertiary) text-(--text-secondary)` | `bg-(--text-secondary)` |
| `info` | `bg-(--color-info-bg) text-(--color-info-text)` | `bg-(--color-info)` |
| `success` | `bg-(--color-success-bg) text-(--color-success-text)` | `bg-(--color-success)` |
| `warning` | `bg-(--color-warning-bg) text-(--color-warning-text)` | `bg-(--color-warning)` |
| `danger` | `bg-(--color-danger-bg) text-(--color-danger-text)` | `bg-(--color-danger)` |

Mapeo semántico de estados (mantenerlo igual en todos los módulos):

| Estado del negocio | Tono |
|---|---|
| Borrador, construido, inactivo, archivado, ajuste | `neutral` |
| Enviado, confirmado (esperando algo), traslado, agotado | `info` |
| Aceptado, contabilizado, recibido, activo, entrada | `success` |
| Sin confirmar (revisar), vence en ≤ 30 días, pendiente de aprobación | `warning` |
| Rechazado, error de envío, anulado, cancelado, vencido, salida | `danger` |

Cada módulo define su `Record<Estado, {tone, label}>` **una sola vez** (en `lib/`) y lo importa en
listado, editor y dashboard.

## 12. Tag — `Tag.tsx` (nuevo)

Etiqueta corta no-estado: tipo de documento (`NC`, `ND`, `NA`), "Por defecto", "Stock bajo",
"Super", "Interno", tarifas registradas, acción del registro de actividad.

```
span.inline-flex.items-center.gap-0.5.rounded.px-1.5.py-0.5.text-[10px].font-medium.{tono}   translate="no" si es sigla
```
Tonos: los mismos 5 de StatusPill (fondo pastel + texto) **más** el de identidad de documento
(prop `color="var(--doc-nc)"`): texto del color del documento sobre un *tinte* de ese mismo color
al 15% (`color-mix`). Tinte y no fondo sólido para que se lea igual en claro y en oscuro. Ícono opcional `h-2.5 w-2.5`
(`Star` con `fill-current`, `AlertTriangle`).

Diferencia con StatusPill: el Tag es **rectangular (4px), 10px, sin punto**; el StatusPill es
**píldora, 12px, con punto**. Nunca mezclar.

## 13. Banner — `Banner.tsx`

Mensaje persistente en la página (error de carga, aviso de configuración incompleta).

```
div.flex.items-start.gap-2.rounded.border.px-3.py-2.5.text-xs.{tono}
├─ ícono h-4 w-4 shrink-0   (CheckCircle2 | AlertCircle | AlertTriangle | Info)
└─ div (contenido; puede llevar <p class="mb-1 font-medium"> + lista)
```
Tonos: `success`, `danger`, `warning` (nuevo), `info` → `bg-(--color-X-bg) border-(--color-X-border)
text-(--color-X-text)`. Separación con lo siguiente: `mb-3` cuando va arriba del contenido.

## 14. Toast — `Toast.tsx` + `context/ToastContext.tsx`

- Contenedor fijo `fixed top-3 right-3 z-50 flex flex-col gap-2` (apilados, el más nuevo abajo).
- Toast `flex w-80 items-start gap-2 rounded border px-3 py-2 text-xs shadow-lg transition-all
  duration-300` + tono (`success` / `danger`, mismos tokens que Banner) + entrada desde la derecha.
- Ícono `mt-0.5 h-3.5 w-3.5 shrink-0` (`CheckCircle2` / `XCircle`), mensaje `flex-1`, cerrar
  `shrink-0 opacity-70 hover:opacity-100` con `X h-3.5`.
- API: `toast.success(msg)` (4s), `toast.error(msg)` (6s).
- Cuándo toast vs banner: **resultado de una acción** del usuario → toast; **estado de la página**
  (no se pudo cargar, falta configurar algo) → banner.

## 15. Modal — `Modal.tsx` (nuevo, unifica 9 implementaciones)

```
div.fixed.inset-0.z-50.flex.items-center.justify-center.p-4.transition-all.duration-200   bg-black/0 → bg-black/50
└─ div[role=dialog][aria-modal] .w-full.{max-w}.max-h-[90vh].overflow-y-auto
      rounded-lg border border-(--border-color) bg-(--bg-secondary) p-5 shadow-xl
      transition-all duration-200   opacity-0 scale-95 → opacity-100 scale-100
   ├─ header.mb-4.flex.items-center.justify-between
   │   ├─ div.flex.items-center.gap-2 → ícono h-4 w-4 text-(--accent-primary) + h2.text-sm.font-semibold.text-(--text-primary)
   │   └─ IconButton (X, h-4) — rounded p-1 text-(--text-muted) hover:bg-(--bg-hover) hover:text-(--text-primary)
   ├─ p.mb-3.text-xs.text-(--text-secondary)   (descripción opcional)
   ├─ div.flex.flex-col.gap-3                  (cuerpo: Inputs/Selects)
   └─ footer.mt-5.flex.justify-end.gap-2       [Cancelar secondary] [Acción primary|danger]
```
- Tamaños: `sm` = `max-w-sm` (384), `md` = `max-w-md` (448, default), `lg` = `max-w-lg` (512),
  `xl` = `max-w-2xl` (672).
- Cierra con: clic en el overlay, botón X, tecla **Escape**. El clic dentro de la tarjeta no propaga.
- El foco va al primer campo (`autoFocus`) o al botón primario.
- Mientras se envía: botones deshabilitados, el primario con `loading`.

## 16. ConfirmDialog — `ConfirmDialog.tsx` + `context/ConfirmContext.tsx`

Reemplaza `window.confirm` en toda acción destructiva o irreversible.

- Usa la cáscara del Modal (`size="sm"`, sin header, sin padding propio).
- Cuerpo `flex flex-col items-center gap-3 p-5 text-center`: ícono `h-8 w-8` (`AlertTriangle`
  `--color-danger-text` si `tone="danger"`, `HelpCircle` `--accent-primary` si no) + título
  `text-sm font-semibold` (opcional) + mensaje `text-xs text-(--text-secondary)`.
- Pie `flex justify-end gap-2 border-t border-(--border-light) p-3`: `Cancelar` (secondary) +
  confirmar (`danger` → "Eliminar" por defecto; `primary` → "Confirmar").
- API: `if (!(await confirm("¿Eliminar…?", { tone: "danger" }))) return;`
  y `confirmLabel` para textos como "Confirmar y enviar".

## 17. InfoTip — `InfoTip.tsx`

Ícono ⓘ que abre una explicación. Único componente de ayuda contextual; **solo cambia el texto**,
nunca su apariencia (no acepta `className`).

```
       (i)            <- ícono 12px (muted; acento en hover o abierto)
       /\             <- puntica: apunta al centro del ícono
 +----/  \---------------------------+
 | Texto de 11px, interlineado 1.625, |  <- 320px, p-3, borde 1px, radio 4px, shadow-lg
 | negritas en text-primary.          |
 +------------------------------------+
```

**Disparador:** `button.flex.items-center.rounded-full.transition-colors.hover:text-(--accent-primary)`
con `Info h-3 w-3`; `text-(--text-muted)` cerrado y `text-(--accent-primary)` abierto;
`aria-label="Más información"`, `aria-expanded`, `aria-describedby` hacia el recuadro. Sin
`focus:outline-none` (usa el foco global).

**Recuadro:** `absolute z-50 w-80 rounded border border-(--border-color) bg-(--bg-primary) p-3 shadow-lg`,
`role="tooltip"`, a 10px del ícono (`mt-2.5` / `mb-2.5`) y corrido 8px hacia afuera (`-left-2` /
`-right-2`) para que la puntica no caiga sobre la esquina redondeada.

**Puntica:** `span.absolute.h-2.5.w-2.5.rotate-45.border-(--border-color).bg-(--bg-primary)` —
cuadrado de 10px girado 45° con borde solo en sus dos lados exteriores (`border-l border-t` si el
recuadro está debajo, `border-r border-b` si está arriba), a `-5px` del borde y a 9px del costado: su
centro queda alineado con el centro del ícono (6px). Como tiene el mismo fondo que el recuadro, tapa
el borde en ese tramo y la silueta queda continua, sin cortes.

**Posición:** debajo por defecto; arriba si quedan < 160px hasta el borde inferior de la ventana (la
puntica pasa abajo). Alineado al lado izquierdo del ícono; al derecho si quedan < 320px a la derecha.

**Texto:** `p.relative.text-[11px].font-normal.leading-relaxed.text-(--text-secondary)
[&_strong]:font-semibold [&_strong]:text-(--text-primary)`. `font-normal` explícito para no heredar
el semibold de un h1. Resaltar con `<strong>`, términos técnicos con `<em>`. Máximo ~4 líneas; si
necesita más, es documentación, no un InfoTip.

**Apertura — híbrida (la recomendada y la que implementa el código):**

| Entrada | Comportamiento |
|---|---|
| Mouse encima | Abre a los **150ms** (no se dispara si el mouse solo pasa de largo); cierra **120ms** después de salir (deja cruzar el hueco hasta el recuadro) |
| Clic | **Fija** el recuadro abierto aunque el mouse salga. Se cierra con otro clic, clic fuera o Escape |
| Táctil | Igual que clic (en pantallas táctiles no hay hover) |
| Teclado | Abre al llegar con Tab (`:focus-visible`), cierra al salir del ícono o con Escape |

Por qué híbrida: *solo clic* (como estaba) obliga a un clic por cada duda y se siente torpe en
escritorio; *solo hover* es el estándar de un tooltip de una palabra, pero deja sin acceso a quien usa
pantalla táctil o teclado y se vuelve incómodo con textos de varias líneas. La combinación es la que
usan GitHub, Atlassian y Stripe para ayudas explicativas.

**Animación:** fade + 4px de desplazamiento desde el ícono, 150ms `ease-out`. Sin animación de salida.

**Dónde:** junto a un título de página o de sección (como hermano del texto), junto a un label
(`labelAddon` de Input/Select) o en el encabezado de un panel didáctico. Nunca dentro de un botón.

## 18. Dropdown — `Dropdown.tsx` (nuevo, base de menú de cuenta y notificaciones)

- Contenedor `relative`; panel `absolute right-0 top-full z-30 mt-1 {w} rounded border
  border-(--border-light) bg-(--bg-secondary) text-(--text-primary) shadow-lg origin-top-right
  transition-all duration-150 ease-out` + `opacity-100 scale-100` / `pointer-events-none opacity-0
  scale-95`.
- Ítems: `flex w-full items-center gap-1.5 px-3 py-2 text-left text-xs hover:bg-(--bg-hover)`
  (`py-1.5` en menús largos), ícono `h-3.5` (o `h-3` en menús compactos).
- Título de grupo dentro del menú: `px-3 pb-1 pt-2 text-[10px] font-semibold uppercase
  tracking-wider text-(--text-muted)`.
- Separador: `border-t border-(--border-light)`.
- Cierra con clic fuera, Escape y al elegir un ítem.

## 19. Spinner y cargadores — `Spinner.tsx`

- `Spinner`: `Loader2` con `animate-spin`, sin color propio (hereda `currentColor`).
  Tamaños: `h-3.5` dentro de botones, `h-4` en bloques pequeños, `h-5` carga de página.
- `PageLoader`: `flex min-h-32 items-center justify-center` + `Spinner h-5 w-5 text-(--text-muted)`
  (128px de alto, evita saltos). Para la primera carga de cualquier página o lista.
- `InlineLoader`: `flex min-h-16 items-center justify-center` + `Spinner h-4 w-4 text-(--text-muted)`
  (64px). Dentro de tarjetas y cajas.
- Pantalla completa (verificando sesión): `flex min-h-screen items-center justify-center` + `h-5`.
- Spinner sobre fondo info (cargando documento de origen): `text-(--color-info-border)`.
- Un ícono de carga junto a un label (resolviendo un dato): `Loader2 h-3 w-3 animate-spin text-muted`.
- **Nunca** el texto "Cargando…" en lugar del spinner (sí como `<option>` de un select deshabilitado).

## 20. EmptyState — `EmptyState.tsx` (nuevo)

- En una página/lista: `p.text-xs.text-(--text-secondary)` alineado a la izquierda, frase completa
  que dice qué hacer ("Todavía no has creado ninguna factura."; con filtros: "No hay facturas que
  coincidan con los filtros.").
- Dentro de una tarjeta: `p.py-4.text-center.text-xs.text-(--text-muted)`.
- Con ícono (paneles flotantes): `flex flex-col items-center gap-2 px-4 py-8 text-center` + ícono
  `h-6 w-6 text-muted`.
- Dentro de un editor de líneas: `p.text-xs.text-(--text-muted)` ("Aún no hay líneas — agrega al
  menos una para continuar.").

## 21. Pagination — `Pagination.tsx`

- `mt-3 flex items-center justify-between`; izquierda `text-xs text-(--text-secondary)` →
  "Mostrando 11–20"; derecha `flex gap-2` con dos `Button secondary` ("Anterior" `ChevronLeft`,
  "Siguiente" `ChevronRight`), el de siguiente con `loading` mientras trae la página.
- No se renderiza si no hay página anterior ni siguiente.
- Tamaño de página: 10 en listados. Paginación server-side pide `limit + 1` para saber si hay siguiente.

## 22. Tablas — `lib/tableStyles.ts`

Tres variantes. Constantes listas para usar en `codigo/lib/tableStyles.ts`.

### 22.1 Estándar (listados, líneas de documento)
```
div.overflow-x-auto.rounded.border.border-(--border-color)
└─ table.w-full.text-left.text-xs
   ├─ thead.bg-(--bg-tertiary).text-(--text-secondary)
   │   └─ th.px-3.py-2.font-medium            (columna de acciones: <th class="px-3 py-2" /> vacío)
   └─ tbody
       └─ tr  zebra: índice par bg-(--bg-primary) · impar bg-(--bg-secondary)
           clicable: + cursor-pointer transition-colors hover:bg-(--bg-hover)
           └─ td.px-3.py-2
```
Color de celda: columna identificadora (nombre, número) `text-(--text-primary)`; resto
`text-(--text-secondary)`; números/códigos/montos `font-mono`; montos en tablas financieras
`text-right font-mono`; `whitespace-nowrap` en columnas cortas (fechas, prefijos).
Valor vacío: `—`. Fila en edición: `bg-(--color-info-bg) outline-1 outline-(--color-info-border)`.
Fila seleccionada: `bg-(--bg-selected)`.

### 22.2 Compacta (actividad reciente en dashboards)
```
div.overflow-x-auto → table.w-full.text-left.text-xs
thead.text-(--text-secondary) → th.py-1.5.pr-3.font-medium   (último sin pr-3)
tr.border-t.border-(--border-light)  impar: bg-(--bg-secondary)  · clicable igual que 22.1
td.py-1.5.pr-3
```
Sin borde exterior (ya está dentro de una Card) y sin fondo de cabecera.

### 22.3 Financiera (reportes, balances)
- Cabecera de grupo: `tr.bg-(--bg-tertiary) > td.px-3.py-2.font-semibold.text-(--text-primary)` (colSpan).
- Fila de cuenta: `td.px-3.py-1.5.pl-6.text-(--text-secondary)` + monto `text-right font-mono text-(--text-primary)`.
- Subtotal: `tr.border-t.border-(--border-light).font-medium`.
- Total general: `tr.border-t-2.border-(--border-color).font-semibold` (o `tfoot.bg-(--bg-tertiary).font-semibold`).
- Resultado positivo/negativo: `text-(--color-success-text)` / `text-(--color-danger-text)`.
- Árbol de cuentas: sangría dinámica `style={{ paddingLeft: (nivel − 1) × 12 + 12 }}`.

### 22.4 Tabla de captura (asiento contable)
Inputs `size="sm"` (`px-2 py-1.5`) dentro de celdas `px-2 py-1.5`; columnas numéricas `w-32
text-right font-mono`; fila final con "＋ Agregar línea" (link con `Plus h-3`) y totales.

## 23. Totales — `TotalsBox.tsx`

```
div.flex.flex-col.gap-1.rounded.border.border-(--border-color).bg-(--bg-primary).p-3.text-xs
├─ fila: div.flex.justify-between → span.text-(--text-secondary) label · span.font-mono.text-(--text-primary) valor
├─ fila de deducción (retención): valor text-(--color-danger-text), prefijo "− "
└─ total: div.flex.justify-between.border-t.border-(--border-color).pt-1.font-semibold
```
En formularios va a la derecha: `section.grid.grid-cols-12.gap-3 > div.col-span-12.sm:col-span-4.sm:col-start-9`.
En vista de solo lectura: `div.flex.flex-wrap.justify-end.gap-4.text-xs.text-(--text-secondary)` con
`Subtotal: <span class="font-mono text-primary">…</span>` y el total en `font-semibold`.

## 24. KpiCard y ShortcutCard — `KpiCard.tsx`

**KpiCard** (fila de 4 arriba de cada dashboard):
```
Card.p-4
├─ div.flex.items-center.justify-between.text-xs.font-semibold.uppercase.tracking-wider.text-(--text-muted)
│     {label} + ícono h-3.5 w-3.5 text-(--accent-primary)
├─ div.mt-2.text-xl.font-bold.tabular-nums.text-(--text-primary)     {valor}  (danger-text/success-text si aplica)
└─ div.mt-1.text-xs  tendencia: text-(--color-success-text) "+12% vs mes anterior" | text-(--color-danger-text) · o detalle text-(--text-secondary)
```
Grilla: `mb-4 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4`.

**ShortcutCard** (fila de 3 debajo):
```
Card.flex.flex-col.p-4
├─ div.text-xs.font-semibold.text-(--text-primary)            {título}
├─ div.mt-2.text-lg.font-bold.tabular-nums.text-(--text-primary)  {número}
├─ span.mt-0.5.text-xs.text-(--text-muted)                    {qué significa}
└─ div.mt-3.flex.flex-1.items-end.justify-between.gap-2.border-t.border-(--border-light).pt-2.text-xs
      [Nuevo X] font-medium text-(--accent-primary) hover:underline     [Ver →] flex items-center gap-1 text-(--text-secondary) hover:text-(--accent-primary) + ArrowRight h-3
```
(Si no hay acción "Nuevo", el pie usa `justify-end`.) Grilla `mb-4 grid grid-cols-1 gap-3 sm:grid-cols-3`.

**Resumen de saldo** (cartera, cuentas por pagar): KpiCard sin ícono, valor `font-mono`, en
`mb-3 grid grid-cols-1 gap-3 sm:grid-cols-2`.

## 25. DetailField y KeyValueList — `DetailField.tsx`

Vista de solo lectura.

- **DetailField** (grilla de datos de un documento confirmado):
  `div > span.block.text-xs.text-(--text-secondary) {label} + p.text-xs.text-(--text-primary) {valor}`;
  valor técnico `font-mono`, largo (CUFE) `break-all font-mono`; dato secundario debajo
  `p.text-xs.text-(--text-muted)`. Grilla `grid grid-cols-12 gap-3` con `col-span-6 sm:col-span-3`.
- **KeyValueList** (caja de datos configurados: software, certificado, discrepancia):
  `div.flex.flex-col.gap-1.5.rounded.border.border-(--border-color).bg-(--bg-primary).px-3.py-2.5.text-xs`
  → filas `div.flex.gap-2 > span.w-24.shrink-0.text-(--text-muted) + span.text-(--text-primary|secondary)`.
- **Lista de definición** (revisión del asistente): `dl.grid.grid-cols-[auto_1fr].gap-x-3.gap-y-1.p-3.text-xs`
  → `dt.text-(--text-secondary)` / `dd.text-(--text-primary)`.

## 26. SelectableChip — `SelectableChip.tsx` (nuevo)

Elegir un elemento entre varios visibles (cuenta bancaria, presupuesto).

`rounded border px-3 py-1.5 text-xs transition-colors` · seleccionado `border-(--accent-primary)
bg-(--bg-selected) text-(--accent-primary)` · no seleccionado `border-(--border-color)
text-(--text-secondary) hover:bg-(--bg-hover)` · inactivo `opacity-60`. Puede llevar acciones
internas con `IconButton size="sm"`. Contenedor `mb-3 flex flex-wrap items-center gap-2`.

## 27. Listas de elección (selección de opción entre filas)

Botón-fila: `flex items-center justify-between rounded border border-(--border-color)
bg-(--bg-primary) px-3 py-2 text-left text-xs transition-colors hover:bg-(--bg-hover)
disabled:cursor-default disabled:opacity-60` (elegir empresa, candidato de conciliación). Marca
"Activa": `Tag` tono info o `rounded bg-(--bg-selected) px-1.5 py-0.5 text-(--accent-primary)`.

## 28. Checkbox y radio

Nativos, con `accent-color: var(--accent-primary)` y 14×14px (regla global en `index.css`).
Patrón: `label.flex.items-center.gap-2.text-xs.text-(--text-primary).cursor-pointer > input + span`.
Grupo de checkboxes en caja: `grid grid-cols-1 gap-1 rounded border border-(--border-color)
bg-(--bg-primary) p-2 sm:grid-cols-2`; código en `font-mono` + nombre en `text-(--text-secondary)`.
Aviso legal con checkbox: caja `rounded border border-(--border-color) bg-(--bg-primary) p-2` y
`label.flex.items-start.gap-2` con el input `mt-0.5`.

## 29. TagInput — `TagInput.tsx`

Chips editables (códigos CIIU): contenedor con look de input `flex w-full flex-wrap items-center
gap-1.5 rounded border border-(--border-color) bg-(--bg-primary) px-2 py-1.5`; chip `flex
items-center gap-1 rounded bg-(--bg-tertiary) px-1.5 py-0.5 font-mono text-xs text-(--text-primary)`
con `X h-3` (`text-(--text-muted) hover:text-(--color-danger)`); input interno `min-w-[6rem] flex-1
bg-transparent text-xs outline-none`. Enter o coma agrega; tope `max` muestra "Máximo N códigos."

## 30. AsyncImage — `AsyncImage.tsx`

Imagen que llega asíncrona (logo): mientras carga, recuadro del **mismo tamaño** `flex items-center
justify-center rounded border border-(--border-color) bg-(--bg-primary)` con `Spinner h-4 text-muted`;
cargada `object-contain` con el mismo `className` de tamaño (`h-12 w-12`, `h-16 w-16 rounded-lg p-1`).
Sin imagen: no renderiza nada.

## 31. Links y acciones de texto

| Tipo | Clases |
|---|---|
| Link estándar | `text-(--accent-primary) hover:underline` |
| Link de acción con ícono | `flex items-center gap-1 text-xs text-(--accent-primary) hover:underline` + ícono `h-3` (`ExternalLink`, `ArrowRight` al final, `Plus` al inicio) |
| Link discreto (pie de login) | `text-center text-xs text-(--text-secondary) hover:text-(--accent-primary) hover:underline` |
| Acción "limpiar filtros" | `flex items-center gap-1 text-xs text-(--text-muted) transition-colors hover:text-(--text-primary)` + `X h-3` y texto `hidden lg:inline` |
| Mostrar/ocultar sección | `flex w-fit items-center gap-1 text-xs font-medium text-(--text-muted) transition-colors hover:text-(--text-secondary)` + `ChevronRight`/`ChevronDown h-3.5` |
| Dentro de un banner | `underline` (hereda el color del banner) |
| Externo | `target="_blank" rel="noreferrer"` |

## 32. Tooltips nativos

`title` se usa en botones-ícono, ítems del sidebar colapsado y celdas truncadas. No hay componente
de tooltip propio (el InfoTip es para explicaciones, no para nombrar un botón).
