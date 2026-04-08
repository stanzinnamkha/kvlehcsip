import React, { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { motion, AnimatePresence } from "motion/react";
import { 
  User, 
  GraduationCap, 
  Phone, 
  Stethoscope, 
  ChevronRight, 
  ChevronLeft, 
  Check,
  Upload,
  Camera
} from "lucide-react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Separator } from "@/components/ui/separator";
import { Textarea } from "@/components/ui/textarea";
import { StudentBiodata } from "@/src/types";

const formSchema = z.object({
  firstName: z.string().min(2, "First name is required"),
  lastName: z.string().min(2, "Last name is required"),
  dateOfBirth: z.string().min(1, "Date of birth is required"),
  gender: z.string().min(1, "Gender is required"),
  bloodGroup: z.string().min(1, "Blood group is required"),
  nationality: z.string().min(2, "Nationality is required"),
  religion: z.string().min(2, "Religion is required"),
  
  studentId: z.string().min(3, "Student ID is required"),
  grade: z.string().min(1, "Grade is required"),
  section: z.string().min(1, "Section is required"),
  admissionDate: z.string().min(1, "Admission date is required"),
  previousSchool: z.string().optional(),
  
  address: z.string().min(5, "Address is required"),
  city: z.string().min(2, "City is required"),
  state: z.string().min(2, "State is required"),
  zipCode: z.string().min(4, "Zip code is required"),
  phone: z.string().min(10, "Valid phone number is required"),
  email: z.string().email("Invalid email address").optional().or(z.literal("")),
  
  guardianName: z.string().min(2, "Guardian name is required"),
  guardianRelation: z.string().min(1, "Relation is required"),
  guardianPhone: z.string().min(10, "Valid phone number is required"),
  guardianOccupation: z.string().min(2, "Occupation is required"),
  
  allergies: z.string().optional(),
  medicalConditions: z.string().optional(),
  emergencyContactName: z.string().min(2, "Emergency contact name is required"),
  emergencyContactPhone: z.string().min(10, "Valid phone number is required"),
});

interface BiodataFormProps {
  onSubmit: (data: StudentBiodata) => void;
  onCancel: () => void;
}

export default function BiodataForm({ onSubmit, onCancel }: BiodataFormProps) {
  const [step, setStep] = useState(1);
  const [photo, setPhoto] = useState<string | null>(null);

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      firstName: "",
      lastName: "",
      dateOfBirth: "",
      gender: "",
      bloodGroup: "",
      nationality: "Indian",
      religion: "",
      studentId: "",
      grade: "",
      section: "",
      admissionDate: new Date().toISOString().split('T')[0],
      previousSchool: "",
      address: "",
      city: "",
      state: "",
      zipCode: "",
      phone: "",
      email: "",
      guardianName: "",
      guardianRelation: "",
      guardianPhone: "",
      guardianOccupation: "",
      allergies: "",
      medicalConditions: "",
      emergencyContactName: "",
      emergencyContactPhone: "",
    }
  });

  const nextStep = async () => {
    const fields = getFieldsForStep(step);
    const isValid = await form.trigger(fields as any);
    if (isValid) setStep(s => s + 1);
  };

  const prevStep = () => setStep(s => s - 1);

  const handlePhotoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setPhoto(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const onFormSubmit = (values: z.infer<typeof formSchema>) => {
    onSubmit({ ...values, photo: photo || undefined });
  };

  const getFieldsForStep = (currentStep: number) => {
    switch (currentStep) {
      case 1: return ["firstName", "lastName", "dateOfBirth", "gender", "bloodGroup", "nationality", "religion"];
      case 2: return ["studentId", "grade", "section", "admissionDate", "previousSchool"];
      case 3: return ["address", "city", "state", "zipCode", "phone", "email"];
      case 4: return ["guardianName", "guardianRelation", "guardianPhone", "guardianOccupation"];
      case 5: return ["allergies", "medicalConditions", "emergencyContactName", "emergencyContactPhone"];
      default: return [];
    }
  };

  const steps = [
    { id: 1, title: "Personal", icon: <User className="w-4 h-4" /> },
    { id: 2, title: "Academic", icon: <GraduationCap className="w-4 h-4" /> },
    { id: 3, title: "Contact", icon: <Phone className="w-4 h-4" /> },
    { id: 4, title: "Guardian", icon: <User className="w-4 h-4" /> },
    { id: 5, title: "Medical", icon: <Stethoscope className="w-4 h-4" /> },
  ];

  return (
    <div className="max-w-4xl mx-auto py-8 px-4">
      <div className="mb-8">
        <Button variant="ghost" onClick={onCancel} className="mb-4">
          <ChevronLeft className="w-4 h-4 mr-2" /> Back to Home
        </Button>
        <h2 className="text-3xl font-bold text-slate-900">New Student Biodata</h2>
        <p className="text-slate-500">Fill in the details below to generate the student profile.</p>
      </div>

      {/* Progress Stepper */}
      <div className="mb-8 flex justify-between items-center relative">
        <div className="absolute left-0 top-1/2 -translate-y-1/2 h-0.5 bg-slate-200 w-full -z-10" />
        {steps.map((s) => (
          <div key={s.id} className="flex flex-col items-center gap-2">
            <div 
              className={`w-10 h-10 rounded-full flex items-center justify-center border-2 transition-colors ${
                step >= s.id ? "bg-blue-600 border-blue-600 text-white" : "bg-white border-slate-200 text-slate-400"
              }`}
            >
              {step > s.id ? <Check className="w-5 h-5" /> : s.icon}
            </div>
            <span className={`text-xs font-medium ${step >= s.id ? "text-blue-600" : "text-slate-400"}`}>
              {s.title}
            </span>
          </div>
        ))}
      </div>

      <Card className="shadow-lg border-slate-200">
        <form onSubmit={form.handleSubmit(onFormSubmit)}>
          <CardContent className="pt-6">
            <AnimatePresence mode="wait">
              <motion.div
                key={step}
                initial={{ opacity: 0, x: 10 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -10 }}
                transition={{ duration: 0.2 }}
              >
                {step === 1 && (
                  <div className="space-y-6">
                    <div className="flex flex-col md:flex-row gap-8 items-start">
                      <div className="flex flex-col items-center gap-4">
                        <div className="w-32 h-40 bg-slate-100 rounded-lg border-2 border-dashed border-slate-300 flex flex-col items-center justify-center overflow-hidden relative group">
                          {photo ? (
                            <img src={photo} alt="Student" className="w-full h-full object-cover" />
                          ) : (
                            <Camera className="w-8 h-8 text-slate-400" />
                          )}
                          <label className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center cursor-pointer">
                            <Upload className="w-6 h-6 text-white" />
                            <input type="file" className="hidden" accept="image/*" onChange={handlePhotoUpload} />
                          </label>
                        </div>
                        <span className="text-xs text-slate-500 font-medium uppercase tracking-wider">Student Photo</span>
                      </div>
                      
                      <div className="flex-1 grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div className="space-y-2">
                          <Label htmlFor="firstName">First Name</Label>
                          <Input id="firstName" {...form.register("firstName")} placeholder="e.g. Rahul" />
                          {form.formState.errors.firstName && <p className="text-xs text-red-500">{form.formState.errors.firstName.message}</p>}
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor="lastName">Last Name</Label>
                          <Input id="lastName" {...form.register("lastName")} placeholder="e.g. Sharma" />
                          {form.formState.errors.lastName && <p className="text-xs text-red-500">{form.formState.errors.lastName.message}</p>}
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor="dateOfBirth">Date of Birth</Label>
                          <Input id="dateOfBirth" type="date" {...form.register("dateOfBirth")} />
                          {form.formState.errors.dateOfBirth && <p className="text-xs text-red-500">{form.formState.errors.dateOfBirth.message}</p>}
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor="gender">Gender</Label>
                          <Select onValueChange={(v) => form.setValue("gender", v)} defaultValue={form.getValues("gender")}>
                            <SelectTrigger>
                              <SelectValue placeholder="Select Gender" />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value="Male">Male</SelectItem>
                              <SelectItem value="Female">Female</SelectItem>
                              <SelectItem value="Other">Other</SelectItem>
                            </SelectContent>
                          </Select>
                          {form.formState.errors.gender && <p className="text-xs text-red-500">{form.formState.errors.gender.message}</p>}
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor="bloodGroup">Blood Group</Label>
                          <Select onValueChange={(v) => form.setValue("bloodGroup", v)} defaultValue={form.getValues("bloodGroup")}>
                            <SelectTrigger>
                              <SelectValue placeholder="Select Blood Group" />
                            </SelectTrigger>
                            <SelectContent>
                              {["A+", "A-", "B+", "B-", "AB+", "AB-", "O+", "O-"].map(bg => (
                                <SelectItem key={bg} value={bg}>{bg}</SelectItem>
                              ))}
                            </SelectContent>
                          </Select>
                          {form.formState.errors.bloodGroup && <p className="text-xs text-red-500">{form.formState.errors.bloodGroup.message}</p>}
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor="religion">Religion</Label>
                          <Input id="religion" {...form.register("religion")} placeholder="e.g. Hindu" />
                          {form.formState.errors.religion && <p className="text-xs text-red-500">{form.formState.errors.religion.message}</p>}
                        </div>
                      </div>
                    </div>
                  </div>
                )}

                {step === 2 && (
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <Label htmlFor="studentId">Student ID / Roll No.</Label>
                      <Input id="studentId" {...form.register("studentId")} placeholder="e.g. STU2026001" />
                      {form.formState.errors.studentId && <p className="text-xs text-red-500">{form.formState.errors.studentId.message}</p>}
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="grade">Grade / Class</Label>
                      <Input id="grade" {...form.register("grade")} placeholder="e.g. 10th" />
                      {form.formState.errors.grade && <p className="text-xs text-red-500">{form.formState.errors.grade.message}</p>}
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="section">Section</Label>
                      <Input id="section" {...form.register("section")} placeholder="e.g. A" />
                      {form.formState.errors.section && <p className="text-xs text-red-500">{form.formState.errors.section.message}</p>}
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="admissionDate">Admission Date</Label>
                      <Input id="admissionDate" type="date" {...form.register("admissionDate")} />
                      {form.formState.errors.admissionDate && <p className="text-xs text-red-500">{form.formState.errors.admissionDate.message}</p>}
                    </div>
                    <div className="md:col-span-2 space-y-2">
                      <Label htmlFor="previousSchool">Previous School (Optional)</Label>
                      <Input id="previousSchool" {...form.register("previousSchool")} placeholder="e.g. St. Mary's High School" />
                    </div>
                  </div>
                )}

                {step === 3 && (
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="md:col-span-2 space-y-2">
                      <Label htmlFor="address">Residential Address</Label>
                      <Textarea id="address" {...form.register("address")} placeholder="Full address..." />
                      {form.formState.errors.address && <p className="text-xs text-red-500">{form.formState.errors.address.message}</p>}
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="city">City</Label>
                      <Input id="city" {...form.register("city")} />
                      {form.formState.errors.city && <p className="text-xs text-red-500">{form.formState.errors.city.message}</p>}
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="state">State</Label>
                      <Input id="state" {...form.register("state")} />
                      {form.formState.errors.state && <p className="text-xs text-red-500">{form.formState.errors.state.message}</p>}
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="zipCode">Zip Code</Label>
                      <Input id="zipCode" {...form.register("zipCode")} />
                      {form.formState.errors.zipCode && <p className="text-xs text-red-500">{form.formState.errors.zipCode.message}</p>}
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="phone">Phone Number</Label>
                      <Input id="phone" {...form.register("phone")} placeholder="+91 98765 43210" />
                      {form.formState.errors.phone && <p className="text-xs text-red-500">{form.formState.errors.phone.message}</p>}
                    </div>
                    <div className="md:col-span-2 space-y-2">
                      <Label htmlFor="email">Email Address (Optional)</Label>
                      <Input id="email" type="email" {...form.register("email")} placeholder="student@example.com" />
                      {form.formState.errors.email && <p className="text-xs text-red-500">{form.formState.errors.email.message}</p>}
                    </div>
                  </div>
                )}

                {step === 4 && (
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <Label htmlFor="guardianName">Guardian Name</Label>
                      <Input id="guardianName" {...form.register("guardianName")} />
                      {form.formState.errors.guardianName && <p className="text-xs text-red-500">{form.formState.errors.guardianName.message}</p>}
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="guardianRelation">Relation to Student</Label>
                      <Select onValueChange={(v) => form.setValue("guardianRelation", v)} defaultValue={form.getValues("guardianRelation")}>
                        <SelectTrigger>
                          <SelectValue placeholder="Select Relation" />
                        </SelectTrigger>
                        <SelectContent>
                          {["Father", "Mother", "Brother", "Sister", "Grandparent", "Other"].map(r => (
                            <SelectItem key={r} value={r}>{r}</SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                      {form.formState.errors.guardianRelation && <p className="text-xs text-red-500">{form.formState.errors.guardianRelation.message}</p>}
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="guardianPhone">Guardian Phone</Label>
                      <Input id="guardianPhone" {...form.register("guardianPhone")} />
                      {form.formState.errors.guardianPhone && <p className="text-xs text-red-500">{form.formState.errors.guardianPhone.message}</p>}
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="guardianOccupation">Occupation</Label>
                      <Input id="guardianOccupation" {...form.register("guardianOccupation")} />
                      {form.formState.errors.guardianOccupation && <p className="text-xs text-red-500">{form.formState.errors.guardianOccupation.message}</p>}
                    </div>
                  </div>
                )}

                {step === 5 && (
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="md:col-span-2 space-y-2">
                      <Label htmlFor="allergies">Allergies (If any)</Label>
                      <Input id="allergies" {...form.register("allergies")} placeholder="e.g. Peanuts, Penicillin" />
                    </div>
                    <div className="md:col-span-2 space-y-2">
                      <Label htmlFor="medicalConditions">Medical Conditions (If any)</Label>
                      <Textarea id="medicalConditions" {...form.register("medicalConditions")} placeholder="e.g. Asthma, Diabetes" />
                    </div>
                    <Separator className="md:col-span-2 my-2" />
                    <div className="md:col-span-2">
                      <h4 className="font-semibold text-slate-900 mb-4">Emergency Contact</h4>
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="emergencyContactName">Contact Name</Label>
                      <Input id="emergencyContactName" {...form.register("emergencyContactName")} />
                      {form.formState.errors.emergencyContactName && <p className="text-xs text-red-500">{form.formState.errors.emergencyContactName.message}</p>}
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="emergencyContactPhone">Contact Phone</Label>
                      <Input id="emergencyContactPhone" {...form.register("emergencyContactPhone")} />
                      {form.formState.errors.emergencyContactPhone && <p className="text-xs text-red-500">{form.formState.errors.emergencyContactPhone.message}</p>}
                    </div>
                  </div>
                )}
              </motion.div>
            </AnimatePresence>
          </CardContent>
          <CardHeader className="flex flex-row justify-between items-center border-t border-slate-100 mt-6">
            <Button 
              type="button" 
              variant="outline" 
              onClick={prevStep} 
              disabled={step === 1}
            >
              <ChevronLeft className="w-4 h-4 mr-2" /> Previous
            </Button>
            
            {step < 5 ? (
              <Button type="button" onClick={nextStep}>
                Next Step <ChevronRight className="w-4 h-4 ml-2" />
              </Button>
            ) : (
              <Button type="submit" className="bg-green-600 hover:bg-green-700">
                Generate Biodata Sheet <Check className="w-4 h-4 ml-2" />
              </Button>
            )}
          </CardHeader>
        </form>
      </Card>
    </div>
  );
}
