import { useContext } from "react";
import { ThemeContext, Theme } from "../context/ThemeContext";

const themes: { id: Theme; icon: string; name: string }[] = [
  { id: "nude", icon: "🌸", name: "Classic" },
  { id: "midnight", icon: "🌙", name: "Midnight" },
  { id: "emerald", icon: "🍃", name: "Emerald" },
];

export default function ThemeSwitcher() {
  const context = useContext(ThemeContext);

  if (!context) return null;

  const { theme, setTheme } = context;

  return (
    <div className="theme-switcher">
      {themes.map((t) => (
        <button
          key={t.id}
          className={`theme-btn ${theme === t.id ? "active" : ""}`}
          onClick={() => setTheme(t.id)}
          title={t.name}
        >
          <span className="theme-btn__icon">{t.icon}</span>
          <span className="theme-btn__name">{t.name}</span>
        </button>
      ))}
    </div>
  );
}
