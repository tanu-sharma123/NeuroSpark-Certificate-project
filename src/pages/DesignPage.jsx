// src/pages/DesignPage.jsx
import React, { useEffect, useRef, useState, useMemo } from "react";
import DraggableText from "../components/DraggableText";
import DraggableImage from "../components/DraggableImage";
import StudentModal from "../components/StudentModal";
import { generatePDF } from "../utils/generatePDF";
import JSZip from "jszip";
import { saveAs } from "file-saver";

export default function DesignPage({ theme, onBack }) {
  const [elements, setElements] = useState([]);
  const [selectedId, setSelectedId] = useState(null);
  const [showStudentModal, setShowStudentModal] = useState(false);
  const [selectedStudents, setSelectedStudents] = useState([]);
  const [certificateType, setCertificateType] = useState("Certificate Types ");
  const [showCertificateDrawer, setShowCertificateDrawer] = useState(false);
  const [customCertificateText, setCustomCertificateText] = useState("");
  const [issueDate, setIssueDate] = useState(new Date().toLocaleDateString());

  const selectedElement = useMemo(
    () => elements.find(el => el.id === selectedId),
    [elements, selectedId]
  );

  const certificateRef = useRef(null);
  const fileInputRef = useRef();

  const historyRef = useRef([]);
  const undoingRef = useRef(false);

  const pushToHistory = () => {
    if (undoingRef.current) return;
    historyRef.current.push({
      elements: structuredClone(elements),
      certificateType,
      issueDate
    });
    if (historyRef.current.length > 100) historyRef.current.shift();
  };

  const handleUndo = () => {
    const last = historyRef.current.pop();
    if (!last) return;
    undoingRef.current = true;
    setElements(last.elements || []);
    setCertificateType(last.certificateType);
    setIssueDate(last.issueDate);
    setSelectedId(null);
    setTimeout(() => (undoingRef.current = false), 0);
  };

  useEffect(() => {
    const onKeyDown = e => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "z") {
        e.preventDefault();
        handleUndo();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  const modifyElements = fn => {
    pushToHistory();
    setElements(prev => fn(prev));
  };

  const addTextElement = (text, type = "custom") =>
    modifyElements(prev => [
      ...prev,
      { id: Date.now(), elementType: "text", text, x: 100, y: 100, fontSize: 22, color: "#000", type }
    ]);

  const addLogoElement = src =>
    modifyElements(prev => [
      ...prev,
      { id: Date.now(), elementType: "logo", src, x: 50, y: 50, width: 100, height: 100 }
    ]);

  const updatePosition = (id, pos) =>
    modifyElements(prev => prev.map(el => (el.id === id ? { ...el, ...pos } : el)));

  const updateStyle = (key, value) =>
    modifyElements(prev => prev.map(el => (el.id === selectedId ? { ...el, [key]: value } : el)));

  const deleteSelected = () => {
    if (!selectedId) return;
    modifyElements(prev => prev.filter(el => el.id !== selectedId));
    setSelectedId(null);
  };

  const applyCertificateType = type => {
    modifyElements(prev => {
      const idx = prev.findIndex(el => el.type === "certificateType");
      if (idx >= 0) {
        prev[idx] = { ...prev[idx], text: type };
        return [...prev];
      }
      return [
        ...prev,
        { id: Date.now(), elementType: "text", text: type, x: 120, y: 80, fontSize: 28, color: "#000", type: "certificateType" }
      ];
    });

    setCertificateType(type);
    setShowCertificateDrawer(false);
    setCustomCertificateText("");
  };

  const handleFileUpload = e => {
    const file = e.target.files[0];
    if (!file) return;
    addLogoElement(URL.createObjectURL(file));
    e.target.value = "";
  };

  const downloadCertificates = async () => {
    if (!selectedStudents.length) {
      saveAs(await generatePDF(certificateRef.current, "Certificate", true), "Certificate.pdf");
      return;
    }

    const zip = new JSZip();

    for (const student of selectedStudents) {
      const tempDiv = document.createElement("div");
      Object.assign(tempDiv.style, {
        width: certificateRef.current.offsetWidth + "px",
        height: certificateRef.current.offsetHeight + "px",
        position: "relative",
        background: theme.bg || "#fff",
        border: "2px solid black"
      });

      elements.forEach(el => {
        const child = el.elementType === "logo" ? document.createElement("img") : document.createElement("div");
        Object.assign(child.style, {
          position: "absolute",
          left: el.x + "px",
          top: el.y + "px",
          fontSize: el.fontSize + "px",
          color: el.color,
          width: el.width + "px",
          height: el.height + "px",
          objectFit: "contain"
        });

        if (el.elementType === "logo") child.src = el.src;
        else {
          child.style.fontWeight = 600;
          child.style.whiteSpace = "pre-wrap";
          child.textContent = el.text
            .replace("[Student Name]", student.name)
            .replace("[Admission No]", student.admNo)
            .replace("[Class]", student.class)
            .replace("[Section]", student.section)
            .replace("[Certificate Type]", certificateType)
            .replace("[Date]", issueDate);
        }

        tempDiv.appendChild(child);
      });

      document.body.appendChild(tempDiv);
      zip.file(`${student.name}.pdf`, await generatePDF(tempDiv, student.name, true));
      document.body.removeChild(tempDiv);
    }

    saveAs(await zip.generateAsync({ type: "blob" }), "Certificates.zip");
  };

  return (
    <div style={{ padding: 20, backgroundColor: "#9ab0a1ff", minHeight: "100vh" }}>
      <button onClick={onBack}>← Change Theme</button>
      <h2>Design Editor — {theme?.name}</h2>

      <div style={{ marginTop: 10 }}>
        <button onClick={() => setShowStudentModal(true)} style={btn}>Select Students</button>
        {(elements.length || selectedStudents.length) > 0 && (
          <button onClick={downloadCertificates} style={{ ...btn, background: "green", color: "#fff", marginLeft: 20 }}>
            Download Certificate
          </button>
        )}
      </div>

      <div style={{ display: "flex", gap: 20, marginTop: 20 }}>
        <div style={panel}>
          <h3>Elements</h3>
          {[
            { label: "Add Certificate Type", onClick: () => setShowCertificateDrawer(true) },
            { label: "Add Student Name", onClick: () => addTextElement("[Student Name]", "studentName") },
            { label: "Add Body Text", onClick: () => addTextElement("This certificate is proudly presented to [Student Name] for outstanding performance.", "bodyText") },
            { label: "Add Date", onClick: () => addTextElement("[Date]", "date") },
            { label: "Add Signature", onClick: () => addTextElement("Signature", "signature") }
          ].map((b, i) => (
            <button key={i} onClick={b.onClick} style={fullBtn}>{b.label}</button>
          ))}

          <button onClick={() => fileInputRef.current.click()} style={fullBtn}>Upload Logo</button>
          <input ref={fileInputRef} type="file" accept="image/*" hidden onChange={handleFileUpload} />
        </div>

        <div style={panel}>
          <h3>Style</h3>
          {selectedElement ? (
            <>
              {selectedElement.elementType === "text" && (
                <>
                  <label>Text:</label>
                  <input style={input} value={selectedElement.text} onChange={e => updateStyle("text", e.target.value)} />
                </>
              )}
              <label>Font Size:</label>
              <input type="number" style={input} value={selectedElement.fontSize || 22} onChange={e => updateStyle("fontSize", +e.target.value)} />

              <label>Font Color:</label>
              <input type="color" style={input} value={selectedElement.color || "#000"} onChange={e => updateStyle("color", e.target.value)} />

              <button style={deleteBtn} onClick={deleteSelected}>Delete Selected</button>
            </>
          ) : <p>Select a text item to edit</p>}
        </div>

        <div ref={certificateRef} onClick={() => setSelectedId(null)} style={canvas(theme.bg)}>
          {elements.map(el => el.elementType === "text" ? (
            <DraggableText
              key={el.id}
              {...el}
              onUpdate={pos => updatePosition(el.id, pos)}
              onSelect={() => {
                setSelectedId(el.id);
                if (el.type === "certificateType") setShowCertificateDrawer(true);
              }}
            />
          ) : (
            <DraggableImage
              key={el.id}
              {...el}
              onUpdate={pos => updatePosition(el.id, pos)}
              onSelect={() => setSelectedId(el.id)}
              isSelected={selectedId === el.id}
            />
          ))}
        </div>
      </div>

      {showStudentModal && (
        <StudentModal
          onClose={() => setShowStudentModal(false)}
          onSelect={students => {
            setSelectedStudents(students);
            setShowStudentModal(false);
          }}
        />
      )}

      {showCertificateDrawer && (
        <CertificateDrawer
          customText={customCertificateText}
          setCustomText={setCustomCertificateText}
          apply={applyCertificateType}
          close={() => setShowCertificateDrawer(false)}
        />
      )}
    </div>
  );
}

/* UI Helpers */
const btn = { padding: "8px 14px", background: "#fff", borderRadius: 5 };
const fullBtn = { width: "100%", marginTop: 10, padding: "8px" };
const panel = { width: 220, border: "1px solid #ddd", padding: 10 };
const input = { width: "100%", margin: "6px 0", padding: 6 };
const deleteBtn = { marginTop: 10, width: "100%", background: "red", color: "#fff", padding: 6 };
const canvas = bg => ({
  width: 900,
  height: 600,
  border: "2px solid black",
  background: bg || "#fff",
  position: "relative",
  overflow: "hidden"
});

/* Drawer Component */
const CertificateDrawer = ({ customText, setCustomText, apply, close }) => (
  <div style={{
    position: "fixed", right: 24, top: 80, width: 320,
    background: "#fff", border: "1px solid #ddd",
    boxShadow: "0 6px 18px rgba(0,0,0,0.12)", padding: 12, zIndex: 2000
  }}>
    <h4>Choose Certificate Type</h4>

    {["Certificate of Participation", "Certificate of Acknowledgement"]
      .map((t, i) => (
        <button key={i} style={{ padding: 8, width: "100%", textAlign: "left", marginBottom: 6 }} onClick={() => apply(t)}>
          {t}
        </button>
      ))}

    <label>Custom Type</label>
    <input style={input} value={customText} onChange={e => setCustomText(e.target.value)} />
    <button style={fullBtn} onClick={() => customText.trim() && apply(customText.trim())}>Apply Custom</button>
    <button style={fullBtn} onClick={close}>Close</button>
  </div>
);
