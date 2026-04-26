export type VitalLevel = "Higher than Average" | "Lower than Average" | "Normal";

export interface VitalReading {
  value: number;
  levels: VitalLevel;
}

export interface BloodPressureEntry {
  systolic: VitalReading;
  diastolic: VitalReading;
}

export interface DiagnosisHistoryEntry {
  month: string;
  year: number;
  blood_pressure: BloodPressureEntry;
  heart_rate: VitalReading;
  respiratory_rate: VitalReading;
  temperature: VitalReading;
}

export interface DiagnosticItem {
  name: string;
  description: string;
  status: string;
}

export interface Patient {
  name: string;
  gender: string;
  age: number;
  profile_picture: string;
  date_of_birth: string;
  phone_number: string;
  emergency_contact: string;
  insurance_type: string;
  diagnosis_history: DiagnosisHistoryEntry[];
  diagnostic_list: DiagnosticItem[];
  lab_results: string[];
}
