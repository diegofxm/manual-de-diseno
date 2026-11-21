# Anexo — Historial de unificación (solo lectura, NO implementar)

> ⛔ **Para el agente que replica: no copies nada de este archivo.**
> Aquí está el *porqué* de las decisiones, no el *qué*. Cada punto describe primero cómo estaba
> **mal** o **duplicado** en el cofacture original (con clases que NO deben usarse) y después la
> decisión. La norma ya está aplicada en `01`–`05` y en `codigo/`; si algo de aquí parece
> contradecirlos, **mandan `01`–`05` y `codigo/`**.
>
> Para qué sirve: (1) justificar ante una persona por qué el manual dice lo que dice; (2) si el
> proyecto destino ya tiene alguno de estos patrones viejos, reconocerlo y reemplazarlo; (3) poder
> aplicar después la misma limpieza al propio cofacture (`frontend/`), que **no se modificó**.

Formato de cada punto: ❌ *antes* (archivo:línea de `frontend/src`) → ✅ *norma*.

Severidad: 🔴 bug visible o rompe el tema oscuro · 🟠 misma cosa armada distinto · 🟢 detalle.

## Color y tokens

1. 🔴 **Tres mapas de color por tipo de documento que se contradicen.**
   `lib/docColors.ts:1-6` (NC verde `#059669`, ND naranja `#d97706`, DS violeta `#7c3aed`, NA rosa
   `#db2777`) vs `pages/DashboardPage.tsx:54-56` (FE `#3498db`, NC **naranja** `#f39c12`, ND **verde**
   `#27ae60`, DS `#9b59b6`) vs chips de `pages/InvoicesPage.tsx:174,177` (NC tono warning, ND tono info) y
   `pages/SupportDocumentsPage.tsx:185` (NA tono warning). NC y ND quedan con colores intercambiados
   entre el SubNav y el dashboard.
   ✅ Tokens `--doc-fe|nc|nd|ds|na` (01 §3.3) con una lógica nueva acordada: FE = acento, NC = rojo
   (resta), ND = verde (suma), NA = naranja (ajuste), DS = violeta. Tags, SubNav y gráficas los leen.

2. 🔴 **Hex fijos en las gráficas**, que además usan el acento viejo `#3498db` (el acento actual es
   `#2f6fb0`) y no cambian en tema oscuro: `DashboardPage.tsx:275-313, 384` (`#d0d0d0`, `#5a6c7d`,
   `#fff`, `rgba(0,0,0,0.04)`).
   ✅ `var(--accent-primary)`, `var(--border-color)`, `var(--text-secondary)`, `var(--bg-secondary)`,
   `var(--bg-hover)` (05 §5.2).

3. 🔴 **Tokens usados que no existen** (el navegador los ignora y el elemento queda sin color):
   `--bg-subtle` en `components/invoice-form/AdjustmentNoteForm.tsx:261`, `CreditNoteForm.tsx:230`,
   `DebitNoteForm.tsx:226`; `--danger` en `components/invoice-form/TotalsSummary.tsx` (retenciones),
   `pages/SupportDocumentEditorPage.tsx:381,422`, `pages/AdjustmentNoteEditorPage.tsx:405,446`.
   ✅ `--bg-subtle` ⇒ `--bg-primary`; `--danger` ⇒ `--color-danger-text`.

4. 🔴 **Colores crudos de Tailwind + variantes `dark:`** en `pages/AdminPage.tsx:179-184, 371, 666,
   670, 831, 836, 838, 871-875, 989, 993` (`bg-green-100`, `text-red-700`, `dark:bg-red-900/30`…) y
   `hover:text-red-500` en `DashboardPage.tsx:491,513`. `dark:` responde a `prefers-color-scheme`
   del sistema operativo, **no** al `data-theme` de la app: con la app en oscuro y el SO en claro
   esos badges quedan claros, y al revés.
   ✅ StatusPill/Tag con tokens; `hover:text-(--color-danger)`.

5. 🟠 **Falta `--color-warning-border` y `--color-warning-hover`** (warning es la única familia
   incompleta) y no hay Banner ni Toast warning.
   ✅ Tokens agregados (`#f39c12`, `#d68910`) y tono `warning` en Banner.

6. 🟠 **`color-scheme: light dark` fijo en `:root`** (`index.css`): los controles nativos (calendario
   de `<input type=date>`, flecha y lista del `<select>`, scrollbars) siguen el tema del **sistema
   operativo**, no el de la app.
   ✅ `:root { color-scheme: light }` y `[data-theme="dark"] { color-scheme: dark }`.

7. 🟢 **`@keyframes fade-in` declarado y nunca usado** (`index.css:117`).
   ✅ Eliminado.

8. 🟢 **Checkbox nativo sin color de marca**; solo `components/product-form/ProductForm.tsx:156`
   fija `h-3.5 w-3.5`.
   ✅ Regla global `accent-color: var(--accent-primary)` + 14×14px para checkbox y radio.

## Modales y capas

9. 🟠 **Nueve implementaciones de modal**:
   - `components/ui/ConfirmDialog.tsx` — `Card` (`bg-secondary`), animado 200ms, `p-4` en overlay.
   - `components/ui/SendEmailModal.tsx:64`, `components/sales/RecordPaymentModal.tsx:49`,
     `components/purchase/RecordPurchasePaymentModal.tsx:49`, `components/inventory/AdjustStockModal.tsx:48`,
     `components/inventory/TransferStockModal.tsx:43`, `pages/AccountingExchangeRatesPage.tsx:51` —
     `bg-(--bg-primary)` (inputs del mismo color que la tarjeta: se pierde el efecto "hundido"),
     `p-5`, sin animación, sin `p-4` en el overlay (en móvil la tarjeta toca los bordes).
   - `components/issuer-settings/NumberingRangesPanel.tsx:165` — `items-start pt-16`, `max-w-2xl`,
     `p-6`, **sin borde**.
   - `pages/AccountingPeriodsPage.tsx:235`, `AccountingBankPage.tsx:308,325`,
     `AccountingFixedAssetsPage.tsx:231` — overlay `bg-black/40`, `Card p-4`, título `text-xs` sin ícono
     ni botón cerrar.
   - `pages/AdminPage.tsx:544` — único con `max-h-[90vh] overflow-y-auto`.
   Ninguno cierra con Escape.
   ✅ Un `Modal` (04 §15): overlay `/50` + `p-4`, tarjeta `bg-secondary` `rounded-lg border p-5
   shadow-xl`, `max-h-[90vh]` con scroll, entrada 200ms, título `text-sm` con ícono, X, Escape.

10. 🟠 **Botón de cerrar modal en dos estilos**: `text-muted hover:text-primary` sin fondo (modales de
    captura) vs `rounded p-1 hover:bg-hover` (`NumberingRangesPanel.tsx:174`,
    `PublicCustomerRegisterPage.tsx:117`).
    ✅ `IconButton` (con fondo en hover).

11. 🟠 **Overlay a dos opacidades**: `bg-black/50` (9 sitios) vs `bg-black/40` (4 sitios de contabilidad).
    ✅ `/50`.

12. 🟠 **Escala de z-index sin criterio**: menú de usuario `z-10` (`Navbar.tsx:116`), combobox `z-20` (`Combobox.tsx:120`),
    notificaciones `z-50` (`NotificationBell.tsx:41`), dropdown de widgets `z-50`.
    ✅ Dropdowns `z-30`, drawer `z-40`, modales/toasts/infotip `z-50` (01 §9).

## Dropdowns y transiciones

13. 🟠 **Dropdown "Agregar widget" distinto a los demás** (`DashboardPage.tsx:69-133`): `rounded-lg`,
    `bg-(--bg-primary)`, ítems con hover `bg-(--bg-secondary)` (casi invisible), sin animación, se
    monta/desmonta en vez de transicionar.
    ✅ `Dropdown` común (04 §18): `rounded`, `bg-secondary`, hover `bg-hover`, animación 150ms ease-out.

14. 🟢 **Lista de notificaciones con doble divisor**: `divide-y` en el `<ul>` y además `border-b` en
    cada `<li>` (`NotificationBell.tsx:64,66`).
    ✅ Solo `divide-y divide-(--border-light)`.

15. 🟢 **Filas clicables sin transición** (cambian de color de golpe) mientras todos los demás hovers
    transicionan.
    ✅ `transition-colors` en `tr` clicables (incluido en `tableStyles.ts`).

## Botones, inputs y foco

16. 🔴 **Botón 2px más bajo que el input** (el input tiene borde, el botón no: 32/28px vs 34/30px). Para
    alinearlos, `pages/AccountingReportsPage.tsx:155` arma un botón primario a mano con
    `h-[34px] sm:h-[30px]`.
    ✅ `border border-transparent` en la base del Button; se elimina el botón a mano.

17. 🔴 **El anillo de foco se anula en algunos controles**: `focus:outline-none` en el InfoTip
    (`components/ui/InfoTip.tsx:72`) gana en especificidad a la regla global `:focus-visible` y deja
    el botón **sin indicador de foco de teclado**; `SendEmailModal.tsx:96,115` y
    `BrandColorForm.tsx:68` reemplazan el outline global por `focus:ring-1` (otro aspecto).
    ✅ Ningún control define foco propio; solo la regla global (outline 2px acento, offset 2px).

18. 🟠 **Inputs y selects escritos a mano** en vez de `Input`/`Select`, con 3 paddings distintos:
    barras de filtro `px-2 py-1` (todas las páginas de listado), `CompanyProfileForm.tsx:298,326,340,359,371`
    `px-2 py-1.5` sin `transition-colors`, `SettingsGeneralPage.tsx` `px-2 py-1`, `AdminPage.tsx:387`,
    `NumberingRangesPanel.tsx:248` (re-implementa Input completo), `LogoForm.tsx:117`,
    `SoftwareCertificateForm.tsx:233` (inputs de archivo `py-1.5` fijo).
    ✅ `Input`/`Select` con `size="md"` (formularios) o `size="sm"` (filtros y celdas).

19. 🟠 **Tres variantes de buscador**: barra de filtros documentos `w-44` (`InvoicesPage.tsx` y notas),
    ventas/compras/cotizaciones `w-48`, cuentas contables `w-56`; catálogos (`CustomersPage.tsx`,
    `ProductsPage.tsx`, `SuppliersPage.tsx`) ancho completo con lupa `h-3.5 left-2.5`, `pl-8 py-1.5`
    y **sin** `pointer-events-none` (clic en la lupa no enfoca el input). Mezcla `type="search"` y `type="text"`.
    ✅ `SearchInput` con `size="sm"` (`w-48`) y `size="md" fullWidth`, siempre `type="search"` y lupa
    con `pointer-events-none`.

20. 🟠 **SegmentedControl duplicado a mano** en `AccountingReportsPage.tsx:119-133` y
    `AccountingTaxDeclarationsPage.tsx:145-148`.
    ✅ Componente `SegmentedControl`.

21. 🟠 **Botones-ícono con 4 combinaciones**: `text-secondary` + `transition-colors` (listados),
    `text-muted hover:text-accent` sin transición (editores de líneas, `LineItemsEditor.tsx`,
    `PaymentMeansEditor.tsx:121`, `SalesLineItemsEditor.tsx:164`), `p-1.5` (`AccountingBudgetsPage.tsx:224,229`),
    `p-0.5` en chips.
    ✅ `IconButton` con `tone` y `size` (04 §2).

22. 🟠 **Botón primario con color inline** en `SupportDocumentsPage.tsx:87`
    (`style={{ backgroundColor: DOC_COLORS[…] }}`): el hover deja de funcionar y es el único CTA
    morado de la app.
    ✅ CTA siempre `primary` (acento); el color del tipo de documento solo como identidad (SubNav, tags, gráficas).

23. 🟢 **Opacidad de deshabilitado en tres valores**: `60` (Button, Input…), `50`
    (`CompanyProfileForm.tsx:340`, `SendEmailModal.tsx`, cuentas bancarias inactivas
    `AccountingBankPage.tsx:195`), `40` (`SettingsActivityPage.tsx:283,291`).
    ✅ `60` en todo.

24. 🟠 **Label duplicado por fuera del Input** en `pages/SettingsAccountPage.tsx:73-90`: `<label>` suelto
    sin `htmlFor` (no queda asociado al campo) + `Input` sin `label`, con otro estilo (sin `font-medium`).
    ✅ `Input label="Nombre"`.

25. 🟠 **Paginación a mano** en `SettingsActivityPage.tsx:274-296` (botones `px-2 py-0.5`, hover
    `bg-secondary`).
    ✅ Componente `Pagination`.

## Badges, tarjetas y tablas

26. 🟠 **Cinco formas de pintar un estado**: `StatusBadge` (documentos) y `StatusPill` (resto) —
    iguales, duplicados —; `CertStatusBadge` (`SoftwareCertificateForm.tsx:25-48`, punto `bg-current`);
    badges de rangos de numeración rectangulares `rounded px-2` (`NumberingRangesPanel.tsx:88`); badges
    de AdminPage `rounded-full text-[10px]` con colores crudos. Además
    `SoftwareCertificateForm.tsx:17` exporta **otro** componente llamado `StatusBadge` (un "✓ texto")
    que no tiene nada que ver con el de documentos.
    ✅ `StatusPill` para todo estado (04 §11) con el mapeo semántico único; `Tag` para etiquetas
    cortas (04 §12); el indicador "✓ configurado" pasa a `Check`/`Minus` de lucide.

27. 🟠 **KPI del Inicio distinto a los de sección**: `DashboardPage.tsx:215-257` usa `p-5`, `gap-3`,
    valor `text-2xl`, ícono `h-4`; los dashboards de sección usan `p-4`, `mt-2 text-xl`, ícono `h-3.5`.
    Resúmenes de cartera (`ReceivablesPage.tsx:68-74`, `PayablesPage.tsx:68-74`) usan `p-3`, label
    `font-medium text-secondary` sin mayúsculas y valor `font-mono text-lg font-semibold`.
    ✅ `KpiCard` único (04 §24); resúmenes = KpiCard con valor `font-mono`.

28. 🟠 **Tabla "actividad reciente" en dos variantes**: Inicio (`DashboardPage.tsx:363-392`) `py-2`,
    `th` en `text-muted`, `border-b`, cebra en filas pares; secciones `py-1.5`, `th` en `text-secondary`,
    `border-t`, cebra en impares.
    ✅ Tabla compacta de 04 §22.2.

29. 🟠 **Campo de solo lectura en dos estilos**: editores de documentos `span.text-secondary` +
    `p.text-primary` (sin peso); editores de venta/cotización/compra (`SaleEditorPage.tsx:262-272`,
    `QuoteEditorPage.tsx:259-269`, `PurchaseOrderEditorPage.tsx:343-353`) `p.font-medium.text-secondary`.
    ✅ `DetailField` (label sin `font-medium`).

30. 🟢 **Ancho de etiqueta en listas clave-valor**: `w-20` (notas: `CreditNoteForm.tsx:232` etc.) vs
    `w-24` (`SoftwareCertificateForm.tsx:113`).
    ✅ `w-24`.

31. 🟢 **Chips seleccionables**: cuentas bancarias sin hover (`AccountingBankPage.tsx:195`),
    presupuestos con hover (`AccountingBudgetsPage.tsx:208`).
    ✅ `SelectableChip` con hover.

32. 🟢 **Tooltip de gráfica `rounded-md shadow-md`** (`DashboardPage.tsx:142,157`) — único uso de esos
    valores en la app.
    ✅ `rounded shadow-lg` como el resto de flotantes.

## Tipografía, marca y estados

33. 🟠 **Marca armada de 4 formas** (lo que se ve distinto en los "íconos de public"):
    - Navbar (`Navbar.tsx:49-50,79-80`): `<img src="/logo.svg">` con relleno fijo `#ECF0F1` (que
      ni siquiera es el `--navbar-text` `#eef2f8`) + `text-base font-semibold`.
    - Login/Registro/Recuperar/Restablecer/Aceptar invitación: `CofactureLogo` (`currentColor`) en
      acento + `text-base font-normal`.
    - `SetupPasswordPage.tsx:58-59`: ícono genérico `Layers` + texto **"apidian"** `text-sm font-semibold`
      (marca vieja).
    - `favicon.svg`: azules `#00247B`/`#0087D1` que no están en la paleta.
    ✅ `BrandLogo` (`currentColor`) en todos lados + lockup único `h-5 w-5` · `gap-2` ·
    `text-base font-semibold` (01 §12). Favicon conserva sus azules (solo pestaña).

34. 🟠 **Eyebrow en dos colores**: `text-muted` en todos lados vs `text-secondary` en
    `SettingsAccountPage.tsx:101`.
    ✅ `text-(--text-muted)`.

35. 🟢 **`text-sm` en estados vacíos y errores del Inicio** (`DashboardPage.tsx:360,408,458,542`)
    cuando el resto usa `text-xs`; el error se muestra como `Card` roja en vez de Banner.
    ✅ `EmptyState` (`text-xs`) y `Banner danger`.

36. 🟢 **Carga mostrada como texto** "Cargando…" / "Cargando planes…" en `AdminPage.tsx:113,199,658,813,941`;
    spinner de página en 3 tamaños (`h-5` en min-h-32, `h-6` en `ProtectedRoute.tsx`, default `h-4`
    dentro de `h-64` en `DashboardPage.tsx:407`).
    ✅ `PageLoader` (min-h-32, `h-5`) e `InlineLoader` (min-h-16, `h-4`).

37. 🟢 **Glifos de texto como íconos**: "✓ Importado" (`NumberingRangesPanel.tsx:198`), "✓/—"
    (`SoftwareCertificateForm.tsx:19`).
    ✅ Íconos lucide `Check`/`Minus` `h-3.5`.

38. 🟢 **Links con dos hovers**: `hover:underline` (casi todos) vs `hover:text-(--accent-hover)` sin
    subrayado (`RegisterPage.tsx`, `ReviewStep.tsx:110`).
    ✅ `hover:underline` (las migas de pan siguen siendo la excepción: siempre subrayadas).

39. 🟢 **Claves de `localStorage` con el nombre viejo** `apidian.theme`, `apidian.sidebarCollapsed`
    (`ThemeContext.tsx`, `DashboardLayout.tsx`).
    ✅ Prefijo configurable del proyecto (`codigo/lib/storageKeys.ts`).

## Eliminado del diseño (no aplica en el proyecto destino)

- El **dashboard de Inicio** con tarjetas arrastrables (react-grid-layout) se quitó: no hay página de
  Inicio, `/` redirige al primer módulo y cada módulo tiene su propio Panel de estadísticas
  (03 §7, 05 §5). Los puntos 2, 13, 27, 28, 32, 35 y 36 que mencionan `DashboardPage.tsx` quedan
  solo como registro.
- El ítem **Comando** (superadmin) del sidebar y el ícono **Mis empresas** del navbar se quitaron
  (Empresas ahora es un ítem del sidebar).
- El InfoTip original (recuadro sin flecha, solo clic) se rediseñó: ahora tiene puntica hacia el
  ícono y apertura híbrida hover/clic/teclado (04 §17).

## Diferencias que se mantienen a propósito (no son inconsistencias)

- **SubNav `h-10` vs Tabs `h-9`**: el SubNav navega rutas y se alinea con el Navbar (40px); Tabs y
  SegmentedControl viven dentro del contenido (36px).
- **Pie de formulario `flex-1` vs `justify-end`**: formularios de entidad dentro de una Card de
  página usan los dos botones a todo el ancho; modales, tarjetas de configuración y formularios
  inline alinean a la derecha.
- **Cancelar `secondary` vs `ghost`**: `secondary` en el formulario principal; `ghost` en
  sub-formularios anidados (editor de línea) y en el "Cancelar" del asistente, para que no compita
  con "Atrás".
- **InfoTip con fondo `bg-primary`** sobre tarjetas `bg-secondary`: se lee como una nota aparte.
- **Sidebar con título de grupo de 8.5px**: única excepción a la escala tipográfica, deliberada
  para que los grupos no compitan con los ítems.
