// Pre-hydration theme bootstrap. Runs before React paints to prevent FOUC.
// Theme = 'system' (default) | 'light' | 'dark'.
export const THEME_STORAGE_KEY = "vd-theme";

export const themeBootstrapScript = `(() => {
  try {
    const stored = localStorage.getItem("${THEME_STORAGE_KEY}");
    const theme = stored || "system";
    const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
    const isDark = theme === "dark" || (theme === "system" && prefersDark);
    document.documentElement.classList.toggle("dark", isDark);
    document.documentElement.style.colorScheme = isDark ? "dark" : "light";
  } catch (_) {}
})();`;
