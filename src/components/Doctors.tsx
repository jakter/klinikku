import React, { useState } from "react";
import { Search, GraduationCap, Briefcase, Calendar, FileCheck, SearchCode, CalendarPlus } from "lucide-react";
import { Doctor } from "../types";
import { doctorsData } from "../data/doctors";

interface DoctorsProps {
  onSelectDoctorForBooking: (doctorName: string, specialty: string) => void;
}

export const Doctors: React.FC<DoctorsProps> = ({ onSelectDoctorForBooking }) => {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedSpecialty, setSelectedSpecialty] = useState("Semua");

  const specialties = [
    { label: "Semua Spesialis", id: "Semua" },
    { label: "Poli Anak", id: "Anak" },
    { label: "Poli Gigi", id: "Gigi" },
    { label: "Penyakit Dalam", id: "Internal" },
    { label: "Kandungan", id: "Kandungan" },
  ];

  const filteredDoctors = doctorsData.filter((doctor) => {
    // Search query matching
    const matchesSearch = doctor.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          doctor.specialty.toLowerCase().includes(searchQuery.toLowerCase());

    // Specialty category matching
    if (selectedSpecialty === "Semua") return matchesSearch;
    if (selectedSpecialty === "Anak") return matchesSearch && doctor.specialty.includes("Anak");
    if (selectedSpecialty === "Gigi") return matchesSearch && doctor.specialty.includes("Gigi");
    if (selectedSpecialty === "Internal") return matchesSearch && doctor.specialty.includes("Dalam");
    if (selectedSpecialty === "Kandungan") return matchesSearch && doctor.specialty.includes("Kebidanan");

    return matchesSearch;
  });

  return (
    <div className="max-w-7xl mx-auto px-4 py-12 animate-fade-in">
      {/* Title Header */}
      <div className="text-center mb-12">
        <span className="text-xs font-bold text-brand-600 tracking-widest uppercase block mb-1">Tim Medis Terkualifikasi</span>
        <h1 className="text-3xl md:text-5xl font-extrabold text-slate-800 tracking-tight leading-none mb-4">
          Dokter Spesialis Pilihan Kami
        </h1>
        <p className="text-slate-500 max-w-2xl mx-auto text-sm md:text-base">
          Temukan tim dokter spesialis ramah, kredibel, dan bersertifikasi STR resmi 
          yang siap mendengarkan serta memberikan saran terapi medis terbaik untuk Anda.
        </p>
      </div>

      {/* Filter and Search Bar Row */}
      <div className="bg-white p-4 rounded-2xl border border-slate-100 flex flex-col md:flex-row gap-4 items-center justify-between mb-12 shadow-xs">
        {/* Specialty Tabs */}
        <div className="flex flex-wrap gap-1 w-full md:w-auto">
          {specialties.map((spec) => (
            <button
              key={spec.id}
              onClick={() => setSelectedSpecialty(spec.id)}
              className={`px-4 py-2 text-xs md:text-sm font-semibold rounded-lg transition-all cursor-pointer ${
                selectedSpecialty === spec.id
                  ? "bg-brand-500 text-white shadow-sm"
                  : "bg-slate-50 hover:bg-slate-100 text-slate-600"
              }`}
            >
              {spec.label}
            </button>
          ))}
        </div>

        {/* Search Bar Input */}
        <div className="relative w-full md:w-80">
          <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4.5 h-4.5 text-slate-400" />
          <input
            type="text"
            placeholder="Cari nama dokter atau poli..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-10 pr-4 py-2 border border-slate-200 rounded-xl text-xs md:text-sm bg-slate-50/50 focus:bg-white focus:outline-none focus:ring-1 focus:ring-brand-500"
          />
        </div>
      </div>

      {/* Doctors Grid */}
      {filteredDoctors.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {filteredDoctors.map((doc) => (
            <div
              key={doc.id}
              className="bg-white rounded-2xl border border-slate-100 p-5 flex flex-col md:flex-row gap-6 shadow-xs hover:shadow-md hover:border-brand-100 transition-all group"
            >
              {/* Doctor Avatar column */}
              <div className="w-full md:w-44 shrink-0 relative">
                <img
                  src={doc.avatar}
                  alt={doc.name}
                  className="w-full h-48 md:h-52 object-cover rounded-xl shadow-inner border border-slate-50"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute top-3 left-3 bg-white/90 backdrop-blur-xs text-[10px] text-brand-700 font-extrabold px-2.5 py-1 rounded-md shadow-xs flex items-center gap-1">
                  <FileCheck className="w-3.5 h-3.5 text-emerald-500" />
                  RESPONSIF
                </div>
              </div>

              {/* Doctor details information */}
              <div className="flex flex-col justify-between flex-1 text-left">
                <div>
                  <h3 className="text-lg font-extrabold text-slate-800 leading-snug">
                    {doc.name}
                  </h3>
                  <span className="text-xs font-bold text-brand-600 bg-brand-50 border border-brand-100 px-3 py-1 rounded-full inline-block mt-1">
                    {doc.specialty}
                  </span>

                  <div className="mt-5 flex flex-col gap-2.5 text-xs text-slate-500">
                    <div className="flex items-start gap-2.5">
                      <GraduationCap className="w-4.5 h-4.5 text-slate-400 shrink-0 mt-0.5" />
                      <span>
                        <strong className="text-slate-700 font-bold block">Almamater:</strong> 
                        {doc.education}
                      </span>
                    </div>

                    <div className="flex items-start gap-2.5">
                      <Briefcase className="w-4.5 h-4.5 text-slate-400 shrink-0 mt-0.5" />
                      <span>
                        <strong className="text-slate-700 font-bold block">Riwayat Mengajar & Klinis:</strong>
                        {doc.experience}
                      </span>
                    </div>

                    <div className="flex items-start gap-2.5">
                      <Calendar className="w-4.5 h-4.5 text-slate-400 shrink-0 mt-0.5" />
                      <span>
                        <strong className="text-slate-700 font-bold block">Jadwal Praktek:</strong>
                        <span className="text-emerald-700 font-semibold">{doc.schedule}</span>
                      </span>
                    </div>
                  </div>
                </div>

                {/* Card CTA Footer */}
                <div className="mt-6 pt-4 border-t border-slate-50 flex flex-col sm:flex-row items-center justify-between gap-3">
                  <span className="text-[10px] font-mono text-slate-400 font-semibold">
                    STR ID: {doc.strNumber}
                  </span>
                  
                  <button
                    onClick={() => onSelectDoctorForBooking(doc.name, doc.specialty)}
                    className="w-full sm:w-auto bg-brand-600 hover:bg-brand-700 active:scale-[0.98] text-white px-5 py-2.5 rounded-xl text-xs font-extrabold shadow-sm transition-all flex items-center justify-center gap-1.5 cursor-pointer"
                  >
                    <CalendarPlus className="w-4 h-4" />
                    Buat Janji Temu
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="text-center bg-slate-50 border border-dashed border-slate-200 rounded-2xl py-12 px-4 max-w-md mx-auto">
          <Search className="w-8 h-8 text-slate-300 mx-auto mb-3" />
          <h3 className="font-bold text-slate-700">Dokter tidak ditemukan</h3>
          <p className="text-xs text-slate-500 mt-1">
            Gunakan kata kunci pencarian yang berbeda atau reset filter kategori poli di atas.
          </p>
        </div>
      )}
    </div>
  );
};
