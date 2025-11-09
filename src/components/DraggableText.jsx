
import React from "react";
import { Rnd } from "react-rnd";

export default function DraggableText({ text, x, y, fontSize, color, onUpdate, onSelect }) {
  const handleTextChange = (e) => {
    onUpdate({ text: e.target.innerText }); 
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
        onSelect(); 
      }}
      style={{ cursor: "move", display: "inline-block" }}
    >
      <div
        contentEditable={true}                   
        suppressContentEditableWarning={true}
        onInput={handleTextChange}                
        style={{
          fontSize,
          color,
          fontWeight: 600,
          whiteSpace: "pre-wrap",
          wordBreak: "break-word",
          outline: "none",                        
          cursor: "text"                           
        }}
      >
        {text}
      </div>
    </Rnd>
  );
}
