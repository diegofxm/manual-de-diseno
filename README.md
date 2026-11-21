# Manual de diseño — cofacture (frontend React + Tailwind v4)

Este manual describe **todo el lenguaje visual y de interacción** del frontend de `project-ubl/frontend`
(cofacture): colores, tipografía, medidas, radios, sombras, capas, transiciones, tiempos, layout,
navegación, cada componente y cada patrón de página. Está escrito para que **otro agente** lo lea y
replique el diseño en otro proyecto que hoy tiene CSS básico, sin copiar la lógica de negocio ni las APIs.

Se construyó leyendo las 173 fuentes de `frontend/src` (cada `className`, cada `style={{}}`, cada
`setTimeout`), `src/index.css`, los SVG de `frontend/public` y los valores reales del tema de Tailwind
4.3.1 instalado en `node_modules`. Donde el proyecto resolvía la misma cosa de dos o más formas, el
manual **elige una sola versión canónica** y la documenta (el porqué de cada caso queda en el anexo
[anexos/historial-de-unificacion.md](anexos/historial-de-unificacion.md), que es solo de consulta).

## ⚠️ Cómo leer este manual: NORMA vs EJEMPLO

| Es **NORMA** (se replica tal cual) | Es **EJEMPLO** (se adapta al proyecto destino) |
|---|---|
| Tokens de color, tipografía, medidas, radios, sombras, capas, breakpoints (01) | Nombres de módulos, rutas, ítems del menú y del SubNav |
| Transiciones, duraciones y tiempos (02) | Textos de botones, títulos, mensajes y placeholders ("Nueva factura", "ACME S.A.S.") |
| Estructura del shell: Navbar, Sidebar, SubNav, migas, encabezado (03 §1–§6) | Qué KPIs muestra cada Panel y qué columnas tiene cada tabla |
| Clases y comportamiento de cada componente (04) | Estados de negocio concretos (borrador, aceptado…) — sí es norma el **tono** que les toca |
| Anatomía de cada tipo de página (05) | Formatos de moneda/fecha/zona (COP, `es-CO`, Bogotá) |
| Todo lo que está en `codigo/components`, `context`, `hooks`, `styles`, `lib/tableStyles.ts` | `codigo/config/navigation.example.tsx`, `codigo/examples/*`, `lib/statusExample.ts`, `lib/formatters.ts` (constantes) |

Cuando un apartado de 01–05 menciona un módulo concreto (Facturas, Cartera, Contabilidad…) es
**para ilustrar** el patrón; lo que se copia es el patrón, no el módulo. El menú real de la fase
actual está en [03 §7](03-layout-y-navegacion.md#7-mapa-de-navegación-de-la-fase-actual-ejemplo-acordado)
y en `codigo/config/navigation.example.tsx`.

> El código fuente de `frontend/` **no se modificó**. La versión unificada vive en este manual y en
> `codigo/`. Si se quiere, se puede aplicar la misma unificación al propio cofacture después.

---

## ¿Es viable replicarlo en otro proyecto?

Sí, y es bastante directo, porque la capa visual está casi totalmente desacoplada de los datos:

- Todo color sale de **variables CSS** (`--bg-primary`, `--accent-primary`…), consumidas con clases
  Tailwind v4 de valor arbitrario (`bg-(--bg-primary)`). Cambiar de proyecto = copiar `index.css`.
- Los componentes de `components/ui/` son **presentacionales puros**: no llaman APIs.
- Lo único acoplado a datos es el *shell* (Navbar lee el usuario y la empresa activa, Sidebar filtra
  ítems por plan). En `codigo/layout/` esos componentes se reescribieron para recibir todo por
  **props**, así que el proyecto destino conecta sus propias APIs sin tocar el diseño.

Condiciones para que la réplica sea casi copiar y pegar:

| Requisito del destino | Si lo cumple | Si no lo cumple |
|---|---|---|
| React 18/19 | Copiar `codigo/` tal cual | La especificación de los docs 01–05 sigue valiendo; los `.tsx` hay que portarlos |
| Tailwind **v4** | La sintaxis `bg-(--x)` funciona | En v3 cada `bg-(--x)` se escribe `bg-[var(--x)]`. Ver [07-guia-de-implementacion.md](07-guia-de-implementacion.md) §2 |
| `lucide-react` | Íconos idénticos | Instalarlo (`npm i lucide-react`) — es la única librería de íconos |
| `react-router` | NavLink/Link del layout funcionan | Reemplazar por el router que tenga (cambio mecánico) |

Lo que **no** se replica: lógica DIAN, cálculo de impuestos, contextos de auth/notificaciones y
cualquier llamada a API. Eso es del dominio de cada proyecto.

---

## Índice

| Archivo | Contenido |
|---|---|
| [01-fundamentos.md](01-fundamentos.md) | Filosofía, tokens de color (claro/oscuro), tipografía, escala de medidas en px, radios, bordes, sombras, z-index, breakpoints, íconos, marca y logo |
| [02-movimiento-y-tiempos.md](02-movimiento-y-tiempos.md) | Cada transición, duración, easing, animación de entrada, delays y tiempos JS (toasts, debounce, etc.) |
| [03-layout-y-navegacion.md](03-layout-y-navegacion.md) | Shell de la app, Navbar, Sidebar, SubNav, drawer móvil, migas de pan, encabezado de página |
| [04-componentes.md](04-componentes.md) | Especificación de cada componente: botones, inputs, selects, combobox, tabs, badges, banners, toasts, modales, infotip, dropdowns, tablas, paginación… |
| [05-patrones-de-pagina.md](05-patrones-de-pagina.md) | Recetas completas: página de listado, editor, vista de solo lectura, dashboards/KPI, configuración, login, estados vacío/carga/error |
| [07-guia-de-implementacion.md](07-guia-de-implementacion.md) | Pasos ordenados para el agente que replica, adaptación sin Tailwind v4, checklist de verificación |
| [codigo/](codigo/) | Implementación de referencia **ya unificada**: `index.css`, componentes UI, layout, contextos, hooks, assets, menú de ejemplo |
| [anexos/historial-de-unificacion.md](anexos/historial-de-unificacion.md) | ⛔ Solo consulta, no implementar: las 39 inconsistencias del original y por qué se eligió cada norma |

## Contenido de `codigo/`

Compila en TypeScript estricto (mismas reglas que `frontend/tsconfig.app.json`) contra React 19,
react-router 7 y lucide-react.

```
codigo/
├─ styles/index.css            tokens claro/oscuro, foco global, checkbox, scrollbars, reduced-motion
├─ components/
│  ├─ brand/BrandLogo.tsx      logo currentColor + lockup único
│  ├─ layout/                  AppShell, Navbar, Sidebar, SubNav, NotificationBell, ConnectionBanner (todo por props)
│  └─ ui/                      Button, IconButton, Card(+CardHeader, CardSection), Input, Select, Textarea,
│                              Field, SearchInput, Combobox, TagInput, Tabs, SegmentedControl, StatusPill, Tag,
│                              Banner, Toast, Modal, ConfirmDialog, InfoTip, Dropdown, Spinner(+PageLoader,
│                              InlineLoader, ScreenLoader), EmptyState, Pagination, Breadcrumbs, PageHeader,
│                              KpiCard(+ShortcutCard, WidgetHeader, SeeAllLink), DetailField(+KeyValueList),
│                              TotalsBox(+InlineTotals), SelectableChip, AsyncImage, ThemeToggle
├─ context/                    ThemeContext, ToastContext, ConfirmContext
├─ hooks/                      useMounted (animación de entrada), useClickOutside (clic fuera + Escape)
├─ config/                     navigation.example.tsx — menú, SubNav y ruta inicial de la fase actual (EJEMPLO editable)
├─ lib/                        tableStyles, formatters, storageKeys, statusExample
├─ examples/                   ListPageExample (listado), ModulePanelExample (Panel de estadísticas de
│                              un módulo), StyleGuidePage (verificación visual) — EJEMPLOS
└─ assets/                     logo.svg, favicon.svg (copias de frontend/public)
```

## Instrucción corta para el agente que va a replicar

1. Lee `01` a `05` completos antes de escribir código. **No implementes nada del anexo** (`anexos/`): es historial.
2. Copia `codigo/styles/index.css` como hoja global y `codigo/components`, `codigo/context`, `codigo/hooks`, `codigo/lib` a `src/`.
3. Sigue `07-guia-de-implementacion.md` paso a paso; al final corre la checklist de §5.
4. No inventes tamaños, colores ni duraciones: si algo no está en este manual, usa el valor más cercano de la escala de `01`.
5. Los nombres de módulos y textos son ejemplos (tabla de arriba): el menú se arma desde `codigo/config/navigation.example.tsx`.
