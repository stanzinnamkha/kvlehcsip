import { useState } from "react";
import Landing from "./components/Landing";
import BiodataForm from "./components/BiodataForm";
import BiodataSheet from "./components/BiodataSheet";
import { StudentBiodata } from "./types";

type ViewState = "landing" | "form" | "sheet";

export default function App() {
  const [view, setView] = useState<ViewState>("landing");
  const [studentData, setStudentData] = useState<StudentBiodata | null>(null);

  const handleStart = () => setView("form");
  
  const handleFormSubmit = (data: StudentBiodata) => {
    setStudentData(data);
    setView("sheet");
  };

  const handleBackToHome = () => {
    setView("landing");
    setStudentData(null);
  };

  const handleBackToForm = () => {
    setView("form");
  };

  return (
    <div className="min-h-screen font-sans antialiased text-slate-900">
      {view === "landing" && <Landing onStart={handleStart} />}
      {view === "form" && (
        <BiodataForm 
          onSubmit={handleFormSubmit} 
          onCancel={handleBackToHome} 
        />
      )}
      {view === "sheet" && studentData && (
        <BiodataSheet 
          data={studentData} 
          onBack={handleBackToForm} 
        />
      )}
    </div>
  );
}
