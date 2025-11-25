import { Moon, Sun } from "lucide-react";
import { useTheme } from "./ThemeProvider";

export function ThemeToggle() {
  const { theme, toggleTheme } = useTheme();

  return (
    <button
      onClick={toggleTheme}
      data-testid="button-theme-toggle"
      className="relative w-16 h-8 rounded-full transition-all duration-200"
      style={{
        background: theme === "dark" 
          ? "linear-gradient(135deg, #374151 0%, #1f2937 100%)"
          : "linear-gradient(135deg, #fbbf24 0%, #f59e0b 100%)",
        boxShadow: theme === "dark"
          ? "inset 0 2px 4px rgba(0,0,0,0.3), inset 0 -2px 4px rgba(255,255,255,0.05), 0 4px 8px rgba(0,0,0,0.2)"
          : "inset 0 2px 4px rgba(0,0,0,0.1), inset 0 -2px 4px rgba(255,255,255,0.3), 0 4px 8px rgba(0,0,0,0.1)",
      }}
      aria-label="테마 토글"
    >
      <span
        className="absolute top-1 flex items-center justify-center w-6 h-6 rounded-full transition-all duration-300"
        style={{
          left: theme === "dark" ? "4px" : "36px",
          background: theme === "dark"
            ? "linear-gradient(135deg, #e5e7eb 0%, #f3f4f6 100%)"
            : "linear-gradient(135deg, #ffffff 0%, #fef3c7 100%)",
          boxShadow: theme === "dark"
            ? "0 2px 4px rgba(0,0,0,0.3), inset 0 1px 2px rgba(255,255,255,0.8)"
            : "0 2px 4px rgba(0,0,0,0.2), inset 0 1px 2px rgba(255,255,255,0.9)",
        }}
      >
        {theme === "dark" ? (
          <Moon className="w-3.5 h-3.5 text-gray-700" />
        ) : (
          <Sun className="w-3.5 h-3.5 text-amber-600" />
        )}
      </span>
    </button>
  );
}
