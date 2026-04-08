import React, { useRef } from "react";
import { Printer, ChevronLeft, Download, GraduationCap } from "lucide-react";
import { Button } from "@/components/ui/button";
import { StudentBiodata } from "@/src/types";

interface BiodataSheetProps {
  data: StudentBiodata;
  onBack: () => void;
}

export default function BiodataSheet({ data, onBack }: BiodataSheetProps) {
  const printRef = useRef<HTMLDivElement>(null);

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="min-h-screen bg-slate-100 py-8 px-4 print:bg-white print:p-0">
      <div className="max-w-4xl mx-auto mb-6 flex justify-between items-center print:hidden">
        <Button variant="ghost" onClick={onBack}>
          <ChevronLeft className="w-4 h-4 mr-2" /> Back to Form
        </Button>
        <div className="flex gap-2">
          <Button variant="outline" onClick={() => {}}>
            <Download className="w-4 h-4 mr-2" /> Download PDF
          </Button>
          <Button onClick={handlePrint} className="bg-blue-600">
            <Printer className="w-4 h-4 mr-2" /> Print Sheet
          </Button>
        </div>
      </div>

      {/* The Printable A4 Sheet */}
      <div 
        ref={printRef}
        className="bg-white shadow-2xl mx-auto p-12 min-h-[297mm] w-full max-w-[210mm] border border-slate-200 print:shadow-none print:border-none print:p-8"
      >
        {/* Header */}
        <div className="flex justify-between items-start border-b-2 border-slate-900 pb-6 mb-8">
          <div className="flex items-center gap-4">
            <div className="w-16 h-16 bg-slate-900 rounded-lg flex items-center justify-center text-white">
              <GraduationCap className="w-10 h-10" />
            </div>
            <div>
              <h1 className="text-3xl font-bold text-slate-900 tracking-tight">EXCELLENCE INTERNATIONAL SCHOOL</h1>
              <p className="text-slate-600 font-medium">Student Biodata Record Sheet</p>
              <p className="text-xs text-slate-500 mt-1">Academic Session 2026-2027</p>
            </div>
          </div>
          <div className="text-right">
            <div className="text-sm font-bold text-slate-900">STUDENT ID</div>
            <div className="text-xl font-mono text-blue-600">{data.studentId}</div>
          </div>
        </div>

        <div className="grid grid-cols-12 gap-8">
          {/* Photo and Basic Info */}
          <div className="col-span-3">
            <div className="w-full aspect-[3/4] bg-slate-100 border-2 border-slate-200 rounded-md overflow-hidden mb-4">
              {data.photo ? (
                <img src={data.photo} alt="Student" className="w-full h-full object-cover" />
              ) : (
                <div className="w-full h-full flex items-center justify-center text-slate-300">
                  No Photo
                </div>
              )}
            </div>
            <div className="space-y-4">
              <div>
                <Label>Gender</Label>
                <Value>{data.gender}</Value>
              </div>
              <div>
                <Label>Blood Group</Label>
                <Value>{data.bloodGroup}</Value>
              </div>
              <div>
                <Label>Nationality</Label>
                <Value>{data.nationality}</Value>
              </div>
            </div>
          </div>

          {/* Detailed Info */}
          <div className="col-span-9 space-y-8">
            {/* Section: Personal Details */}
            <section>
              <SectionTitle>Personal Details</SectionTitle>
              <div className="grid grid-cols-2 gap-y-4 gap-x-8">
                <Field label="Full Name" value={`${data.firstName} ${data.lastName}`} />
                <Field label="Date of Birth" value={data.dateOfBirth} />
                <Field label="Religion" value={data.religion} />
                <Field label="Phone" value={data.phone} />
                <Field label="Email" value={data.email || "N/A"} className="col-span-2" />
                <Field label="Residential Address" value={data.address} className="col-span-2" />
                <div className="grid grid-cols-3 gap-4 col-span-2">
                  <Field label="City" value={data.city} />
                  <Field label="State" value={data.state} />
                  <Field label="Zip Code" value={data.zipCode} />
                </div>
              </div>
            </section>

            {/* Section: Academic Details */}
            <section>
              <SectionTitle>Academic Details</SectionTitle>
              <div className="grid grid-cols-2 gap-y-4 gap-x-8">
                <Field label="Grade / Class" value={data.grade} />
                <Field label="Section" value={data.section} />
                <Field label="Admission Date" value={data.admissionDate} />
                <Field label="Previous School" value={data.previousSchool || "N/A"} />
              </div>
            </section>

            {/* Section: Guardian Details */}
            <section>
              <SectionTitle>Guardian Details</SectionTitle>
              <div className="grid grid-cols-2 gap-y-4 gap-x-8">
                <Field label="Guardian Name" value={data.guardianName} />
                <Field label="Relation" value={data.guardianRelation} />
                <Field label="Occupation" value={data.guardianOccupation} />
                <Field label="Phone Number" value={data.guardianPhone} />
              </div>
            </section>

            {/* Section: Medical & Emergency */}
            <section>
              <SectionTitle>Medical & Emergency</SectionTitle>
              <div className="grid grid-cols-2 gap-y-4 gap-x-8">
                <Field label="Allergies" value={data.allergies || "None"} />
                <Field label="Medical Conditions" value={data.medicalConditions || "None"} />
                <Field label="Emergency Contact" value={data.emergencyContactName} />
                <Field label="Emergency Phone" value={data.emergencyContactPhone} />
              </div>
            </section>
          </div>
        </div>

        {/* Footer / Signatures */}
        <div className="mt-20 grid grid-cols-2 gap-20">
          <div className="border-t border-slate-400 pt-2 text-center">
            <p className="text-sm font-bold text-slate-900">Parent/Guardian Signature</p>
            <p className="text-xs text-slate-500">Date: ____/____/________</p>
          </div>
          <div className="border-t border-slate-400 pt-2 text-center">
            <p className="text-sm font-bold text-slate-900">Principal/Admin Signature</p>
            <p className="text-xs text-slate-500">School Seal</p>
          </div>
        </div>
      </div>

      <style>{`
        @media print {
          body {
            background: white !important;
          }
          @page {
            size: A4;
            margin: 0;
          }
          .print-hidden {
            display: none !important;
          }
        }
      `}</style>
    </div>
  );
}

function SectionTitle({ children }: { children: React.ReactNode }) {
  return (
    <h3 className="text-xs font-black uppercase tracking-widest text-blue-600 border-b border-slate-100 pb-1 mb-4">
      {children}
    </h3>
  );
}

function Field({ label, value, className = "" }: { label: string, value: string, className?: string }) {
  return (
    <div className={className}>
      <p className="text-[10px] font-bold text-slate-400 uppercase tracking-tight mb-0.5">{label}</p>
      <p className="text-sm font-semibold text-slate-900 leading-tight">{value}</p>
    </div>
  );
}

function Label({ children }: { children: React.ReactNode }) {
  return <p className="text-[10px] font-bold text-slate-400 uppercase tracking-tight mb-0.5">{children}</p>;
}

function Value({ children }: { children: React.ReactNode }) {
  return <p className="text-sm font-semibold text-slate-900 leading-tight">{children}</p>;
}
