import { useEffect, useState } from "react";
import { Moon, Sun } from "lucide-react";

import { Button } from "@/components/ui/button";
import type { Language } from "@/data/questions";

const themeLabels: Record<Language, { light: string; dark: string }> = {
  "pt-br": { light: "Ativar modo claro", dark: "Ativar modo escuro" },
  "en-us": { light: "Switch to light mode", dark: "Switch to dark mode" },
  es: { light: "Activar modo claro", dark: "Activar modo oscuro" },
  fr: { light: "Activer le mode clair", dark: "Activer le mode sombre" },
};

export function ThemeToggle({ language = "pt-br" }: { language?: Language }) {
  const [isDark, setIsDark] = useState(false);

  useEffect(() => {
    setIsDark(document.documentElement.classList.contains("dark"));
  }, []);

  const toggleTheme = () => {
    const nextIsDark = !isDark;
    document.documentElement.classList.toggle("dark", nextIsDark);
    document.documentElement.style.colorScheme = nextIsDark ? "dark" : "light";
    localStorage.setItem("mock-fabric-theme", nextIsDark ? "dark" : "light");
    setIsDark(nextIsDark);
  };

  const label = isDark ? themeLabels[language].light : themeLabels[language].dark;

  return (
    <Button
      type="button"
      variant="ghost"
      size="icon"
      onClick={toggleTheme}
      title={label}
      aria-label={label}
      aria-pressed={isDark}
    >
      {isDark ? <Sun className="h-5 w-5" /> : <Moon className="h-5 w-5" />}
    </Button>
  );
}
