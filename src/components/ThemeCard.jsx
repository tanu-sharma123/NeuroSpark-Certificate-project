import React from "react";

export default function ThemeCard({ theme, onClick }) {
  return (
    <div className="theme-card" onClick={onClick}>
      <div 
        className="thumb" 
        style={{ background: theme.bg, height: 120, padding: 10 }}
      >
        <strong>{theme.name}</strong><br />
        <small>Preview</small>
      </div>
    </div>
  );
}
