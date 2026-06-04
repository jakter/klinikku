export interface Doctor {
  id: string;
  name: string;
  specialty: string;
  avatar: string;
  schedule: string;
  days: string[];
  education: string;
  experience: string;
  strNumber: string; // Surat Tanda Registrasi for Indonesian doctors
}

export interface Article {
  id: string;
  title: string;
  category: "Nutrisi" | "Gigi & Mulut" | "Kesehatan Ibu" | "Gaya Hidup" | "Tips Harian";
  summary: string;
  content: string[];
  author: string;
  authorRole: string;
  authorAvatar: string;
  date: string;
  readTime: string;
  image: string;
  tags: string[];
}

export interface Appointment {
  id: string;
  patientName: string;
  phone: string;
  email?: string;
  nik: string; // Nomor Induk Kependudukan
  doctorName: string;
  specialty: string;
  date: string;
  timeSlot: string;
  notes?: string;
  status: "Menunggu" | "Disetujui" | "Selesai" | "Dibatalkan";
  queueNumber: string;
}

export interface MedicalRecord {
  id: string;
  date: string;
  diagnosis: string;
  doctorName: string;
  dosage: string[];
  weight: string;
  bloodPressure: string;
  notes: string;
}

export interface LabResult {
  id: string;
  date: string;
  testName: string;
  parameter: string;
  value: string;
  normalRange: string;
  status: "Normal" | "Tinggi" | "Rendah";
}
