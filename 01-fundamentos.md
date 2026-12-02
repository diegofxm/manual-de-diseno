# 01 — Fundamentos

## 1. Filosofía

- **Herramienta de trabajo densa, estilo ERP/IDE** (Odoo, VS Code, DataGrip): mucha información por
  pantalla, poco espacio decorativo. El texto dominante de la interfaz mide **12px**.
- **Paleta neutra + un único azul de acento.** Fondos gris muy claro, texto gris azulado (nunca negro
  puro), un azul (`#2f6fb0`) para toda acción primaria, selección y foco. Verde/rojo/ámbar/azul info
  se reservan para **semántica** (éxito, peligro, advertencia, información).
- **Plano.** Bordes de 1px en lugar de sombras. Sombra solo en lo que flota (dropdowns, toasts, modales).
- **El Navbar es la única franja oscura** de la UI en tema claro.
- **Todos los colores son variables CSS**; los componentes nunca usan hex ni colores de Tailwind
  (`red-500`, `green-100`…) ni `style={{}}` para color.
- **Tema claro y oscuro** reales, conmutados con el atributo `data-theme` en `<html>`.

## 2. Cómo se escriben los estilos (Tailwind v4)

- Tailwind v4 con el plugin de Vite (`@tailwindcss/vite`), sin `tailwind.config.js`.
- `src/index.css` empieza con `@import "tailwindcss";` y define los tokens en `:root`.
- Los tokens se consumen con la sintaxis v4 de variable: `bg-(--bg-primary)`, `text-(--text-muted)`,
  `border-(--border-color)`, `hover:bg-(--bg-hover)`, `decoration-(--accent-primary)/40`.
  (Equivale a `bg-[var(--bg-primary)]`; en Tailwind v3 hay que escribirlo así.)
- Tailwind se usa para layout, espaciado, tipografía y estados (`hover:`, `disabled:`, `sm:`…).
- El hover **siempre** es CSS (`hover:`), nunca `onMouseEnter/onMouseLeave`.
- `style={{}}` solo para valores realmente dinámicos (color elegido por el usuario, sangría por nivel
  de una cuenta contable, color por tipo de documento que llega en datos).

## 3. Tokens de color

### 3.1 Estructurales

| Token | Claro | Oscuro | Uso |
|---|---|---|---|
| `--bg-primary` | `#f2f5fa` | `#1e1e1e` | Fondo de la app (`body`, `<main>`), fondo de inputs, filas pares de tabla |
| `--bg-secondary` | `#ffffff` | `#252526` | Tarjetas, sidebar, subnav, dropdowns, modales, filas impares |
| `--bg-tertiary` | `#e5ebf4` | `#2d2d30` | Cabecera de tabla, botón secundario, chips/tags neutros |
| `--bg-hover` | `#dae2ef` | `#3e3e42` | Hover genérico (filas, ítems, botones ghost/icon) |
| `--bg-selected` | `color-mix(in srgb, var(--accent-primary) 15%, var(--bg-secondary))` | `#094771` | Ítem activo del sidebar, chip seleccionado, fila seleccionada |
| `--text-primary` | `#0f2347` | `#cccccc` | Texto principal, valores |
| `--text-secondary` | `#42557a` | `#9d9d9d` | Labels, texto de apoyo, celdas secundarias |
| `--text-muted` | `#8090ab` | `#6e6e6e` | Hints, placeholders, íconos inactivos, "—" |
| `--text-figure` | `#1e355f` | `#cccccc` | Cifras grandes de las tarjetas (`KpiCard`): más suaves que el texto, para que los dígitos grandes en negrita no pesen |
| `--border-color` | `#d0d9e8` | `#3e3e42` | Borde estándar (tarjetas, inputs, tablas) |
| `--border-light` | `#e3e9f3` | `#2d2d30` | Divisores internos (header de tarjeta, filas, menús) |
| `--accent-primary` | `#1d4fa8` | `#2f6fb0` | Acción primaria, links, foco, ítem activo |
| `--accent-hover` | `#153d87` | `#255a8f` | Hover del acento |
| `--navbar-bg` | `#0c3276` | `#2d2d30` | Fondo del Navbar |
| `--navbar-text` | `#eaf0fb` | `#cccccc` | Texto/íconos del Navbar |

Gama clara **"cofacture"** (decisión del dueño, 2026-12-02): todos los colores salen del azul de
la barra, `#0c3276`, el más oscuro; de ahí hacia abajo se aclaran hasta el fondo de la app. El
acento es ese mismo azul un paso más claro, para que un botón no se confunda con la barra, y su
hover vuelve hacia la barra. Los estados son un poco más oscuros y menos saturados, y el azul de
información tira al cian para no confundir un aviso con una acción. El modo oscuro conserva su
acento `#2f6fb0`. La gama anterior, **"azul acero"** (2026-11-27: barra `#2c5478`, acento
`#2f6fb0`, fondo `#f4f6f9`, textos `#1f2d3d` / `#52606d` / `#8a97a6`, cifras `#2c3e50`, bordes
`#d9e0e8` / `#e8edf2`, y los estados `#27ae60` / `#e74c3c` / `#f39c12` / `#3498db`), queda
guardada para el futuro con `data-palette="steel"` en el `<html>`.

**Back office: gama "grafito".** El back office pone `data-palette="graphite"` en su `<html>` y
cambia estos tokens (solo en claro; los textos son los mismos del portal), para que el equipo
nunca lo confunda con el portal; su favicon también es grafito:

| Token | Grafito |
|---|---|
| `--navbar-bg`, `--brand-mark` | `#111827` |
| `--navbar-text` | `#f3f4f6` |
| `--accent-primary` / `--accent-hover` | `#2563eb` / `#1d4ed8` |
| `--bg-primary` / `--bg-tertiary` / `--bg-hover` | `#f6f7f9` / `#eceef2` / `#e3e6eb` |
| `--border-color` / `--border-light` | `#e5e7eb` / `#f1f2f4` |

Otras cuatro gamas (índigo profundo, azul eléctrico, verde azulado, violeta) están en la rama
`try/favicon-brand` para cuando cada persona pueda elegir; ver `docs/design/brand-history/`.

`--bg-selected` en claro se **deriva** del acento (15% acento sobre blanco = `#dde5f2`): si el
proyecto destino cambia el acento, la selección lo sigue sola.

Regla de profundidad: **input (`bg-primary`) más "hundido" que la tarjeta (`bg-secondary`) que lo
contiene**, y la tarjeta más clara que el fondo de la app (`bg-primary`).

### 3.2 Semánticos

| Familia | Sólido | Hover | Fondo pastel (claro / oscuro) | Borde | Texto (claro / oscuro) |
|---|---|---|---|---|---|
| success | `#1f8a50` | `#187040` | `#dbf0e3` / `#1b3a2a` | `#1f8a50` | `#14593a` / `#4ade80` |
| danger | `#c8372d` | `#a82c24` | `#f9dfdc` / `#3a1f1d` | `#c8372d` | `#a3271f` / `#f87171` |
| warning | `#d4890c` | `#b37208` ★ | `#fcefd3` / `#3d2e00` | `#d4890c` ★ | `#774c00` / `#fbbf24` |
| info | `#2b7bb5` | — | `#dceef8` / `#1c333d` | `#2b7bb5` | `#0f4f78` / `#7dd3fc` |

Tokens: `--color-{familia}`, `--color-{familia}-hover`, `--color-{familia}-bg`,
`--color-{familia}-border`, `--color-{familia}-text`. ★ = token nuevo de la unificación (no existía).

Cómo se usan:
- **Sólido** (`--color-danger`): fondo de botón (texto blanco), punto de un StatusPill, ícono de
  acción destructiva (papelera), número de notificaciones.
- **Pastel + texto** (`-bg` + `-text`): banners, toasts, pills de estado, tags, montos en rojo/verde.
- **Texto solo** (`-text`): mensaje de error bajo un input, monto negativo, tendencia `+12%`.

### 3.3 Colores por tipo de documento (identidad, no semántica)

Lógica: el color dice **qué hace el documento sobre el saldo**.

| Token | Claro | Oscuro | Documento | Por qué |
|---|---|---|---|---|
| `--doc-fe` | `var(--accent-primary)` (`#1d4fa8`) | igual | Factura Electrónica | Documento base: el color de la marca |
| `--doc-nc` | `#dc2626` (rojo) | `#f87171` | Nota Crédito | **Resta** al saldo |
| `--doc-nd` | `#047857` (verde) | `#34d399` | Nota Débito | **Suma** al saldo |
| `--doc-na` | `#c2410c` (naranja) | `#fb923c` | Nota de Ajuste | **Ajusta/anula** un Documento Soporte |
| `--doc-ds` | `#7c3aed` (violeta) | `#a78bfa` | Documento Soporte | Circuito aparte (compras a no obligados) |

- Los tonos claros (600/700) pasan contraste AA (≥ 4.5:1) como texto sobre blanco; en oscuro se usan
  los tonos 300/400 por la misma razón. Por eso son tokens que cambian con el tema.
- Uso: `Tag` de tipo (`NC`, `ND`…, en estilo *tinte*: texto del color sobre un fondo del 15% de
  ese color), series y leyendas de gráficas. Las pestañas del SubNav van siempre con
  `--accent-primary`, como todas las pestañas (decisión del dueño, 2026-11-27).
- **Nunca** como fondo de un botón (los CTA siempre son `--accent-primary`) ni para estados: que una
  NC sea roja no significa "error"; el estado de la NC lo dice su `StatusPill`.
- Bloque **de ejemplo** del dominio facturación: en otro dominio se reemplaza por sus categorías, o se omite.

### 3.4 Otros valores de color

| Uso | Valor |
|---|---|
| Overlay de modal y drawer móvil | `bg-black/50` (negro 50%) |
| Divisor dentro del Navbar | `border-white/15` |
| Hover de íconos dentro del Navbar | `hover:bg-white/10` |
| Texto sobre fondo sólido (botón, badge contador, avatar) | `text-white` |
| Gráficas (recharts) | grilla `var(--border-color)`, ejes `var(--text-secondary)`, serie principal `var(--accent-primary)`, cursor de barras `var(--bg-hover)` |
| Color de marca del cliente (PDF) por defecto | `#14345C` (dato, no UI) |

## 4. Tipografía

- Familia: pila de sistema, declarada en `:root`:
  `-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif`.
- Monoespaciada (`font-mono`, pila por defecto de Tailwind:
  `ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, "Liberation Mono", "Courier New", monospace`)
  para: números de documento, NIT/identificaciones, montos dentro de tablas, códigos, CUFE/CUDE,
  URLs, nombre de la empresa activa en el Navbar.
- `tabular-nums` en todo valor numérico grande (KPI) para que las cifras no "bailen".
- `body { font-size: 13px }`, pero casi todo el texto declara `text-xs`.

### 4.1 Escala (unificada)

| Clase | Tamaño / interlineado | Uso exclusivo |
|---|---|---|
| `text-[8.5px] font-bold uppercase tracking-wide` | 8.5px | Título de grupo del Sidebar |
| `text-[9px] font-bold leading-none` | 9px | Contador de la campana de notificaciones |
| `text-[10px]` | 10px | Tags (`NC`, `Por defecto`, `Stock bajo`), iniciales del avatar, título de grupo dentro de un menú |
| `text-[11px]` | 11px | Texto del InfoTip (`leading-relaxed` = 1.625), registro de actividad (tabla densa en `font-mono`) |
| `text-xs` | 12px / 16px | **Tamaño por defecto de todo**: botones, inputs, labels, celdas, ítems de menú, banners, toasts, migas, subtítulos |
| *(body)* | 13px | Solo texto heredado sin clase |
| `text-sm` | 14px / 20px | Título de página (h1), título de modal |
| `text-base` | 16px / 24px | Nombre de marca ("cofacture") en Navbar y pantallas de auth; nombre de empresa en registro público |
| `text-lg` | 18px / 28px | Valor de tarjeta-atajo, de resumen (cartera) y del plan |
| `text-xl` | 20px / 28px | Valor de KPI |

`text-2xl` (24px) o mayor **no se usa**.

### 4.2 Pesos

| Peso | Uso |
|---|---|
| `font-normal` | Texto corrido. Se fuerza en el InfoTip para no heredar el peso del contenedor |
| `font-medium` | Labels de formulario, botones, `<th>`, ítems de navegación, pills, ítem actual de migas |
| `font-semibold` | h1/h2/h3, títulos de tarjeta y modal, totales, fila "Total", marca, estado no leído |
| `font-bold` | Valor de KPI, contador de notificaciones, título de grupo del sidebar |

### 4.3 Estilos de texto recurrentes (copiar exacto)

| Rol | Clases |
|---|---|
| Título de página (h1) | `flex items-center gap-2 text-sm font-semibold text-(--text-primary)` + ícono `h-4 w-4 shrink-0 text-(--accent-primary)` |
| Subtítulo de página | `mt-0.5 text-xs text-(--text-secondary)` |
| Título de tarjeta / sección (h2) | `text-xs font-semibold text-(--text-primary)` |
| "Eyebrow" (título en mayúsculas de widget/KPI/grupo) | `text-xs font-semibold uppercase tracking-wider text-(--text-muted)` |
| Label de campo | `text-xs font-medium text-(--text-secondary)` |
| Asterisco de requerido | `ml-0.5 text-(--color-danger-text)` → `*` |
| Ayuda bajo un campo | `mt-1 text-xs text-(--text-muted)` |
| Error bajo un campo | `text-xs text-(--color-danger-text)` |
| Texto de apoyo de párrafo | `text-xs text-(--text-secondary)` |
| Link | `text-(--accent-primary) hover:underline` |
| Valor numérico KPI | `text-xl font-bold tabular-nums text-(--text-primary)` |
| Monto en tabla | `font-mono` (+ `text-right` en tablas financieras) |

## 5. Escala de medidas (px reales)

Tailwind v4: `--spacing = 0.25rem = 4px`. Valores que aparecen en el proyecto:

| Clase | px | | Clase | px | | Clase | px |
|---|---|---|---|---|---|---|---|
| `0.5` | 2 | | `4` | 16 | | `12` | 48 |
| `1` | 4 | | `5` | 20 | | `14` | 56 |
| `1.5` | 6 | | `6` | 24 | | `16` | 64 |
| `1.75` | 7 | | `7` | 28 | | `20` | 80 |
| `2` | 8 | | `8` | 32 | | `24` | 96 |
| `2.5` | 10 | | `9` | 36 | | `32` | 128 |
| `3` | 12 | | `10` | 40 | | `48` | 192 |
| `3.5` | 14 | | | | | `80` | 320 |

### 5.1 Alturas y anchos estructurales

| Elemento | Medida |
|---|---|
| Navbar | `h-10` = 40px |
| SubNav | `h-10` = 40px |
| Tabs dentro de contenido / SegmentedControl | `h-9` = 36px |
| Sidebar expandido / colapsado | `w-48` = 192px / `w-10` = 40px |
| Celda de marca del Navbar (alineada con el sidebar) | `w-48` = 192px; botón hamburguesa en celda `w-10` |
| Input / Select / Botón (móvil) | 34px (`py-2` + línea 16px + borde 2px) |
| Input / Select / Botón (≥640px) | 30px (`sm:py-1.5`) |
| Input compacto de barra de filtros (`size="sm"`) | 26px (`py-1`) |
| Popover InfoTip, panel de notificaciones, toast | `w-80` = 320px |
| Menú de usuario | `w-48` = 192px |
| Búsqueda de barra de filtros | `w-48` = 192px |
| Lista del Combobox | `max-h-56` = 224px con scroll |
| Lista de notificaciones | `max-h-80` = 320px con scroll |
| Etiqueta de ítem del sidebar (expandido) | `max-w-30` = 120px |
| Celda de texto truncada (tercero en tablas compactas) | `max-w-45` = 180px |

### 5.2 Anchos de contenedor

| Clase | px | Uso |
|---|---|---|
| `max-w-sm` | 384 | Tarjeta de login/registro/recuperación, ConfirmDialog, modal chico, formularios de "Mi cuenta" |
| `max-w-md` | 448 | Modales de captura (pago, ajuste, traslado, correo), registro público |
| `max-w-lg` | 512 | Modal con lista (conciliar, plan) |
| `max-w-2xl` | 672 | Modal ancho (sincronizar rangos DIAN) |
| `max-w-4xl` | 896 | Onboarding (crear primera empresa) |
| *(sin límite)* | — | Todas las páginas del dashboard: **todo a todo el ancho disponible** |

### 5.3 Espaciados recurrentes

| Contexto | Valor |
|---|---|
| Padding de página (`<main>` → contenido) | `p-4` = 16px |
| Padding de tarjeta | `p-4` (16px); tarjeta de ajuste compacto `p-3` (12px); modal `p-5` (20px) |
| Encabezado de tarjeta con borde | `px-4 py-3` |
| Separación título de página → contenido | `mb-3` = 12px |
| Separación migas → título | `mb-1` = 4px |
| Gap en formularios (grilla y columnas) | `gap-3` = 12px |
| Gap entre secciones de un formulario largo | `gap-4` = 16px, cada sección con `border-t pt-3` |
| Gap entre tarjetas apiladas (configuración) | `gap-4` |
| Gap de grilla de KPIs | `gap-3`, `mb-4` |
| Gap label → input | `gap-1` = 4px |
| Gap ícono → texto en botón | `gap-1.5` = 6px |
| Gap entre botones de una barra de acciones | `gap-1.5` (cabecera de editor) / `gap-2` (pie de formulario/modal) |
| Celda de tabla estándar | `px-3 py-2` |
| Celda de tabla compacta | `py-1.5 pr-3` |

## 6. Radios

| Clase | px | Uso |
|---|---|---|
| `rounded` | 4 | **Por defecto**: botones, inputs, selects, tablas, dropdowns, tags, banners, toasts, cajas internas, ítems de menú |
| `rounded-lg` | 8 | Contenedores grandes: `Card`, modales, logo de empresa |
| `rounded-full` | 50% | StatusPill, punto de color, avatar de iniciales, contador de notificaciones, botón del InfoTip |
| `rounded-sm` | 4 (v4) | Solo el cuadradito de leyenda de gráfica (2×2 → `h-2 w-2`) |

`rounded-md`, `rounded-xl` y mayores **no se usan**.

## 7. Bordes

- Siempre `1px solid`. Dos tonos: `--border-color` (contorno de componentes) y `--border-light`
  (divisores internos: bajo el encabezado de una tarjeta, entre ítems de menú, entre filas compactas).
- `border-b-2` (2px) solo como indicador de pestaña activa (SubNav y Tabs).
- `border-t-2 border-(--border-color)` para la fila de **total general** de tablas financieras.
- `outline-1 outline-(--color-info-border)` + `bg-(--color-info-bg)` para la fila que se está editando
  dentro de un editor de líneas.

## 8. Sombras

| Clase | Valor Tailwind | Uso |
|---|---|---|
| *(ninguna)* | — | Tarjetas, tablas, inputs: **solo borde** |
| `shadow-lg` | `0 10px 15px -3px rgb(0 0 0/.1), 0 4px 6px -4px rgb(0 0 0/.1)` | Dropdowns, lista del combobox, popover de InfoTip, toasts, tooltip de gráficas |
| `shadow-xl` | `0 20px 25px -5px rgb(0 0 0/.1), 0 8px 10px -6px rgb(0 0 0/.1)` | Modales, drawer móvil del sidebar |

## 9. Capas (z-index, unificado)

| z | Qué |
|---|---|
| `z-30` | Dropdowns y listas flotantes (menú de usuario, notificaciones, combobox) |
| `z-40` | Drawer móvil del sidebar + backdrop |
| `z-50` | Modales, ConfirmDialog, contenedor de toasts, popover de InfoTip |

## 10. Breakpoints

Los de Tailwind por defecto: `sm` 640px, `md` 768px, `lg` 1024px.

| Umbral | Efecto |
|---|---|
| < 640px | Inputs/botones de 34px de alto; grillas de formulario a 1 columna (`col-span-12`); nombre de empresa del Navbar oculto |
| ≥ 640 (`sm`) | Inputs/botones de 30px; grillas de 12 columnas reparten (`sm:col-span-*`) |
| < 768px | Sidebar desaparece; la hamburguesa abre un **drawer** superpuesto |
| ≥ 768 (`md`) | Sidebar fijo a la izquierda, colapsable; celda de marca del Navbar de 192px |
| < 1024px | Sidebar arranca **colapsado** la primera vez (sin preferencia guardada); filtros en fila propia |
| ≥ 1024 (`lg`) | Filtros en la misma fila que la búsqueda (`lg:contents`); acciones del editor a la derecha del título |

## 11. Iconografía

- **Una sola librería: `lucide-react`** (trazo outline, grosor por defecto 2). Ningún ícono a color
  salvo los SVG de marca.
- Tamaños (siempre `h-N w-N` iguales, `shrink-0` cuando va junto a texto que puede envolver):

| Tamaño | px | Uso |
|---|---|---|
| `h-2.5 w-2.5` | 10 | Ícono dentro de un tag (`Star`, `AlertTriangle`) |
| `h-3 w-3` | 12 | Chevron de migas/menús, ícono de InfoTip, "Ver todos →", "Limpiar ×", lupa de filtros, acciones de chips |
| `h-3.5 w-3.5` | 14 | **El más usado**: ícono dentro de un botón, ícono de acción de fila, ítem de sidebar, ítem de menú, eyebrow de KPI |
| `h-4 w-4` | 16 | Ícono del título de página, ícono de título de modal, íconos del Navbar, cerrar modal, banners |
| `h-5 w-5` | 20 | Logo en Navbar/auth, spinner de carga de página |
| `h-6 w-6` | 24 | Ícono de estado vacío (campana tachada) |
| `h-8 w-8` | 32 | Ícono grande del ConfirmDialog y de la pantalla de "¡Listo!" |

- Color: hereda `currentColor`. Íconos de título → `text-(--accent-primary)`. Íconos de estado
  inactivo → `text-(--text-muted)`. Acción destructiva → `text-(--color-danger)`.
- **Íconos de acción (norma)** — siempre el mismo ícono para la misma acción: Crear `Plus`, Editar
  `Pencil`, Eliminar `Trash2`, Archivar `Archive`, Buscar `Search`, Cerrar `X`, Cargando `Loader2`,
  Ver/abrir `ExternalLink`, Ir a `ArrowRight`, Exportar/descargar `Download`, Enviar `Send`, Correo
  `Mail`, Copiar `Copy`→`Check`, Menú `Menu`, Notificaciones `Bell`, Contexto activo `Server`,
  Ayuda `Info`.
- **Íconos de módulo (ejemplo de la fase actual, ver 03 §7)**: Documentos `Files`, Ventas
  `ShoppingCart`, Empresas `Building2`, Clientes `Users`, Productos `Package`, Configuración `Settings`.
  Por tipo de documento: Factura `FileText`, Nota Crédito `FileMinus`, Nota Débito `FilePlus`,
  Documento Soporte `BookCopy`, Nota de Ajuste `FileDiff`. Un módulo nuevo elige su ícono una vez y
  lo usa igual en Sidebar y en el h1 de todas sus páginas.

## 12. Marca y logo (`frontend/public`)

La marca es el dibujo del dueño (2026-11-27): un **cuadro de esquinas redondeadas con una C
blanca**. Las marcas anteriores (el documento con "CO" y el favicon de dos azules) están guardadas
en `docs/design/brand-history/` de cofacture-platform.

| Pieza | Dónde | Cómo se ve |
|---|---|---|
| `BrandLogo` | Navbar y pantallas de acceso (login, registro, invitación…) | Cuadro en `--brand-mark` (el color del Navbar), **borde blanco de 1,5 px** (`--brand-mark-ring`) y C blanca (`--brand-mark-ink`) |
| `public/favicon.svg` del portal | Pestaña del navegador | Cuadro lleno en azul acero `#2c5478` y C blanca, **sin borde** |
| `public/favicon.svg` del back office | Pestaña del navegador | Cuadro lleno en grafito `#111827` y C blanca, **sin borde** |

Norma:
- **El borde blanco es solo del logo del Navbar:** sin él, el cuadro se perdería sobre una barra
  de su mismo color. El favicon nunca lleva borde: es el cuadro lleno con el color de cada
  aplicación, para distinguir las pestañas del portal y del back office.
- **Un solo componente `BrandLogo`** (`codigo/components/brand/BrandLogo.tsx`), con los colores de
  los tokens `--brand-mark*`, que cada gama cambia (grafito en el back office).
- **Lockup único**: ícono `h-5 w-5` (20px de alto) + `gap-2` (8px) + palabra de marca
  `text-base font-semibold` (16px, 600) en minúsculas. Mismo tamaño y peso en Navbar, login,
  registro, recuperación, invitación y configurar contraseña.
