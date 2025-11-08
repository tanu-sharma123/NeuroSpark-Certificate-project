import React, { useState } from "react";
import SetupPage from "./pages/SetupPage";
import DesignPage from "./pages/DesignPage";
import CertificatePreview from "./pages/CertificatePreview";
import "./styles/app.css";

export default function App() {
  const [step, setStep] = useState(1);
  const [selectedTheme, setSelectedTheme] = useState(null);
  const [designElements, setDesignElements] = useState([]);
  const [selectedStudents, setSelectedStudents] = useState([]);

  return (
    <div className="app-root">
      {step === 1 && (
        <SetupPage
          onSelectTheme={(theme) => {
            setSelectedTheme(theme);
            setStep(2);
          }}
        />
      )}

      {step === 2 && (
        <DesignPage
          theme={selectedTheme}
          onBack={() => setStep(1)}
          onNext={(elements, students) => {
            setDesignElements(elements);
            setSelectedStudents(students);
            setStep(3);
          }}
        />
      )}

      {step === 3 && (
        <CertificatePreview
          theme={selectedTheme}
          elements={designElements}
          students={selectedStudents}
          onBack={() => setStep(2)}
        />
      )}
    </div>
  );
}
