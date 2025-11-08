// src/components/DraggableText.jsx
import React from "react";
import { Rnd } from "react-rnd";

export default function DraggableText({ text, x, y, fontSize, color, onUpdate, onSelect }) {
  return (
    <Rnd
      size={{ width: "auto", height: "auto" }}
      position={{ x, y }}
      onDragStop={(e, d) => onUpdate({ x: d.x, y: d.y })}
      enableResizing={false}
      onClick={onSelect}
      style={{ cursor: "move" }}
    >
      <div style={{ fontSize, color, fontWeight: 600 }}>
        {text}
      </div>
    </Rnd>
  );
}
