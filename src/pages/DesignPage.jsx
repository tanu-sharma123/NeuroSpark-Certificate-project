import React, { useState, useRef } from "react";
import DraggableText from "../components/DraggableText";
import StudentModal from "../components/StudentModal";
import { generatePDF } from "../utils/generatePDF";

export default function DesignPage({ theme, onBack }) {
  const [elements, setElements] = useState([]);
  const [selectedId, setSelectedId] = useState(null);
  const [showStudentModal, setShowStudentModal] = useState(false);
  const [selectedStudents, setSelectedStudents] = useState([]);

  const certificateRef = useRef(null);

  const addTextElement = (value) => {
    setElements([
      ...elements,
      { id: Date.now(), text: value, x: 100, y: 100, fontSize: 22, color: "#000000" }
    ]);
  };

  const updatePosition = (id, pos) => {
    setElements(elements.map(el =>
      el.id === id ? { ...el, ...pos } : el
    ));
  };

  const updateStyle = (key, value) => {
    setElements(elements.map(el =>
      el.id === selectedId ? { ...el, [key]: value } : el
    ));
  };

  const downloadCertificates = async () => {
    if (selectedStudents.length === 0) {
      alert("Please select students first!");
      return;
    }

    // Find element which represents student name
    const nameElement = elements.find(el => el.text === "Student Name");

    if (!nameElement) {
      alert("Add and position a 'Student Name' element first!");
      return;
    }

    for (const student of selectedStudents) {
      // Apply student name temporarily
      setElements(prev =>
        prev.map(el =>
          el.id === nameElement.id ? { ...el, text: student.name } : el
        )
      );

      await new Promise(res => setTimeout(res, 200)); // allow UI update

      await generatePDF(certificateRef.current, student.name);
    }

    // Reset to template placeholder text
    setElements(prev =>
      prev.map(el =>
        el.id === nameElement.id ? { ...el, text: "Student Name" } : el
      )
    );
  };

  return (
    <div className="design-page" style={{ padding: "20px" }}>
      <button onClick={onBack}>← Change Theme</button>
      <h2>Design Editor — {theme?.name}</h2>

      <div style={{ marginTop: "10px" }}>
        <button
          onClick={() => setShowStudentModal(true)}
          style={{ padding: "8px 14px", background: "#007bff", color: "#fff", borderRadius: "5px" }}
        >
          Select Students
        </button>

        {selectedStudents.length > 0 && (
          <>
            <span style={{ marginLeft: "10px", fontWeight: 600 }}>
              ✅ {selectedStudents.length} Students Selected
            </span>

            <button
              onClick={downloadCertificates}
              style={{ marginLeft: "20px", padding: "8px 14px", background: "green", color: "white", borderRadius: "5px" }}
            >
              Download Certificates
            </button>
          </>
        )}
      </div>

      <div style={{ display: "flex", gap: "20px", marginTop: "20px" }}>

        {/* Elements Panel */}
        <div style={{ width: "220px", border: "1px solid #ddd", padding: "10px" }}>
          <h3>Elements</h3>
          <button onClick={() => addTextElement("Certificate Title")} style={{ width: "100%", marginTop: "10px" }}>Add Title</button>
          <button onClick={() => addTextElement("Student Name")} style={{ width: "100%", marginTop: "10px" }}>Add Student Name</button>
          <button onClick={() => addTextElement("Date")} style={{ width: "100%", marginTop: "10px" }}>Add Date</button>
          <button onClick={() => addTextElement("Signature")} style={{ width: "100%", marginTop: "10px" }}>Add Signature</button>
        </div>

        {/* Style Panel */}
        <div style={{ width: "220px", border: "1px solid #ddd", padding: "10px" }}>
          <h3>Style</h3>

          {selectedId ? (
            <>
              <label>Text:</label>
              <input
                type="text"
                style={{ width: "100%", marginBottom: "8px" }}
                value={elements.find(el => el.id === selectedId)?.text}
                onChange={(e) => updateStyle("text", e.target.value)}
              />

              <label>Font Size:</label>
              <input
                type="number"
                style={{ width: "100%", marginBottom: "8px" }}
                value={elements.find(el => el.id === selectedId)?.fontSize}
                onChange={(e) => updateStyle("fontSize", Number(e.target.value))}
              />

              <label>Font Color:</label>
              <input
                type="color"
                style={{ width: "100%" }}
                value={elements.find(el => el.id === selectedId)?.color}
                onChange={(e) => updateStyle("color", e.target.value)}
              />
            </>
          ) : (
            <p>Select a text item to edit</p>
          )}
        </div>

        {/* Certificate Canvas */}
        <div
          ref={certificateRef}
          style={{
            width: "900px",
            height: "600px",
            border: "2px solid black",
            background: theme.bg,
            position: "relative"
          }}
        >
          {elements.map(el => (
            <DraggableText
              key={el.id}
              text={el.text}
              x={el.x}
              y={el.y}
              fontSize={el.fontSize}
              color={el.color}
              onUpdate={(pos) => updatePosition(el.id, pos)}
              onSelect={() => setSelectedId(el.id)}
            />
          ))}
        </div>
      </div>

      {showStudentModal && (
        <StudentModal
          onClose={() => setShowStudentModal(false)}
          onSelect={(students) => {
            setSelectedStudents(students);
            setShowStudentModal(false);
          }}
        />
      )}
    </div>
  );
}
