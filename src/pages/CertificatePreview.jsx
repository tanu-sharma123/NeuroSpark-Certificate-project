import React from "react";

export default function CertificatePreview({ theme, elements, students, onBack }) {
  return (
    <div style={{ padding: "20px" }}>
      <button onClick={onBack}>← Back</button>
      <h2>Certificate Preview</h2>

      {students.length === 0 ? (
        <p>No students selected</p>
      ) : (
        students.map((student, index) => (
          <div key={index} style={{ marginBottom: "40px" }}>
            <h3>{student.name}</h3>

            <div
              style={{
                width: "900px",
                height: "600px",
                border: "2px solid black",
                background: theme.bg,
                position: "relative",
              }}
            >
              {elements.map((el) => (
                <div
                  key={el.id}
                  style={{
                    position: "absolute",
                    top: el.y,
                    left: el.x,
                    fontSize: el.fontSize,
                    color: el.color,
                    fontWeight: 600,
                  }}
                >
                  {el.text === "Student Name" ? student.name : el.text}
                </div>
              ))}
            </div>
          </div>
        ))
      )}
    </div>
  );
}
