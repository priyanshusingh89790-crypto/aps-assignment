import { useTheme } from "./hooks/useTemeContext";

function ThemeToggle() {
  const { theme, toggleTheme } = useTheme();

  return (
    <button
      onClick={toggleTheme}
      className="px-3 py-1.5 text-sm font-medium rounded-md border 
                 border-gray-300 dark:border-gray-700
                 bg-white dark:bg-[#1A1A1A]
                 text-gray-700 dark:text-gray-200
                 hover:bg-gray-100 dark:hover:bg-gray-800
                 transition-colors"
    >
      {theme === "light" ? "Dark" : "Light"}
    </button>
  );
}

export default ThemeToggle;