// src/components/DraggableImage.jsx
import React from "react";
import { Rnd } from "react-rnd";

export default function DraggableImage({ src, x, y, width, height, onUpdate, onSelect, isSelected, onDelete }) {
  return (
    <Rnd
      size={{ width, height }}
      position={{ x, y }}
      bounds="parent"
      onClick={(e) => {
        e.stopPropagation();
        onSelect();
      }}
      onDragStop={(e, d) => onUpdate({ x: d.x, y: d.y })}
      enableResizing={true}
      onResizeStop={(e, direction, ref, delta, position) => {
        onUpdate({
          x: position.x,
          y: position.y,
          width: ref.offsetWidth,
          height: ref.offsetHeight
        });
      }}
      style={{
        cursor: "move",
        border: isSelected ? "2px dashed #0077ff" : "none",
        borderRadius: "6px",
        position: "relative"
      }}
    >
      {/* ✅ Delete Button */}
      {isSelected && (
        <button
          onClick={onDelete}
          style={{
            position: "absolute",
            top: "-12px",
            right: "-12px",
            background: "red",
            color: "white",
            border: "none",
            borderRadius: "50%",
            width: "20px",
            height: "20px",
            cursor: "pointer",
            fontSize: "12px"
          }}
        >
          ×
        </button>
      )}

      <img
        src={src}
        alt="Logo"
        style={{ width: "100%", height: "100%", objectFit: "contain", pointerEvents: "none" }}
      />
    </Rnd>
  );
}
