# 07 — Guía de implementación (para el agente que replica)

Objetivo: que el proyecto destino (hoy con CSS básico) se vea y se comporte **igual** que cofacture,
conectado a **sus propias APIs**. No copiar lógica de negocio, contextos de auth ni llamadas HTTP.

## 1. Inventario previo (antes de tocar nada)

1. Confirmar stack del destino: versión de React, bundler (Vite/Next/CRA), router, si ya tiene Tailwind
   y qué versión (`npm ls tailwindcss react react-router lucide-react`).
2. Listar sus páginas y mapear cada una a un patrón de 05: listado (§1), formulario (§2), editor con
   estados (§3), solo lectura (§4), dashboard (§5), configuración (§6), auth (§7).
3. Partir del menú acordado en 03 §7 / `codigo/config/navigation.example.tsx` (Documentos, Ventas
   próximamente, Empresas, Clientes, Productos, Configuración) y ajustar rutas a las del destino.
   **No hay página de Inicio**: `/` redirige a `HOME_ROUTE`.
4. Listar sus estados de negocio y asignarles tono (04 §11) en un `lib/<modulo>Status.ts` por módulo
   (modelo: `codigo/lib/statusExample.ts`).

## 2. Instalar la base

### 2.1 Si el destino usa Vite + React (caso ideal)

```bash
npm i tailwindcss @tailwindcss/vite lucide-react
npm i react-router              # si no tiene router; si tiene otro, ver §2.4
npm i recharts                  # solo si los Paneles tendrán gráficas
```
`vite.config.ts`:
```ts
import tailwindcss from "@tailwindcss/vite";
export default defineConfig({ plugins: [react(), tailwindcss()] });
```
- Reemplazar su CSS global por `codigo/styles/index.css` (importado una vez en `main.tsx`). Borrar o
  vaciar el CSS básico viejo para que no pise estilos (sobre todo resets de `button`, `input`, `a`, `table`).
- `index.html`: `<html lang="es">`, `<link rel="icon" type="image/svg+xml" href="/favicon.svg">`.

### 2.2 Si el destino usa Tailwind v3

La sintaxis `bg-(--x)` es exclusiva de v4. Opciones, en orden de preferencia:
1. Migrar a v4 (`npx @tailwindcss/upgrade`).
2. Reemplazo mecánico en todo `codigo/`: `(\w[\w:-]*)-\((--[\w-]+)\)` → `$1-[var($2)]`
   (p. ej. `hover:bg-(--bg-hover)` → `hover:bg-[var(--bg-hover)]`), y
   `decoration-(--accent-primary)/40` → `decoration-[color-mix(in_srgb,var(--accent-primary)_40%,transparent)]`.
   Además: `max-w-30` → `max-w-[120px]`, `max-w-45` → `max-w-[180px]`, `pl-1.75`/`px-1.75` → `pl-[7px]`/`px-[7px]`,
   `min-w-3.5` → `min-w-[14px]`, `outline-1` → `outline outline-1`.
   En v3 `@import "tailwindcss"` se reemplaza por las tres directivas `@tailwind base/components/utilities`.

### 2.3 Si el destino NO usa Tailwind

Se puede, pero es más trabajo: convertir cada combinación de clases de 04 en una clase CSS propia
usando las tablas de px de 01 §5 (todas las medidas están en px reales). Recomendación: instalar
Tailwind v4; convive con CSS existente y es la vía de menor riesgo de desviarse del diseño.

### 2.4 Otro router

Solo `Breadcrumbs`, `Navbar`, `Sidebar`, `SubNav`, `NotificationBell` y `AppShell` importan de
`react-router` (`Link`, `NavLink`, `useLocation`, `Outlet`). Sustituirlos por los equivalentes del
router del destino; las clases no cambian. `NavLink` con `className`/`style` como función se puede
reemplazar calculando `isActive` con el pathname.

## 3. Copiar el código de referencia

```
codigo/styles/index.css        → src/index.css
codigo/components/**           → src/components/**
codigo/context/*               → src/context/*        (Theme, Toast, Confirm)
codigo/hooks/*                 → src/hooks/*
codigo/lib/*                   → src/lib/*            (ajustar storageKeys.ts y formatters.ts)
codigo/config/*                → src/config/*         (menú, SubNav y ruta inicial: EDITAR, es ejemplo)
codigo/assets/*.svg            → public/              (o el logo propio del destino)
codigo/examples/*              → solo como referencia; StyleGuidePage se monta temporalmente
```
Ajustes obligatorios:
- `lib/storageKeys.ts`: cambiar el prefijo `miapp.`.
- `lib/formatters.ts`: locale, moneda y zona horaria del negocio.
- `components/brand/BrandLogo.tsx`: reemplazar el `<path>` por el logo del destino (conservando
  `fill="currentColor"`); `brandName` se pasa al `AppShell`.
- `index.css`: si el destino tiene otro color de marca, cambiar **solo** `--accent-primary` y
  `--accent-hover` (y `--navbar-bg` si se quiere); `--bg-selected` se recalcula solo. Quitar `--doc-*`
  si no aplica.

Providers en la raíz (mismo orden que el original):
```tsx
<ThemeProvider>
  <AuthProvider /* del destino */>
    <ToastProvider>
      <ConfirmProvider>
        <BrowserRouter>
          <ConnectionBanner visible={…} onRetry={…} />
          <Routes>
            <Route path="/login" element={<LoginPage />} />
            <Route element={<ProtectedRoute /* del destino */ />}>
              <Route path="/" element={<Navigate to={HOME_ROUTE} replace />} />
              <Route element={<AppShell brandName="miapp" navGroups={NAV_GROUPS} bottomNavItems={BOTTOM_NAV_ITEMS} subNavSections={SUB_NAV_SECTIONS}
                                        contextLabel={empresaActiva?.nombre} user={usuario} onLogout={logout}
                                        navbarActions={<NotificationBell … />} />}>
                …rutas del dashboard…
```

## 4. Migrar página por página

Orden recomendado (de menor a mayor riesgo): auth → shell (AppShell + menú) → listados →
formularios → editores con estados → Panel de Documentos y franjas de KPIs de catálogos → configuración.

Para cada página:
1. Envolver en `<div className="p-4">` y poner `PageHeader` (ícono de la sección según 01 §11).
2. Sustituir cada elemento suelto por su componente: botones → `Button`/`IconButton`; campos →
   `Input`/`Select`/`Combobox`/`Textarea`/`SearchInput`; estados → `StatusPill`; etiquetas → `Tag`;
   avisos → `Banner`; resultados de acciones → `toast`; `window.confirm` → `useConfirm`;
   modales → `Modal`; tablas → constantes de `lib/tableStyles.ts`.
3. Estados de vista según 05 §8 (PageLoader, EmptyState, Banner).
4. Formatos según 05 §9.
5. Buscar y eliminar en la página: hex sueltos, `style={{ color/background }}` no dinámicos, colores de
   Tailwind (`red-500`, `gray-100`…), `dark:`, `focus:ring`, `focus:outline-none`, `shadow` en tarjetas,
   `rounded-md`, `text-2xl` o mayores.

Reglas que no se negocian (las que más se rompen al replicar):
- Todo el texto de la UI en `text-xs` salvo las excepciones de 01 §4.1.
- Una sola acción primaria (azul) por zona; destructivas en `danger`; confirmaciones irreversibles en `success`.
- Inputs `bg-primary` dentro de tarjetas `bg-secondary`.
- Tarjetas con borde y **sin sombra**.
- Íconos solo de lucide, tamaños de 01 §11.
- Páginas a todo el ancho.
- El color de un estado sale del mapa del módulo, nunca se decide en el JSX.

## 5. Checklist de verificación

Montar `examples/StyleGuidePage.tsx` en una ruta temporal y revisar **en tema claro y oscuro**
(Configuración → General → tema), a 375px, 768px y 1280px de ancho:

- [ ] Navbar de 40px, celda de marca de 192px alineada con el borde del sidebar expandido; hamburguesa de 40px alineada con el sidebar colapsado.
- [ ] Sidebar colapsa/expande en 200ms, las etiquetas se desvanecen, el ícono queda centrado; se recuerda al recargar.
- [ ] < 768px: el sidebar es un drawer que entra desde la izquierda en 200ms, no tapa el navbar, se cierra al tocar el fondo o al navegar.
- [ ] SubNav 40px con subrayado de 2px pegado al borde inferior; Tabs 36px.
- [ ] Migas: pasos anteriores subrayados en azul; el actual sin subrayar; con un solo ítem no aparece nada.
- [ ] Botón y input con label quedan a la misma altura en una fila `items-end` (34px móvil / 30px escritorio).
- [ ] Tab con teclado: todo control muestra outline azul de 2px con separación de 2px (incluido el ⓘ del InfoTip).
- [ ] Dropdowns abren con escala+fade de 150ms desde la esquina superior derecha; cierran con clic fuera y Escape.
- [ ] Modal: fondo se oscurece y la tarjeta crece de 95% a 100% en 200ms; cierra con X, fondo y Escape; en móvil deja 16px de margen.
- [ ] Toasts arriba a la derecha, entran desde la derecha en 300ms, éxito se va a los 4s y error a los 6s.
- [ ] InfoTip: recuadro de 320px con puntica apuntando al centro del ícono y borde continuo; abre con hover (150ms), se fija con clic, abre con Tab; se voltea arriba/izquierda cerca de los bordes (la puntica cambia de lado); texto 11px de peso normal aunque esté junto a un h1.
- [ ] Clic en "Documentos": aparece el Panel con 4 KPIs, 3 atajos y actividad; SubNav con "Panel" activo. Clic en "Nota Crédito": pestaña en rojo, listado. "Ventas" atenuado y sin navegar. `/` lleva a Documentos.
- [ ] Tags de tipo: FE azul, NC rojo, ND verde, NA naranja, DS violeta, legibles en ambos temas.
- [ ] En tema oscuro: ningún elemento queda con fondo claro (badges, tooltips de gráfica, banners), el calendario nativo de `<input type=date>` también es oscuro.
- [ ] StatusPill (píldora con punto, 12px) vs Tag (rectangular, 10px) bien diferenciados.
- [ ] Tablas con cebra, cabecera gris, montos en monoespaciada a la derecha; filas clicables con hover suave.
- [ ] Ningún hex ni color de Tailwind en `src/` fuera de `index.css`, `BrandLogo` y datos dinámicos:
      `grep -rnE "#[0-9a-fA-F]{3,6}\b|(red|green|blue|gray|yellow|amber|orange)-[0-9]{2,3}|dark:" src --include=*.tsx`
- [ ] `tsc -b` (o `npm run build`) sin errores. Ojo: con tsconfig de referencias `tsc --noEmit` no revisa nada.

## 6. Qué entregar al terminar

- Lista de páginas migradas y cuáles no (con motivo).
- Desvíos conscientes del manual (si alguno fue necesario por el dominio del destino) y por qué.
- Capturas de StyleGuidePage en claro y oscuro, y de una página de listado y un editor reales.
