import { Moon, Sun } from "lucide-react";
import { useTheme } from "../../context/ThemeContext";

// Manual 05 §6. Vive en Configuración → General (no en el Navbar).
export function ThemeToggle() {
  const { theme, toggleTheme } = useTheme();
  const label = theme === "light" ? "Cambiar a tema oscuro" : "Cambiar a tema claro";
  return (
    <button
      type="button"
      onClick={toggleTheme}
      title={label}
      aria-label={label}
      className="rounded border border-(--border-color) p-1.5 text-(--text-secondary) transition-colors hover:bg-(--bg-hover)"
    >
      {theme === "light" ? <Moon className="h-4 w-4" /> : <Sun className="h-4 w-4" />}
    </button>
  );
}
