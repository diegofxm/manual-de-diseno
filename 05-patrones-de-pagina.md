# 05 — Patrones de página

Recetas completas. Toda página del dashboard empieza con `<div className="p-4">` y ocupa **todo el
ancho disponible** (no hay `max-w` en páginas, solo en tarjetas de auth, modales y formularios de
"Mi cuenta").

## 1. Página de listado

```
div.p-4
├─ PageHeader  (migas solo si la sección tiene padre; h1 con ícono; acción primaria "Nuevo X")
├─ Barra de filtros  div.mb-3.flex.flex-wrap.items-center.gap-2
│   ├─ SearchInput size="sm" (w-48)
│   └─ div.flex.w-full.items-center.gap-2.lg:contents      ← en < 1024px los filtros bajan a su propia fila
│       ├─ Select size="sm"  ("Todos los estados" …)
│       ├─ Input size="sm" type="date" title/aria-label "Desde"
│       ├─ Input size="sm" type="date" title/aria-label "Hasta"
│       └─ "Limpiar" (solo si hay algún filtro activo)
├─ Banner danger (si error)
├─ PageLoader | EmptyState | Tabla estándar (filas clicables → editor)
└─ Pagination
```

Catálogos (clientes, productos, proveedores) usan en cambio un `SearchInput size="md" fullWidth`
(`mb-3`) y filtran en memoria; las acciones van por fila (`IconButton` exportar/editar/eliminar).

Crear/editar en catálogos es **inline**, sin cambiar de ruta: el título pasa a "Nuevo cliente" o al
nombre del registro, las migas muestran `Clientes › Nuevo cliente` (con `onClick` que vuelve), la
búsqueda y el botón "Nuevo" se ocultan y aparece `Card.mt-3 > Form`.

## 2. Formulario de entidad

```
form.flex.flex-col.gap-3.p-4            (dentro de una Card)
├─ div.grid.grid-cols-12.gap-3
│   └─ cada campo en div.col-span-12 sm:col-span-N   (N: 1 DV · 2 cantidad · 3 fecha/moneda/código · 4 · 5 · 6 · 7 · 8 · 9 · 12)
├─ …
└─ div.flex.gap-2 → [Cancelar secondary flex-1] [Crear / Guardar cambios primary flex-1]
```

Formularios largos (documentos) separan bloques con secciones:
```
div.flex.flex-col.gap-4.p-4
├─ grilla de cabecera (rango de numeración, moneda, nota)
├─ section.flex.flex-col.gap-2.border-t.border-(--border-color).pt-3
│   ├─ h2.text-xs.font-semibold.text-(--text-primary)   "Cliente"
│   └─ contenido
├─ section … "Líneas" (editor de líneas)
├─ section … "Forma de pago"
├─ section.grid.grid-cols-12.gap-3.border-t.pt-3 → TotalsBox en col-span-4 col-start-9
└─ div.flex.gap-2 → [Cancelar][Crear borrador / Guardar borrador]
```

Reglas:
- Ayuda bajo un select (p. ej. "Próximo número: SETP990000013"): `mt-1 text-xs text-(--text-muted)`.
- Campos condicionales (DV solo si es persona jurídica; % solo si hay impuesto) aparecen/desaparecen
  sin animación y se reparten las columnas (`col-span-9 sm:col-span-3` + `col-span-3 sm:col-span-1`).
- Botón de verificación junto a un campo: `Button secondary className="self-start"` + resultado
  `text-xs text-(--text-secondary)` debajo.
- El botón primario se deshabilita mientras falten datos obligatorios (`disabled={!canSubmit}`).

### 2.1 Asistente por pasos (crear empresa)

`Tabs` arriba (Identificación · Ubicación · Tributaria · Revisión); cada paso es una grilla `p-4`;
pie `flex items-center gap-2 px-4 pb-4` → `[Cancelar ghost]` · `div.flex-1` · `[Atrás secondary]`
`[Siguiente primary]`. El paso de revisión muestra secciones resumen (`rounded border` con cabecera
`bg-(--bg-tertiary) px-3 py-1.5` título `text-xs font-semibold` + link "Editar") y un Banner danger con
la lista de datos faltantes, cada uno como link `underline` que salta a su pestaña.

### 2.2 Editor de líneas (sub-formulario)

1. Tabla estándar de líneas ya agregadas (acciones editar `IconButton neutral` / quitar `danger`).
2. Vacío: "Aún no hay líneas — agrega al menos una para continuar."
3. Botón `secondary` "＋ Agregar línea" → reemplazado por la caja del sub-formulario
   `rounded border border-(--border-color) bg-(--bg-secondary) p-3` con su propia grilla de 12.
4. Pie de la caja: `col-span-12 flex items-center justify-between pt-1` → a la izquierda
   "Total de la línea: $ 0" (`text-xs text-secondary` + valor `font-mono text-primary`), a la
   derecha `[Cancelar ghost] [＋ Agregar | ✎ Guardar cambios primary]`.
5. La fila en edición se resalta (fila info, 04 §22.1).

### 2.3 Bloque de entidad elegida (cliente/proveedor seleccionado)

`flex items-center justify-between rounded border border-(--border-color) bg-(--bg-primary) px-3 py-2
text-xs` → nombre `text-primary` + ` — NIT · correo · teléfono` en `text-secondary`; a la derecha
`[✎ Editar secondary] [⇄ Cambiar ghost]`.

## 3. Editor de documento (con estados)

```
div.p-4
├─ Breadcrumbs   Documentos › Factura Electrónica › SETP990000012 (muted)
├─ PageHeader    h1 "Factura SETP990000012" · acciones: [● Aceptado] [Consultar estado] [Ver PDF] [Clonar] [Descargar XML] … [Eliminar borrador danger] [Confirmar y enviar success]
├─ Banner danger (error) · Banner info (falta configuración para confirmar)
└─ si borrador → Card.mt-3 > Formulario
   si confirmado → Card.mt-3.flex.flex-col.gap-4.p-4 (vista de solo lectura, §4)
```
- Mientras carga: `PageLoader` con `p-4`.
- Las acciones disponibles dependen del estado (los botones se ocultan, no se deshabilitan,
  salvo "Confirmar" cuando falta configuración — ese se deshabilita y un Banner info explica por qué).
- Cada acción asíncrona tiene su propio `loading` en su botón.
- Acciones destructivas o irreversibles pasan por `ConfirmDialog`; el resultado se informa con toast.

## 4. Vista de solo lectura (documento confirmado)

```
Card.mt-3.flex.flex-col.gap-4.p-4
├─ div.grid.grid-cols-12.gap-3.text-xs  → DetailField × 4 (col-span-6 sm:col-span-3) + CUFE (col-span-12, break-all font-mono)
├─ p.text-xs > a  "Ver representación gráfica en el portal de la DIAN" (link externo)
├─ Bloque de estado externo  flex items-start gap-2 rounded border border-(--border-color) bg-(--bg-primary) p-3 text-xs
│     ícono h-3.5 mt-0.5 (success/danger/info) + "Estado DIAN: Validado" font-medium + descripción text-secondary
├─ Documentos relacionados: p.mb-1.5.text-xs.font-semibold "Notas emitidas (2)" + lista
│     div.flex.items-center.justify-between.rounded.border.border-(--border-color).bg-(--bg-secondary).px-3.py-2.text-xs
│       (nombre font-medium + monto font-mono text-secondary) · (StatusPill + link "Ver" ExternalLink h-3)
├─ Tabla estándar de líneas
└─ Totales en línea (04 §23), "Saldo efectivo" en font-semibold text-(--accent-primary)
```

Panel didáctico de saldo (nota contra su documento de origen): caja info
`mt-3 rounded border border-(--color-info-border) bg-(--color-info-bg) p-3 text-xs`, título
`font-semibold text-(--color-info-text)` + InfoTip, filas `flex justify-between` con label
`text-(--color-info-text) opacity-80`, montos `font-mono`, débito `+` en success-text, crédito `−` en
danger-text, borrador en `italic`, pendiente `opacity-50`, total con `border-t border-(--color-info-border)
pt-1.5 font-semibold`.

## 5. Panel de estadísticas de un módulo

Es la **primera pantalla de cada módulo con subpáginas**: lo que aparece al hacer clic en el ítem del
Sidebar (pestaña "Panel" del SubNav, 03 §7.2). Receta completa en
`codigo/examples/ModulePanelExample.tsx` (Panel de Documentos). Las métricas concretas son ejemplo;
la estructura es norma.

```
div.p-4
├─ PageHeader  h1 con el ícono del módulo + subtítulo (empresa activa / periodo). Sin migas.
├─ PageLoader mientras carga
├─ 1. KPIs       mb-4 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4 → exactamente 4 × KpiCard
├─ 2. Atajos     mb-4 grid grid-cols-1 gap-3 sm:grid-cols-3 → 3 × ShortcutCard (uno por subpágina importante)
└─ 3. Actividad  Card.p-4 → WidgetHeader "Actividad reciente" + SeeAllLink + tabla compacta (5–8 filas)
                 o EmptyState variant="card"
```

Panel de **Documentos** (fase actual, ejemplo):

| Bloque | Contenido |
|---|---|
| KPIs | Ingresos del mes (con tendencia vs mes anterior) · Documentos emitidos (con tendencia) · Tasa de aprobación (aceptados/emitidos) · Borradores pendientes |
| Atajos | Facturas (emitidas este mes · "Nueva factura") · Notas (crédito + débito del mes) · Documento Soporte (emitidos · "Nuevo DS") |
| Actividad | Últimos documentos de todos los tipos: Fecha · Número (mono) · Tipo (`Tag` con el color del documento) · Tercero (truncado 180px) · Total (derecha, mono) · Estado (`StatusPill`); clic → editor de ese tipo |

Reglas:
- Toda la agregación se hace en el frontend con los listados existentes (no hay endpoints de stats).
- Tendencia: `pctDelta(actual, anterior)` → "+12%"/"−5%"/"nuevo"; verde si ≥ 0, rojo si < 0.
- Un valor "malo" (stock bajo, vencido) pinta el número en `danger-text` (`valueTone="danger"`).
- Opcional: una fila extra con eyebrow `p.mb-2` + otra grilla de 4, o un layout `lg:grid-cols-3`
  con la actividad en `lg:col-span-2` y "Accesos rápidos" al lado (lista de botones `flex items-center
  gap-2 rounded px-1.5 py-2 text-left text-xs text-(--text-secondary) transition-colors
  hover:bg-(--bg-hover) hover:text-(--text-primary)` con ícono `h-3.5`).
- No hay dashboard global de Inicio ni tarjetas arrastrables/personalizables.

### 5.1 Estadísticas de un módulo simple (catálogos sin SubNav)

Empresas, Clientes y Productos no tienen subpáginas, así que sus estadísticas van **en la misma
página del listado**, arriba:

```
div.p-4
├─ PageHeader  h1 + botón "Nuevo X"
├─ franja de KPIs  mb-3 grid grid-cols-1 gap-3 sm:grid-cols-3 (3 KpiCard, o 4 con lg:grid-cols-4)
├─ SearchInput md fullWidth (mb-3)
└─ tabla …
```
Ejemplos de métricas (a confirmar por módulo): Clientes — total, nuevos este mes, sin correo ·
Productos — total, con impuesto, sin precio · Empresas — total, activa, certificado por vencer.
La franja se oculta mientras se crea/edita un registro inline.

### 5.2 Gráficas (recharts)

- Gráficas **opcionales** dentro de un Panel (una Card `p-4` con `WidgetHeader`). Contenedor
  `ResponsiveContainer width="100%" height={200}`.
- Área: `type="monotone"`, `strokeWidth 2`, trazo `var(--accent-primary)`, relleno con
  `linearGradient` del acento (opacidad 0.25 → 0), sin puntos; punto activo r=4 con borde
  `var(--bg-secondary)` de 2px.
- Barras horizontales: `radius [0, 3, 3, 0]`, una `Cell` por categoría con el color de su tipo
  (`var(--doc-*)`).
- Grilla `strokeDasharray="3 3" stroke="var(--border-color)"`, solo líneas en un eje.
- Ejes sin línea ni marcas (`axisLine={false} tickLine={false}`), `tick={{ fontSize: 11, fill:
  "var(--text-secondary)" }}`, eje Y de dinero abreviado (`$1.2M`, `$350k`).
- Tooltip propio: `rounded border border-(--border-color) bg-(--bg-secondary) px-3 py-2 text-xs
  shadow-lg` → `label text-secondary` + `valor font-semibold text-primary`.
- Cursor: línea `var(--accent-primary)` 1px punteada `4 2` (área) / `fill: var(--bg-hover)` (barras).
- Leyenda manual bajo la gráfica: cuadrito `inline-block h-2 w-2 rounded-sm` + label + conteo
  `font-medium tabular-nums`.
- **Nunca hex** en props de recharts: `var(--token)` funciona en atributos SVG y respeta el tema.

## 6. Configuración

- Página: PageHeader + `div.flex.flex-col.gap-4` de Cards, una por tema (perfil, software y
  certificado, logo, color de marca, autorregistro, rangos de numeración).
- Card de configuración: `Card.flex.flex-col.gap-3.p-4` → cabecera `flex items-center
  justify-between` (h2 `text-xs font-semibold` + botón `secondary` "✎ Editar" o acciones) →
  descripción `text-xs text-(--text-secondary)` → contenido.
- Vista ↔ edición en la misma Card: en vista, datos (KeyValueList o grilla `grid-cols-2 gap-x-6
  gap-y-2 border-t pt-3 text-xs`); en edición, el formulario y `[Cancelar secondary][Guardar primary]`
  arriba a la derecha.
- Card con subsecciones: `gap-5`, separadas por `div.border-t.border-(--border-light)`, cada una con
  `h3.text-xs.font-semibold` + ícono `h-3.5 text-muted` y su botón `danger` "Quitar" a la derecha.
- Ajustes de un control (General): fila de Cards compactas `flex flex-wrap gap-3` → `Card.flex.items-center
  .justify-between.gap-6.p-3` con `p.text-xs.font-medium.text-primary` (nombre) + `p.text-xs.text-secondary`
  (valor actual) a la izquierda y el control (ThemeToggle, Select sm) a la derecha.
- ThemeToggle: `rounded border border-(--border-color) p-1.5 text-(--text-secondary) transition-colors
  hover:bg-(--bg-hover)` con `Moon`/`Sun h-4`.
- Color de marca: `input type="color"` `h-9 w-12 cursor-pointer rounded border p-0.5` + Input sm
  `w-24 font-mono` del hex + muestra `h-7 w-7 rounded border` con `style={{ backgroundColor }}`.
- Panel con QR + URL copiable: QR `h-32 w-32 rounded border`; URL en caja `break-all rounded border
  bg-(--bg-primary) py-1.5 pl-2 pr-8 font-mono text-xs text-secondary` con `IconButton sm` absoluto a la
  derecha (`Copy` → `Check` en success-text por 2s).
- Quien no tiene permiso **no ve** el control (no se muestra deshabilitado); en su lugar
  `p.text-xs.text-(--text-muted)` "Solo un administrador o dueño de la empresa puede editar esto."
- Lista "Activos / Inactivos": label `text-xs font-medium text-secondary`, inactivos colapsados
  detrás del toggle "mostrar/ocultar" (04 §31).

## 7. Pantallas de autenticación

```
div.flex.min-h-screen.items-center.justify-center.bg-(--bg-primary).px-4
└─ Card.w-full.max-w-sm
   ├─ div.flex.items-center.gap-2.border-b.border-(--border-light).px-4.py-3   → BrandLogo h-5 w-5 text-(--accent-primary) + span.text-base.font-semibold "cofacture"
   └─ form.flex.flex-col.gap-3.p-4
       ├─ (p.text-xs.text-secondary instrucción, opcional)
       ├─ Banner danger (error)
       ├─ Input… (con autoComplete correcto: email, current-password, new-password, name)
       ├─ Button primary w-full con ícono (LogIn / UserPlus / KeyRound / Mail)
       └─ link de pie centrado text-xs
```
- Confirmación de contraseña: error en vivo bajo el campo ("Las contraseñas no coinciden").
- Pantalla de resultado (correo enviado, enlace inválido): mismo marco, cuerpo `flex flex-col gap-3 p-4`.
- Onboarding (sin empresa): mismo marco pero `max-w-4xl`, `py-8`, cabecera con ícono `Building2` y
  `h1.text-sm.font-semibold` + "Cerrar sesión" `text-xs text-secondary hover:text-primary` a la derecha.
- Registro público de cliente: `items-start pt-8 sm:items-center sm:pt-0`, `max-w-md`; cabecera
  centrada `flex flex-col items-center gap-3 border-b px-6 py-7 text-center` con el logo del emisor
  (`AsyncImage h-16 w-16 rounded-lg p-1`), "Regístrate como cliente de" `text-xs text-secondary` y el
  nombre `h1.text-base.font-semibold`; formulario `p-5`. Paso de confirmación y de éxito: `flex flex-col
  items-center gap-3/4 p-8 text-center` con ícono `h-8 w-8` y pregunta `text-sm font-semibold`.

## 8. Estados de una vista

| Estado | Patrón |
|---|---|
| Cargando la primera vez | `PageLoader` (nunca una tabla vacía ni texto "Cargando…") |
| Cargando la página siguiente | La tabla actual se queda; el botón "Siguiente" muestra `loading` |
| Error al cargar | `Banner tone="danger"` arriba del contenido |
| Error de una acción | `toast.error(mensaje del servidor o genérico)` |
| Éxito de una acción | `toast.success("Cliente eliminado.")` (frase corta con punto final) |
| Vacío sin filtros | `EmptyState` que invita a crear |
| Vacío con filtros | `EmptyState` "No hay X que coincidan con los filtros." |
| Sin permiso | El control no se renderiza + nota muted |
| Sin conexión al servidor | `ConnectionBanner` global |
| Valor ausente | `—` (raya), nunca vacío |

## 9. Formatos de datos

| Dato | Formato |
|---|---|
| Moneda | `Intl.NumberFormat("es-CO", { style: "currency", currency: "COP", maximumFractionDigits: 2 })` → `$ 1.234.567,5` |
| Fecha de calendario | `DD/MM/AAAA`, armada a mano desde el string `YYYY-MM-DD` (sin `new Date`, evita correr un día por zona horaria) |
| Fecha con hora (auditoría) | `toLocaleDateString("es-CO", { day: "2-digit", month: "short", year: "numeric" })` + hora `HH:MM` separadas por ` · ` |
| "Hoy" | En la zona del negocio (`America/Bogota`), nunca `new Date().toISOString().slice(0,10)` |
| Número de documento | prefijo + consecutivo sin espacio, `font-mono` (`SETP990000012`); sin número → "Borrador" |
| Identificación | `NIT 900123456-7` / tipo + número en `text-muted` debajo del nombre |
| Porcentajes | `19%`, tendencia con signo `+12%` |
