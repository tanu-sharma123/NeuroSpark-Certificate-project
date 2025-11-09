import React from "react";
import ThemeCard from "../components/ThemeCard";

const themes = [
  { id: "theme-1", name: "Classic Blue", bg: "#e8f0fcff" },
  { id: "theme-2", name: "Elegant Gold", bg: "#f5f0e5ff" },
  { id: "theme-3", name: "Modern Minimal", bg: "#ffffff" },
  { id: "theme-4", name: "Dark Slate", bg: "#edf1f7ff" },
  { id: "custom", name: "Create Custom", bg: "#ffffff" }
];

export default function SetupPage({ onSelectTheme }) {
  return (
    <div
      className="setup-page"
      style={{ backgroundColor: "#9ab0a1ff", minHeight: "100vh", padding: "20px" }}
    >
      <h1>Select a Certificate Theme</h1>
      <div className="themes-grid">
        {themes.map(t => (
          <ThemeCard key={t.id} theme={t} onClick={() => onSelectTheme(t)} />
        ))}
      </div>
    </div>
  );
}
