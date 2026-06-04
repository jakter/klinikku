import { Doctor } from "../types";

export const doctorsData: Doctor[] = [
  {
    id: "doc-1",
    name: "dr. Sarah Amalia, Sp.A",
    specialty: "Spesialis Anak (Pediatri)",
    avatar: "https://images.unsplash.com/photo-1594824813573-246434e33963?auto=format&fit=crop&q=80&w=400",
    schedule: "Senin - Kamis, 08:00 - 13:00",
    days: ["Senin", "Selasa", "Rabu", "Kamis"],
    education: "Spesialis Anak - Universitas Indonesia",
    experience: "8 Tahun Pengalaman Klinis",
    strNumber: "STR-31.2.1.100.2.18.045923"
  },
  {
    id: "doc-2",
    name: "drg. Budi Santoso, Sp.KGA",
    specialty: "Dokter Gigi Anak",
    avatar: "https://images.unsplash.com/photo-1622253692010-333f2da6031d?auto=format&fit=crop&q=80&w=400",
    schedule: "Selasa, Kamis, Jumat, 13:00 - 17:00",
    days: ["Selasa", "Kamis", "Jumat"],
    education: "Kedokteran Gigi Anak - Universitas Airlangga",
    experience: "6 Tahun Pengalaman Klinis",
    strNumber: "STR-35.1.2.200.1.20.089412"
  },
  {
    id: "doc-3",
    name: "dr. Ahmad Rifai, Sp.PD",
    specialty: "Spesialis Penyakit Dalam",
    avatar: "https://images.unsplash.com/photo-1537368910025-700350fe46c7?auto=format&fit=crop&q=80&w=400",
    schedule: "Senin, Rabu, Jumat, 09:00 - 15:00",
    days: ["Senin", "Rabu", "Jumat"],
    education: "Spesialis Penyakit Dalam - Universitas Gadjah Mada",
    experience: "12 Tahun Pengalaman Klinis",
    strNumber: "STR-33.1.1.100.3.15.110254"
  },
  {
    id: "doc-4",
    name: "dr. Linda Wijaya, Sp.OG",
    specialty: "Spesialis Kebidanan & Kandungan",
    avatar: "https://images.unsplash.com/photo-1559839734-2b71ea197ec2?auto=format&fit=crop&q=80&w=400",
    schedule: "Senin - Jumat, 15:00 - 19:00",
    days: ["Senin", "Selasa", "Rabu", "Kamis", "Jumat"],
    education: "Spesialis Kebidanan & Kandungan - Universitas Diponegoro",
    experience: "10 Tahun Pengalaman Klinis",
    strNumber: "STR-34.2.1.300.2.17.078921"
  }
];
