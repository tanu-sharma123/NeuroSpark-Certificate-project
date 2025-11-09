import React, { useState } from "react";
import studentsData from "../data/students.json";

export default function StudentModal({ onClose, onSelect }) {
  const [search, setSearch] = useState("");
  const [cls, setCls] = useState("");
  const [sec, setSec] = useState("");
  const [selected, setSelected] = useState([]);

  const filtered = studentsData.filter(s =>
    (cls ? s.class === cls : true) &&
    (sec ? s.section === sec : true) &&
    (s.name.toLowerCase().includes(search.toLowerCase()) ||
     s.admNo.includes(search))
  );

  const toggleSelect = (student) => {
    setSelected(prev =>
      prev.includes(student) ? prev.filter(s => s !== student) : [...prev, student]
    );
  };

  return (
    <div style={{
      position: "fixed", top: 0, left: 0, right: 0, bottom: 0,
      background: "rgba(0,0,0,0.4)", display: "flex", justifyContent: "center", alignItems: "center"
    }}>
      <div style={{ background: "#fff", padding: "20px", width: "500px", borderRadius: "8px" }}>
        <h3>Select Students</h3>

        <input
          placeholder="Search by name or admission no"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          style={{ width: "100%", margin: "8px 0", padding: "6px" }}
        />

        <select value={cls} onChange={(e) => setCls(e.target.value)} style={{ marginRight: "10px" }}>
          <option value="">Class</option>
          <option value="9">9</option>
          <option value="10">10</option>
        </select>

        <select value={sec} onChange={(e) => setSec(e.target.value)}>
          <option value="">Section</option>
          <option value="A">A</option>
          <option value="B">B</option>
          <option value="C">C</option>
        </select>

        <div style={{ maxHeight: "250px", overflowY: "auto", marginTop: "10px" }}>
          {filtered.map(s => (
            <div key={s.admNo}>
              <input
                type="checkbox"
                checked={selected.includes(s)}
                onChange={() => toggleSelect(s)}
              />
              {s.admNo} — {s.name} (Class {s.class}-{s.section})
            </div>
          ))}
        </div>

        <button
          style={{ marginTop: "12px", padding: "6px 14px" }}
          onClick={() => onSelect(selected)} // now returns full student objects
        >
          Select ({selected.length})
        </button>

        <button style={{ marginLeft: "10px" }} onClick={onClose}>Close</button>
      </div>
    </div>
  );
}
