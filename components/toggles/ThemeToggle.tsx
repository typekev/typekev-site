"use client";

import { useEffect, useSyncExternalStore } from "react";

import { Eclipse, Moon, Sun } from "lucide-react";

import { Button } from "@/components/ui/button";
import {
  applyTheme,
  deleteTheme,
  getCurrentTheme,
  getSystemTheme,
  getTheme,
  storeTheme,
  subscribeTheme,
} from "@/lib/theme";

const getServerThemeMode = () => undefined;

export function ThemeToggle() {
  const theme = useSyncExternalStore(subscribeTheme, getTheme, getServerThemeMode) ?? "system";

  useEffect(() => {
    const updateTheme = () => applyTheme(getCurrentTheme());
    updateTheme();
    return subscribeTheme(updateTheme);
  }, []);

  const Icon = theme === "system" ? Eclipse : theme === "light" ? Sun : Moon;

  const toggleTheme = () => {
    const systemTheme = getSystemTheme();
    const oppositeTheme = systemTheme === "light" ? "dark" : "light";

    if (theme === "system") storeTheme(oppositeTheme);
    else if (theme === oppositeTheme) storeTheme(systemTheme);
    else deleteTheme();
  };

  return (
    <Button
      variant="glass"
      size="lg-icon"
      onClick={toggleTheme}
      aria-label={`Theme: ${theme}. Cycle theme`}
    >
      <Icon className="size-5" />
    </Button>
  );
}
