# 03 — Layout y navegación

Implementación unificada: `codigo/components/layout/` (todo recibe datos por props, sin contextos de API).

## 1. Shell de la aplicación

```
┌──────────────────────────────────────────────────────────────────────────┐
│ [☰]│ ▣ cofacture  ┆  ⧉ Empresa: ACME S.A.S                  [🔔³] [JD ▾] │ Navbar h-10 (40px) — fondo --navbar-bg
├────┴─────────────┬───────────────────────────────────────────────────────┤
│ OPERACIÓN        │ Panel │ Factura Electrónica │ Nota Crédito │ …        │ SubNav h-10 — solo en módulos con subpáginas
│ ▤ Documentos ◀   ├───────────────────────────────────────────────────────┤
│ 🛒 Ventas (próx.) │ Documentos › Factura Electrónica › SETP990000012      │ migas  (mb-1)
│ CATÁLOGOS        │ 📄 Factura SETP990000012      [● Aceptado] [Ver PDF]  │ h1     (mb-3)
│ 🏢 Empresas       │ ┌───────────────────────────────────────────────────┐ │
│ 👥 Clientes       │ │ Card …                                            │ │ <main> p-4, bg-primary, overflow-auto
│ 📦 Productos      │ └───────────────────────────────────────────────────┘ │
├──────────────────┤                                                       │
│ ⚙ Configuración  │                                                       │
└──────────────────┴───────────────────────────────────────────────────────┘
  Sidebar w-48 (192px) / w-10 (40px) — bg-secondary, border-r
  (Menú de la fase actual = EJEMPLO, ver §7. La estructura es la norma.)
```

Estructura DOM y clases exactas:

```
div.flex.h-screen.flex-col                      ← ocupa el viewport, nada hace scroll fuera de <main>
├─ Navbar
└─ div.relative.flex.flex-1.overflow-hidden
   ├─ div.hidden.md:flex.h-full.shrink-0 → Sidebar (escritorio)
   ├─ div.absolute.inset-0.z-40.flex.md:hidden (drawer móvil, ver §3.4)
   └─ div.flex.min-w-0.flex-1.flex-col.overflow-hidden
      ├─ SubNav (opcional)
      └─ main.flex-1.overflow-auto.bg-(--bg-primary) → página (cada página: div.p-4)
```

- **Solo `<main>` hace scroll.** Navbar, Sidebar y SubNav quedan fijos sin `position: fixed`.
- `min-w-0` en la columna de contenido es obligatorio para que tablas anchas hagan scroll horizontal
  en su propio contenedor y no empujen el layout.
- Pantallas fuera del shell (login, registro, onboarding, registro público): centradas,
  `flex min-h-screen items-center justify-center bg-(--bg-primary) px-4`.
- Un **ConnectionBanner** (aviso de servidor caído) se monta una vez arriba de todo, fuera de las
  rutas: `flex items-center justify-center gap-3 bg-(--color-danger-bg) px-3 py-1.5 text-xs
  text-(--color-danger-text)` + ícono `AlertTriangle h-3.5` + botón "Reintentar" `font-medium
  underline hover:no-underline`.

## 2. Navbar

`header.flex.h-10.items-stretch.bg-(--navbar-bg).text-(--navbar-text)`

Escritorio (≥ 768px), de izquierda a derecha:

1. **Celda de marca** `hidden md:flex w-48 shrink-0 items-center` — mide exactamente lo mismo que el
   sidebar expandido, así el borde derecho de la marca queda alineado con el borde del sidebar.
   - Celda hamburguesa `flex w-10 shrink-0 items-center justify-center self-stretch border-r
     border-white/15` (40px, igual que el sidebar colapsado) con botón
     `rounded p-1.5 opacity-70 transition-colors hover:bg-white/10 hover:opacity-100`, ícono `Menu h-4`.
   - Lockup de marca (link a `/`): `flex items-center gap-2 px-3` → `BrandLogo h-5 w-5` +
     `span.text-base.font-semibold`.
2. **Separador** `hidden md:block h-4 w-px self-center bg-(--navbar-text) opacity-30` (16px de alto).
3. **Zona central-izquierda** `flex flex-1 items-center justify-between px-3`:
   - Contexto activo (empresa): `hidden min-w-0 items-center gap-1.5 text-xs opacity-70 sm:flex` →
     ícono `Server h-3.5` + "Empresa:" + nombre `truncate font-mono`.
4. **Acciones derecha** `flex items-center gap-1`:
   - Botones-ícono del navbar: `rounded p-1.5 opacity-80 transition-colors hover:bg-white/10
     hover:opacity-100`, ícono `h-4 w-4` (`IconButton tone="onDark" size="lg"`). En la fase actual
     solo la campana `Bell`; "Empresas" vive en el Sidebar, no se duplica aquí.
   - Menú de cuenta: botón `flex items-center gap-1 rounded px-1.5 py-1 hover:bg-white/10` con
     **avatar de iniciales** `flex h-5 w-5 items-center justify-center rounded-full
     bg-(--accent-primary) text-[10px] font-semibold text-white` (máx. 2 letras: primera letra del
     primer y segundo nombre) + `ChevronDown h-3 w-3`.

Móvil (< 768px): celda hamburguesa sola (`w-10 border-r border-white/15`), luego el lockup de marca
dentro de la zona central; el nombre de empresa aparece desde 640px.

### 2.1 Menú de cuenta (dropdown)

- Panel: `absolute right-0 top-full z-30 mt-1 w-48 rounded border border-(--border-light)
  bg-(--bg-secondary) text-(--text-primary) shadow-lg origin-top-right` + animación de dropdown
  (02 §2.2).
- Cabecera: `border-b border-(--border-light) px-3 py-2` → nombre `text-xs font-medium`, correo
  `text-xs text-(--text-muted)`.
- Ítem: `flex items-center gap-1.5 px-3 py-2 text-xs text-(--text-primary) hover:bg-(--bg-hover)`
  con ícono `h-3.5`.
- Ítem destructivo (Cerrar sesión): igual + `w-full text-left border-t border-(--border-light)
  text-(--color-danger)`, ícono `LogOut`.

### 2.2 Campana de notificaciones

- Contador: `absolute right-0.5 top-0.5 flex h-3.5 min-w-3.5 items-center justify-center rounded-full
  bg-(--color-danger) px-0.5 text-[9px] font-bold leading-none text-white`, muestra `9+` si > 9.
- Panel: `w-80` (320px), mismo estilo/animación que el menú de cuenta.
  - Cabecera `flex items-center justify-between border-b border-(--border-light) px-3 py-2`:
    título `text-xs font-semibold`, acción "Marcar todas leídas" `flex items-center gap-1 text-xs
    text-(--accent-primary) hover:underline` con `CheckCheck h-3`.
  - Lista `max-h-80 overflow-y-auto divide-y divide-(--border-light)`.
  - Ítem `flex items-start gap-1 transition-colors hover:bg-(--bg-hover)`, leído `opacity-60`;
    link `flex min-w-0 flex-1 gap-2.5 px-3 py-2.5` → ícono `AlertTriangle h-3.5 mt-0.5`
    (`--color-danger-text` o `--color-warning-text`) + título `text-xs` (`font-semibold` si no leído)
    + mensaje `mt-0.5 text-xs text-(--text-secondary) leading-relaxed`; botón descartar
    `mr-1 mt-2 rounded p-1 text-(--text-muted) hover:bg-(--bg-tertiary) hover:text-(--text-primary)`
    con `X h-3`.
  - Vacío: `flex flex-col items-center gap-2 px-4 py-8 text-center` → `BellOff h-6 w-6 text-muted` +
    `text-xs text-muted`.

## 3. Sidebar

`aside.flex.h-full.flex-col.overflow-hidden.border-r.border-(--border-color).bg-(--bg-secondary)
.transition-[width].duration-200` + `w-48` / `w-10`.

### 3.1 Estructura

- Navegación principal `nav.flex.flex-1.flex-col.gap-px.overflow-y-auto.p-1.5.pt-2` (crece y empuja
  la navegación inferior al fondo).
- Navegación inferior `nav.flex.flex-col.gap-px.border-t.border-(--border-color).p-1.5`
  (Configuración).
- **Grupos**: `div.flex.flex-col.gap-px`. Título del grupo (solo expandido):
  `mt-0.5 px-1.75 pb-0 text-[8.5px] font-bold uppercase tracking-wide text-(--text-muted)`.
  Un grupo inicial de ítems sueltos puede ir sin título.
- Grupos de la fase actual (**ejemplo**, vive en `codigo/config/navigation.example.tsx`):
  **Operación** Documentos · Ventas *(próximamente)* — **Catálogos** Empresas · Clientes · Productos —
  *(abajo)* Configuración. Un grupo puede no tener título si va primero y tiene ítems sueltos.
- Un grupo cuyos ítems quedan todos ocultos (por permiso o plan) **no se renderiza**, título incluido.

### 3.2 Ítem

`flex items-center rounded py-1.5 pl-1.75 pr-2 text-xs font-medium transition-colors`
- `pl-1.75` (7px) centra el ícono de 14px dentro del sidebar colapsado de 40px
  (40 − 2×6 de padding del nav = 28; (28 − 14)/2 = 7).
- Activo: `bg-(--bg-selected) text-(--accent-primary)`.
- Inactivo: `text-(--text-secondary) hover:bg-(--bg-hover)`.
- Deshabilitado ("próximamente"): `cursor-default text-(--text-muted) opacity-60`, sin hover;
  `title="Próximamente"` (expandido) o `"{label} (próximamente)"` (colapsado).
- Ícono `h-3.5 w-3.5` dentro de `span.shrink-0`; etiqueta con la transición de 02 §2.
- Colapsado: `title={label}` para que el nombre aparezca como tooltip nativo.
- Activo por prefijo: un ítem de módulo (`/documents`) queda activo en cualquier subruta
  (`/documents/invoices/123`). `end: true` solo para un ítem cuya ruta sea prefijo de todo (p. ej. `/`).

### 3.3 Estado colapsado

- Persistido en `localStorage` (clave con prefijo propio del proyecto, p. ej. `miapp.sidebarCollapsed`).
- Sin preferencia guardada: arranca colapsado si `window.innerWidth < 1024`.

### 3.4 Drawer móvil (< 768px)

- Contenedor `absolute inset-0 z-40 flex md:hidden transition-opacity duration-200` —
  `absolute` dentro del área bajo el navbar, así **no tapa el Navbar**.
- Panel `shrink-0 shadow-xl transition-transform duration-200` → Sidebar siempre expandido.
- Backdrop `flex-1 bg-black/50`, cierra al tocar.
- Se cierra solo al cambiar de ruta.

## 4. SubNav (pestañas de sección)

Aparece bajo el Navbar cuando la ruta empieza por el prefijo de una sección con subpáginas.

- Barra `nav.flex.h-10.shrink-0.overflow-x-auto.border-b.border-(--border-color).bg-(--bg-secondary).px-1`
  (scroll horizontal en móvil, sin salto de línea).
- Pestaña `inline-flex h-full shrink-0 items-center gap-1.5 border-b-2 px-3 text-xs font-medium
  transition-colors`:
  - Activa: `-mb-px border-(--accent-primary) text-(--accent-primary)`. El `-mb-px` monta el
    subrayado de 2px sobre el borde inferior de la barra.
  - Activa con color propio (documentos): `-mb-px border-current` + `style={{ color: "var(--doc-nc)" }}`.
  - Inactiva: `border-transparent text-(--text-secondary) hover:text-(--text-primary)`.
- La primera pestaña de cada sección es **"Panel"** (el dashboard de la sección) con `end` para que no
  quede activa en las subrutas.
- Secciones de la fase actual (**ejemplo**): Documentos (Panel + 5 tipos con su color) y
  Configuración (General, Mi cuenta, Empresa). Ventas queda preparada y comentada en
  `navigation.example.tsx` (Panel, Cotizaciones, Ventas, Cartera). Ver §7.

Diferencia con `Tabs` (04 §9): SubNav **navega entre rutas** y mide 40px (alineado con el Navbar);
`Tabs` cambia estado dentro de una misma página y mide 36px.

## 5. Migas de pan (Breadcrumbs)

Único componente; nunca se arman a mano.

- `nav.mb-1.flex.items-center.gap-1.text-xs` — va **encima del h1**, dentro del `p-4` de la página.
- Separador: `ChevronRight h-3 w-3 shrink-0 text-(--text-muted) opacity-60`.
- Paso anterior navegable (`to` = ruta, o `onClick` cuando se vuelve dentro de la misma ruta, p. ej.
  cerrar un formulario inline): link **siempre subrayado**
  `text-(--accent-primary) underline decoration-(--accent-primary)/40 underline-offset-2
  hover:text-(--accent-hover) hover:decoration-(--accent-hover)`.
- Paso intermedio sin destino (p. ej. "Documentos"): texto plano `text-(--text-muted)`.
- Ítem actual: `font-medium text-(--text-primary)`, no clicable.
- Ítem actual que es un número de documento (`muted: true`): `text-(--text-muted)` (el h1 ya lo repite).
- **Con un solo ítem no se renderiza nada** (el sidebar ya indica la ubicación).

Ejemplos:
- `Documentos › Factura Electrónica › SETP990000012` (último en muted)
- `Clientes › Nuevo cliente` ("Clientes" con `onClick` que cierra el formulario)
- `Configuración › Empresa`

## 6. Encabezado de página

Componente `PageHeader` (`codigo/components/ui/PageHeader.tsx`):

```
<Breadcrumbs …/>                                                   mb-1
div.mb-3.flex.flex-col.gap-2.lg:flex-row.lg:items-center.lg:justify-between
├─ div
│  ├─ h1.flex.items-center.gap-2.text-sm.font-semibold.text-(--text-primary)
│  │    ícono h-4 w-4 shrink-0 text-(--accent-primary) + título
│  └─ p.mt-0.5.text-xs.text-(--text-secondary)   (subtítulo opcional: empresa activa, periodo…)
└─ div.flex.flex-wrap.items-center.gap-1.5      (acciones: StatusPill primero, luego botones)
```

- Listados: una sola acción primaria "Nuevo X" con ícono `Plus`.
- Editores: el StatusPill del documento va **primero** en la zona de acciones, luego botones
  secundarios, y al final las acciones de estado (`danger` "Eliminar borrador", `success`
  "Confirmar y enviar").
- Un InfoTip puede ir junto al título (como hermano del texto, no dentro de otro elemento con peso).

## 7. Mapa de navegación de la fase actual (EJEMPLO acordado)

> Esto es **contenido**, no diseño: cambia con cada fase. El código está en
> `codigo/config/navigation.example.tsx`. La **norma** es la mecánica (qué pasa al hacer clic, qué
> pantalla aparece primero, cuándo hay SubNav).

### 7.1 Menú

| Sidebar | Ruta | Al hacer clic se ve | SubNav |
|---|---|---|---|
| **Documentos** (`Files`) | `/documents` | **Panel de Documentos** (estadísticas) | Panel · Factura Electrónica · Nota Crédito · Nota Débito · Documento Soporte · Nota de Ajuste |
| Ventas (`ShoppingCart`) | — | No navega: ítem "Próximamente" (atenuado, `cursor-default`) | *(preparado, comentado)* Panel · Cotizaciones · Ventas · Cartera |
| **Empresas** (`Building2`) | `/companies` | Listado de empresas con franja de KPIs arriba (05 §5.1) | — |
| **Clientes** (`Users`) | `/customers` | Listado de clientes con franja de KPIs arriba | — |
| **Productos** (`Package`) | `/products` | Listado de productos con franja de KPIs arriba | — |
| Configuración (`Settings`, abajo) | `/settings` → `/settings/general` | Ajustes generales | General · Mi cuenta · Empresa |

- **No hay página de Inicio.** `/` redirige al primer módulo (`HOME_ROUTE = "/documents"`) y la
  marca del Navbar lleva ahí. Se eliminó el dashboard de tarjetas arrastrables.
- Para activar Ventas en la siguiente fase: quitar `disabled: true` del ítem y descomentar su
  sección del SubNav. No hay que tocar ningún componente.

### 7.2 Mecánica de un módulo con subpáginas (Documentos)

```
clic en "Documentos" (Sidebar)
  → URL /documents
  → Sidebar: "Documentos" activo (bg-selected, texto acento)
  → SubNav aparece: [Panel] activo (subrayado acento) · Factura Electrónica · Nota Crédito · …
  → <main>: Panel de Documentos = estadísticas (05 §5)
        h1 "Documentos" + subtítulo empresa activa (sin migas: es la raíz del módulo)
        4 KPIs → 3 atajos → actividad reciente

clic en "Nota Crédito" (SubNav)
  → URL /documents/credit-notes
  → Sidebar sigue en "Documentos"; SubNav: "Nota Crédito" activa, texto y subrayado en --doc-nc (rojo)
  → <main>: listado de notas crédito (05 §1), migas "Documentos › Nota Crédito"

clic en una fila
  → URL /documents/credit-notes/:id, SubNav sigue en "Nota Crédito"
  → <main>: editor (05 §3), migas "Documentos › Nota Crédito › NC-0001" (último en muted)
```

Reglas de un módulo con subpáginas (norma):
- La primera pestaña del SubNav es **siempre "Panel"**, con `end: true`, y es la ruta del ítem del Sidebar.
- El Panel no lleva migas (es la raíz); las subpáginas sí (`Módulo › Subpágina › Registro`).
- Cada subpágina de tipo de documento usa su color en la pestaña activa del SubNav (01 §3.3); las
  demás pestañas usan el acento.

### 7.3 Mecánica de un módulo simple (Empresas, Clientes, Productos)

Sin SubNav. El clic en el Sidebar abre directamente el **listado**, y las estadísticas del módulo van
como una **franja de 3–4 KpiCard encima del listado** (05 §5.1). Crear/editar es inline en la misma
página (05 §1). Si un módulo simple crece a 2+ subpáginas, pasa a ser "módulo con subpáginas" y su
franja de KPIs se convierte en su Panel.

## 8. Qué navegación usar (Sidebar, SubNav, Tabs, SegmentedControl)

| Nivel | Componente | Cambia la URL | Alto | Para qué | Ejemplo |
|---|---|---|---|---|---|
| 1 | **Sidebar** | Sí | ítems de 28px | Elegir **módulo** | Documentos, Clientes |
| 2 | **SubNav** | Sí | 40px | Subpáginas de un módulo (Panel + listados) | Factura Electrónica, Nota Crédito |
| 3 | **Tabs** | No | 36px | Partes de **un mismo formulario o registro** | Pasos de "Crear empresa" |
| 4 | **SegmentedControl** | No | 36px | Alternar **la vista de los mismos datos** | Estado de resultados ↔ Balance general |

Reglas:
- Nunca más de un SubNav visible; nunca Tabs dentro de Tabs.
- Si el contenido merece un link compartible o el botón "atrás" del navegador, es SubNav (ruta), no Tabs.
- Tabs y SegmentedControl van **dentro** del `p-4` de la página (debajo del h1); el SubNav va pegado
  bajo el Navbar, fuera del `p-4`.
- Formularios con pestañas: 04 §9.1.
