import useTheme from "../hooks/use-theme";

export default function ThemeSwitcher() {
  const { theme, toggleTheme } = useTheme();

  const label = theme === "dark" ? "🌙 Dark" : "☀️ Light";

  return (
    <button
      type="button"
      onClick={toggleTheme}
      title="Toggle theme (Light / Dark)"
      className="rounded-md px-3 py-1.5 text-sm font-medium select-none
                 bg-slate-100 text-slate-900 hover:bg-slate-200
                 dark:bg-slate-700 dark:text-slate-100 dark:hover:bg-slate-600
                 shadow-sm transition-colors focus:outline-none
                 focus-visible:ring-2 focus-visible:ring-sky-500 cursor-pointer"
    >
      {label}
    </button>
  );
}

