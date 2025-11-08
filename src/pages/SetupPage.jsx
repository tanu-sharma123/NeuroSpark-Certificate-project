import React from "react";
import ThemeCard from "../components/ThemeCard";

const themes = [
  { id: "theme-1", name: "Classic Blue", bg: "#f7f9fc" },
  { id: "theme-2", name: "Elegant Gold", bg: "#fffaf0" },
  { id: "theme-3", name: "Modern Minimal", bg: "#ffffff" },
  { id: "theme-4", name: "Dark Slate", bg: "#f4f6f8" },
  { id: "custom", name: "Create Custom", bg: "#ffffff" }
];

export default function SetupPage({ onSelectTheme }) {
  return (
    <div className="setup-page">
      <h1>Select a Certificate Theme</h1>
      <div className="themes-grid">
        {themes.map(t => (
          <ThemeCard key={t.id} theme={t} onClick={() => onSelectTheme(t)} />
        ))}
      </div>
    </div>
  );
}
