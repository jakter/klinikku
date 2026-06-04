import React, { useState, useEffect } from "react";
import { Calendar, Phone, User, FileText, CheckCircle, Clock } from "lucide-react";
import { Appointment } from "../types";
import { doctorsData } from "../data/doctors";

interface AppointmentFormProps {
  initialDoctor?: string;
  initialSpecialty?: string;
  onAppointmentCreated?: (appointment: Appointment) => void;
  onClose?: () => void;
}

export const AppointmentForm: React.FC<AppointmentFormProps> = ({
  initialDoctor = "",
  initialSpecialty = "",
  onAppointmentCreated,
  onClose,
}) => {
  const [patientName, setPatientName] = useState("");
  const [nik, setNik] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [specialty, setSpecialty] = useState(initialSpecialty || "Poli Umum");
  const [doctorName, setDoctorName] = useState(initialDoctor || "");
  const [date, setDate] = useState("");
  const [timeSlot, setTimeSlot] = useState("09:00 - 11:00");
  const [notes, setNotes] = useState("");

  const [isSuccess, setIsSuccess] = useState(false);
  const [createdQueue, setCreatedQueue] = useState<string>("");
  const [validationError, setValidationError] = useState<string | null>(null);

  // Update Doctor list depending on chosen Specialty / Poli
  const polyToDoctorsMap: Record<string, string[]> = {
    "Poli Umum": ["dr. Ahmad Rifai, Sp.PD"],
    "Poli Gigi": ["drg. Budi Santoso, Sp.KGA"],
    "Poli KIA (Ibu & Anak)": ["dr. Sarah Amalia, Sp.A"],
    "Poli Kandungan (Obgyn)": ["dr. Linda Wijaya, Sp.OG"],
  };

  useEffect(() => {
    if (initialDoctor) {
      setDoctorName(initialDoctor);
    } else {
      const candidates = polyToDoctorsMap[specialty] || [];
      if (candidates.length > 0) {
        setDoctorName(candidates[0]);
      } else {
        setDoctorName("dr. Ahmad Rifai, Sp.PD");
      }
    }
  }, [specialty, initialDoctor]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setValidationError(null);

    // Simple NIK validation (16 digits)
    const cleanNik = nik.trim();
    if (!/^\d{16}$/.test(cleanNik)) {
      setValidationError("Nomor NIK harus berupa 16 angka lengkap sesuai KTP Anda.");
      return;
    }

    // Phone validation
    const cleanPhone = phone.trim();
    if (cleanPhone.length < 10) {
      setValidationError("Nomor WhatsApp tidak valid. Masukkan minimal 10 angka.");
      return;
    }

    // Date validation - must not be in past
    const selectedDate = new Date(date);
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    if (selectedDate < today) {
      setValidationError("Tanggal janji temu tidak boleh di masa lalu.");
      return;
    }

    // Generate random Queue index like A-024 / B-102
    let code = "A";
    if (specialty.includes("Gigi")) code = "G";
    else if (specialty.includes("KIA")) code = "K";
    else if (specialty.includes("Kandungan")) code = "O";
    
    const randomNum = Math.floor(Math.random() * 80) + 10;
    const queueNo = `${code}-${randomNum}`;

    // Construct persistent Appointment model
    const newAppointment: Appointment = {
      id: "appt-" + Date.now().toString(),
      patientName: patientName.trim(),
      phone: cleanPhone,
      email: email.trim() || undefined,
      nik: cleanNik,
      doctorName,
      specialty,
      date,
      timeSlot,
      notes: notes.trim() || undefined,
      status: "Menunggu",
      queueNumber: queueNo,
    };

    // Store to localStorage list
    const existing = localStorage.getItem("pratama_appointments");
    let list: Appointment[] = [];
    if (existing) {
      list = JSON.parse(existing);
    }
    list.push(newAppointment);
    localStorage.setItem("pratama_appointments", JSON.stringify(list));

    // Callback activation
    if (onAppointmentCreated) {
      onAppointmentCreated(newAppointment);
    }

    setCreatedQueue(queueNo);
    setIsSuccess(true);
    
    // Auto reset state
    setPatientName("");
    setNik("");
    setPhone("");
    setEmail("");
    setNotes("");
  };

  return (
    <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-xl relative overflow-hidden text-left font-sans">
      <div className="absolute top-0 left-0 right-0 h-1.5 bg-brand-500"></div>
      
      {isSuccess ? (
        <div className="py-8 text-center animate-fade-in">
          <div className="bg-emerald-50 text-emerald-600 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
            <CheckCircle className="w-10 h-10" />
          </div>
          <h3 className="text-xl font-extrabold text-slate-800">Pendaftaran Berhasil!</h3>
          <p className="text-xs text-slate-500 max-w-sm mx-auto mt-2 leading-relaxed">
            Sistem kami telah memproses antrean Anda. Detail pendaftaran & instruksi kedatangan 
            telah otomatis terkirim via WhatsApp Bot ke nomor Anda.
          </p>

          <div className="my-6 bg-slate-50 p-4 rounded-xl border border-slate-100 max-w-xs mx-auto">
            <span className="text-[10px] text-slate-400 font-extrabold tracking-wider block uppercase">Nomor Urut Antrean Anda</span>
            <span className="text-4xl font-black text-brand-600 block my-1">{createdQueue}</span>
            <span className="text-[11px] font-bold text-emerald-700 bg-emerald-50 border border-emerald-100 px-3 py-0.5 rounded-full inline-block">
              Status: Disetujui Otomatis
            </span>
          </div>

          <p className="text-[11px] text-slate-400 leading-relaxed max-w-xs mx-auto">
            Silakan datang 15 menit sebelum sesi Anda untuk melakukan pendaftaran ulang dengan membawa KTP asli.
          </p>

          <div className="flex gap-3 justify-center mt-8">
            <button
              onClick={() => setIsSuccess(false)}
              className="bg-brand-50 hover:bg-brand-100 text-brand-700 font-extrabold py-2 px-5 rounded-xl text-xs transition-colors cursor-pointer"
            >
              Daftar Pasien Baru Lainnya
            </button>
            {onClose && (
              <button
                onClick={onClose}
                className="bg-slate-700 hover:bg-slate-800 text-white font-extrabold py-2 px-5 rounded-xl text-xs transition-colors cursor-pointer"
              >
                Tutup Formulir
              </button>
            )}
          </div>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="flex flex-col gap-4 animate-fade-in" id="form-appointment-raw">
          <div className="border-b border-slate-100 pb-3">
            <h3 className="text-lg font-extrabold text-slate-800">Formulir Janji Temu Digital</h3>
            <p className="text-[11px] text-slate-400 leading-none mt-1">Lengkapi pendaftaran medis dalam 1 menit cepat</p>
          </div>

          {/* Validation Alert */}
          {validationError && (
            <div className="bg-red-50 border border-red-200 text-red-700 p-3 rounded-lg text-xs font-semibold animate-fade-in">
              {validationError}
            </div>
          )}

          {/* NIK Input */}
          <div className="flex flex-col gap-1 text-left">
            <label className="text-xs font-bold text-slate-700 flex items-center gap-1.5">
              <FileText className="w-3.5 h-3.5 text-slate-400" />
              NIK Pasien (Sesuai KTP) <span className="text-red-500">*</span>
            </label>
            <input
              type="text"
              placeholder="Contoh: 317102XXXXXXXXXX"
              maxLength={16}
              value={nik}
              onChange={(e) => setNik(e.target.value.replace(/\D/g, ""))}
              className="w-full py-2 px-3 border border-slate-200 rounded-lg text-xs md:text-sm bg-slate-50/50 focus:bg-white focus:outline-none focus:ring-1 focus:ring-brand-500"
              required
            />
          </div>

          {/* Nama Pasien */}
          <div className="flex flex-col gap-1 text-left">
            <label className="text-xs font-bold text-slate-700 flex items-center gap-1.5">
              <User className="w-3.5 h-3.5 text-slate-400" />
              Nama Lengkap Pasien <span className="text-red-500">*</span>
            </label>
            <input
              type="text"
              placeholder="Contoh: Muhammad Yusuf"
              value={patientName}
              onChange={(e) => setPatientName(e.target.value)}
              className="w-full py-2 px-3 border border-slate-200 rounded-lg text-xs md:text-sm bg-slate-50/50 focus:bg-white focus:outline-none focus:ring-1 focus:ring-brand-500"
              required
            />
          </div>

          {/* Phone and Email Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
            <div className="flex flex-col gap-1 text-left">
              <label className="text-xs font-bold text-slate-700 flex items-center gap-1.5">
                <Phone className="w-3.5 h-3.5 text-slate-400" />
                Nomor WhatsApp <span className="text-red-500">*</span>
              </label>
              <input
                type="tel"
                placeholder="Contoh: 0812345678"
                value={phone}
                onChange={(e) => setPhone(e.target.value.replace(/[^\d+]/g, ""))}
                className="w-full py-2 px-3 border border-slate-200 rounded-lg text-xs md:text-sm bg-slate-50/50 focus:bg-white focus:outline-none focus:ring-1 focus:ring-brand-500"
                required
              />
            </div>
            <div className="flex flex-col gap-1 text-left">
              <label className="text-xs font-bold text-slate-700">Email Utama (Opsional)</label>
              <input
                type="email"
                placeholder="yusuf@email.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full py-2 px-3 border border-slate-200 rounded-lg text-xs md:text-sm bg-slate-50/50 focus:bg-white focus:outline-none focus:ring-1 focus:ring-brand-500"
              />
            </div>
          </div>

          {/* Poliklinik and Doctor selection Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
            <div className="flex flex-col gap-1 text-left">
              <label className="text-xs font-bold text-slate-700">Poliklinik Tujuan</label>
              <select
                value={specialty}
                onChange={(e) => setSpecialty(e.target.value)}
                className="w-full py-2 px-3 border border-slate-200 rounded-lg text-xs bg-slate-50/50 focus:bg-white focus:outline-none focus:ring-1 focus:ring-brand-500 cursor-pointer"
              >
                <option value="Poli Umum">Poliklinik Umum</option>
                <option value="Poli Gigi">Poliklinik Gigi</option>
                <option value="Poli KIA (Ibu & Anak)">Poli KIA (Ibu & Anak)</option>
                <option value="Poli Kandungan (Obgyn)">Poli Kandungan (Obgyn)</option>
              </select>
            </div>
            <div className="flex flex-col gap-1 text-left">
              <label className="text-xs font-bold text-slate-700">Dokter Spesialis</label>
              <select
                value={doctorName}
                onChange={(e) => setDoctorName(e.target.value)}
                className="w-full py-2 px-3 border border-slate-200 rounded-lg text-xs bg-slate-50/50 focus:bg-white focus:outline-none focus:ring-1 focus:ring-brand-500 cursor-pointer animate-fade-in"
              >
                {polyToDoctorsMap[specialty]?.map((doc) => (
                  <option key={doc} value={doc}>
                    {doc}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Appointment Date and TimeSlot selection */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
            <div className="flex flex-col gap-1 text-left">
              <label className="text-xs font-bold text-slate-700 flex items-center gap-1.5">
                <Calendar className="w-3.5 h-3.5 text-slate-400" />
                Sesi Tanggal Kunjungan <span className="text-red-500">*</span>
              </label>
              <input
                type="date"
                value={date}
                onChange={(e) => setDate(e.target.value)}
                className="w-full py-2 px-3 border border-slate-200 rounded-lg text-xs bg-slate-50/50 focus:bg-white focus:outline-none focus:ring-1 focus:ring-brand-500 cursor-pointer"
                required
              />
            </div>
            <div className="flex flex-col gap-1 text-left">
              <label className="text-xs font-bold text-slate-700 flex items-center gap-1.5">
                <Clock className="w-3.5 h-3.5 text-slate-400" />
                Pilih Sesi Jam <span className="text-red-500">*</span>
              </label>
              <select
                value={timeSlot}
                onChange={(e) => setTimeSlot(e.target.value)}
                className="w-full py-2 px-3 border border-slate-200 rounded-lg text-xs bg-slate-50/50 focus:bg-white focus:outline-none focus:ring-1 focus:ring-brand-500 cursor-pointer"
              >
                <option value="08:00 - 10:00">08:00 - 10:00 (Pagi)</option>
                <option value="10:00 - 12:00">10:00 - 12:00 (Siang)</option>
                <option value="13:00 - 15:00">13:00 - 15:00 (Siang)</option>
                <option value="15:00 - 17:00">15:00 - 17:00 (Sore)</option>
                <option value="17:00 - 19:00">17:00 - 19:00 (Malam)</option>
              </select>
            </div>
          </div>

          {/* Notes or Symptoms Description */}
          <div className="flex flex-col gap-1 text-left">
            <label className="text-xs font-bold text-slate-700">Uraian Ringkas Keluhan Medis (Maks. 200 Huruf)</label>
            <textarea
              rows={2}
              maxLength={200}
              placeholder="Contoh: Demam naik turun selama 3 hari, flu parah..."
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              className="w-full py-2 px-3 border border-slate-200 rounded-lg text-xs md:text-sm bg-slate-50/50 focus:bg-white focus:outline-none focus:ring-1 focus:ring-brand-500"
            />
          </div>

          <div className="mt-4 pt-3 border-t border-slate-100 flex flex-col sm:flex-row gap-2.5">
            {onClose && (
              <button
                type="button"
                onClick={onClose}
                className="w-full sm:w-1/3 bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold py-2.5 rounded-xl text-xs transition-colors cursor-pointer"
              >
                Batal
              </button>
            )}
            <button
              type="submit"
              className="w-full bg-brand-600 hover:bg-brand-700 active:scale-95 text-white font-extrabold py-2.5 rounded-xl text-xs shadow-md shadow-brand-100 transition-all cursor-pointer text-center"
            >
              Konfirmasi & Ambil Antrean
            </button>
          </div>
        </form>
      )}
    </div>
  );
};
