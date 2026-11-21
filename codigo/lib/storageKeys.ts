// Prefijo de las claves de localStorage. Cambiarlo por el nombre del proyecto destino
// (el original usaba "apidian.", nombre viejo — ver anexos/historial-de-unificacion.md, punto 39).
const PREFIX = "miapp.";

export const STORAGE_KEYS = {
  theme: `${PREFIX}theme`,
  sidebarCollapsed: `${PREFIX}sidebarCollapsed`,
} as const;
