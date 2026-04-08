export interface StudentBiodata {
  // Personal Information
  firstName: string;
  lastName: string;
  dateOfBirth: string;
  gender: string;
  bloodGroup: string;
  nationality: string;
  religion: string;
  
  // Academic Information
  studentId: string;
  grade: string;
  section: string;
  admissionDate: string;
  previousSchool?: string;
  
  // Contact Information
  address: string;
  city: string;
  state: string;
  zipCode: string;
  phone: string;
  email?: string;
  
  // Guardian Information
  guardianName: string;
  guardianRelation: string;
  guardianPhone: string;
  guardianOccupation: string;
  
  // Medical Information
  allergies?: string;
  medicalConditions?: string;
  emergencyContactName: string;
  emergencyContactPhone: string;
  
  // Photo (Base64 or URL)
  photo?: string;
}
