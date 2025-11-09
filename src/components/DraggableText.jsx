// src/components/DraggableText.jsx
import React from "react";
import { Rnd } from "react-rnd";

export default function DraggableText({ text, x, y, fontSize, color, onUpdate, onSelect }) {
  const handleTextChange = (e) => {
    onUpdate({ text: e.target.innerText }); // ✅ Update the text live
  };

  return (
    <Rnd
      size={{ width: "auto", height: "auto" }}
      position={{ x, y }}
      onDragStop={(e, d) => onUpdate({ x: d.x, y: d.y })}
      enableResizing={true}
      onResizeStop={(e, direction, ref, delta, position) => {
        onUpdate({
          x: position.x,
          y: position.y,
          width: ref.offsetWidth,
          height: ref.offsetHeight,
        });
      }}
      bounds="parent"
      onClick={(e) => {
        e.stopPropagation();
        onSelect(); // ✅ Ensures the element gets selected in the Style panel
      }}
      style={{ cursor: "move", display: "inline-block" }}
    >
      <div
        contentEditable={true}                    // ✅ Makes text editable on click
        suppressContentEditableWarning={true}
        onInput={handleTextChange}                // ✅ Live updates value
        style={{
          fontSize,
          color,
          fontWeight: 600,
          whiteSpace: "pre-wrap",
          wordBreak: "break-word",
          outline: "none",                        // Looks clean while editing
          cursor: "text"                           // Shows text cursor instead of move when editing
        }}
      >
        {text}
      </div>
    </Rnd>
  );
}
