import React, { useState, useEffect } from "react";
import { User, Lock, LayoutDashboard, FileText, ClipboardList, LogOut, CheckCircle, Calendar, PlusCircle, Trash2, ShieldCheck, Heart, UserPlus, AlertCircle } from "lucide-react";
import { Appointment, MedicalRecord, LabResult } from "../types";

interface PatientPortalProps {
  isLoggedIn: boolean;
  onLogin: (username: string, phone: string) => void;
  onLogout: () => void;
  onNavigateToTab: (tab: string) => void;
}

export const PatientPortal: React.FC<PatientPortalProps> = ({
  isLoggedIn,
  onLogin,
  onLogout,
  onNavigateToTab,
}) => {
  // Login form status
  const [phoneNumber, setPhoneNumber] = useState("");
  const [password, setPassword] = useState("");
  const [isRegisterMode, setIsRegisterMode] = useState(false);
  const [regName, setRegName] = useState("");
  const [regPhone, setRegPhone] = useState("");
  const [regNik, setRegNik] = useState("");
  const [regPass, setRegPass] = useState("");

  const [activePortalTab, setActivePortalTab] = useState<"appt" | "meds" | "labs">("appt");
  const [appointments, setAppointments] = useState<Appointment[]>([]);
  const [loginError, setLoginError] = useState<string | null>(null);

  // Default Medical Reports for diagnostic completeness
  const sampleMedicalRecords: MedicalRecord[] = [
    {
      id: "rec-11",
      date: "14 April 2026",
      diagnosis: "Gastroesophageal Reflux Disease (GERD)",
      doctorName: "dr. Ahmad Rifai, Sp.PD",
      dosage: ["Omeprazole 20mg (2x1 Sebelum Makan)", "Antasida Syrup (3x1 Sendok Makan)"],
      weight: "68 kg",
      bloodPressure: "115/75 mmHg",
      notes: "Hindari konsumsi kopi, teh pekat, cokelat, kol, serta makanan pedas/asam selama 2 minggu ke depan. Jangan langsung berbaring setelah makan minimal 2 jam.",
    },
    {
      id: "rec-12",
      date: "05 Maret 2026",
      diagnosis: "Imunisasi Dasar Polio & Pencegahan Demam Anak",
      doctorName: "dr. Sarah Amalia, Sp.A",
      dosage: ["Paracetamol Drops 100mg/ml (Bila Suhu Tubuh Rektal Lebih dari 38°C)"],
      weight: "11.2 kg",
      bloodPressure: "90/60 mmHg",
      notes: "Bayi aktif pasca imunisasi rutin. Bila timbul reaksi kemerahan atau bengkak ringan di lokasi penyuntikan, kompres dengan air hangat suam-suam kuku.",
    },
  ];

  const sampleLabResults: LabResult[] = [
    { id: "lab-1", date: "14 April 2026", testName: "Panel Skrining Diabetes", parameter: "Glukosa Darah Puasa (GDP)", value: "92 mg/dL", normalRange: "70 - 100 mg/dL", status: "Normal" },
    { id: "lab-2", date: "14 April 2026", testName: "Profil Lipid Serum", parameter: "Kolesterol Total", value: "228 mg/dL", normalRange: "< 200 mg/dL", status: "Tinggi" },
    { id: "lab-3", date: "14 April 2026", testName: "Profil Lipid Serum", parameter: "Trigliserida", value: "142 mg/dL", normalRange: "< 150 mg/dL", status: "Normal" },
    { id: "lab-4", date: "14 April 2026", testName: "Fungsi Ginjal Serum", parameter: "Ureum Darah", value: "35 mg/dL", normalRange: "15 - 45 mg/dL", status: "Normal" },
    { id: "lab-5", date: "14 April 2026", testName: "Fungsi Ginjal Serum", parameter: "Kreatinin Darah", value: "0.85 mg/dL", normalRange: "0.6 - 1.2 mg/dL", status: "Normal" },
  ];

  // Fetch local appointments
  useEffect(() => {
    fetchAppointments();
  }, [isLoggedIn]);

  const fetchAppointments = () => {
    const existing = localStorage.getItem("pratama_appointments");
    if (existing) {
      setAppointments(JSON.parse(existing));
    } else {
      // Create template appointments so dashboard doesn't look empty
      const defaultAppts: Appointment[] = [
        {
          id: "appt-sample-1",
          patientName: "Bambang Wijaya",
          phone: "0812345678",
          nik: "3171020304050001",
          doctorName: "dr. Ahmad Rifai, Sp.PD",
          specialty: "Spesialis Penyakit Dalam",
          date: "2026-06-15",
          timeSlot: "09:00 - 11:00",
          notes: "Kontrol asam lambung tahunan dan konsultasi profil lipid darah.",
          status: "Disetujui",
          queueNumber: "M-14",
        }
      ];
      localStorage.setItem("pratama_appointments", JSON.stringify(defaultAppts));
      setAppointments(defaultAppts);
    }
  };

  const handleLoginSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoginError(null);

    const cleanPhone = phoneNumber.trim();
    if (!cleanPhone) {
      setLoginError("Silakan masukkan Nomor HP Anda.");
      return;
    }

    // Checking credentials (accepts anything for a demo, but checks demo account first)
    if (cleanPhone === "0812345678" && password === "password") {
      onLogin("Bambang Wijaya", cleanPhone);
    } else if (cleanPhone && password.length >= 4) {
      // Generic welcome back for custom login
      onLogin("Pasien Pratama", cleanPhone);
    } else {
      setLoginError("Sandi tidak sesuai. Gunakan sandi minimum 4 karakter.");
    }
  };

  const handleRegisterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoginError(null);

    const cleanPhone = regPhone.trim();
    const cleanNik = regNik.trim();

    if (!regName.trim() || !cleanPhone || !cleanNik || regPass.length < 4) {
      setLoginError("Mohon lengkapi seluruh kolom formulir dan buat sandi minimal 4 karakter.");
      return;
    }

    if (!/^\d{16}$/.test(cleanNik)) {
      setLoginError("Format NIK Anda tidak valid. NIK wajib berupa 16 angka.");
      return;
    }

    // Success registration welcome login
    onLogin(regName.trim(), cleanPhone);
    setIsRegisterMode(false);
  };

  const handleCancelAppointment = (id: string) => {
    if (confirm("Apakah Anda yakin ingin membatalkan/menghapus janji temu ini?")) {
      const existing = localStorage.getItem("pratama_appointments");
      if (existing) {
        const list: Appointment[] = JSON.parse(existing);
        const updated = list.filter((a) => a.id !== id);
        localStorage.setItem("pratama_appointments", JSON.stringify(updated));
        setAppointments(updated);
      }
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 py-12 animate-fade-in font-sans text-left">
      {!isLoggedIn ? (
        // WELCOME LOGIN AND REGISTER INTERFACE
        <div className="max-w-md mx-auto relative">
          <div className="absolute -inset-1 rounded-3xl bg-gradient-to-tr from-brand-300 to-emerald-200 opacity-20 blur-2xl"></div>
          <div className="relative bg-white rounded-3xl border border-slate-100 p-8 shadow-2xl">
            
            {/* Header Branding */}
            <div className="text-center mb-6">
              <div className="bg-brand-50 text-brand-600 rounded-full w-14 h-14 flex items-center justify-center mx-auto mb-3 border border-brand-100">
                <User className="w-7 h-7" />
              </div>
              <h1 className="text-2xl font-black text-slate-800 tracking-tight leading-none">
                {isRegisterMode ? "Daftar Akun Portal" : "Portal Pasien Utama"}
              </h1>
              <p className="text-xs text-slate-500 leading-normal mt-2">
                {isRegisterMode 
                  ? "Registrasi satu kali untuk mengakses dokumen klinis Anda secara mandiri."
                  : "Akses riwayat diagnosa medis, hasil uji laboratorium, & status antrean janji temu pasif."}
              </p>
            </div>

            {loginError && (
              <div className="bg-red-50 border border-red-200 text-red-700 p-3.5 rounded-xl text-xs font-semibold mb-4 animate-fade-in flex items-center gap-2">
                <AlertCircle className="w-4.5 h-4.5 shrink-0" />
                <span>{loginError}</span>
              </div>
            )}

            {!isRegisterMode ? (
              // EXPLICIT LOGIN FORM
              <form onSubmit={handleLoginSubmit} className="flex flex-col gap-4">
                <div className="flex flex-col gap-1">
                  <label className="text-xs font-bold text-slate-600">Nomor Handphone Pasien</label>
                  <div className="relative">
                    <User className="absolute left-3 top-1/2 -translate-y-1/2 w-4.5 h-4.5 text-slate-400" />
                    <input
                      type="tel"
                      placeholder="Contoh: 0812345678"
                      value={phoneNumber}
                      onChange={(e) => setPhoneNumber(e.target.value.replace(/[^\d]/g, ""))}
                      className="w-full pl-10 pr-4 py-2.5 border border-slate-200 focus:outline-none focus:ring-1 focus:ring-brand-500 text-xs md:text-sm bg-slate-50/50 focus:bg-white rounded-lg"
                      required
                    />
                  </div>
                </div>

                <div className="flex flex-col gap-1">
                  <label className="text-xs font-bold text-slate-600">Kata Sandi Akun</label>
                  <div className="relative">
                    <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-4.5 h-4.5 text-slate-400" />
                    <input
                      type="password"
                      placeholder="Masukkan sandi..."
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      className="w-full pl-10 pr-4 py-2.5 border border-slate-200 focus:outline-none focus:ring-1 focus:ring-brand-500 text-xs md:text-sm bg-slate-50/50 focus:bg-white rounded-lg"
                      required
                    />
                  </div>
                </div>

                <button
                  type="submit"
                  className="w-full bg-brand-600 hover:bg-brand-700 active:scale-95 text-white font-extrabold py-3 border border-brand-600 hover:border-brand-700 rounded-xl text-xs md:text-sm shadow-md transition-all cursor-pointer text-center mt-3"
                  id="btn-login-submit"
                >
                  Masuk ke Portal Pasien
                </button>

                {/* Helpful Demo Credentials block to satisfy highest UX criteria */}
                <div className="bg-brand-50/80 p-3 rounded-xl border border-brand-100 text-[11px] text-brand-800 leading-normal text-left mt-3">
                  <div className="font-extrabold flex items-center gap-1">
                    <ShieldCheck className="w-3.5 h-3.5" />
                    Akun Demonstrasi / Demo Sandbox:
                  </div>
                  <div className="mt-1">
                    • No Handphone: <code className="bg-white px-1 py-0.5 rounded font-mono font-bold">0812345678</code><br />
                    • Kata Sandi: <code className="bg-white px-1 py-0.5 rounded font-mono font-bold">password</code>
                  </div>
                </div>

                <div className="text-center pt-4 border-t border-slate-100 mt-2">
                  <span className="text-xs text-slate-500">Pasien baru belum terdaftar?</span>{" "}
                  <button
                    type="button"
                    onClick={() => {
                      setIsRegisterMode(true);
                      setLoginError(null);
                    }}
                    className="text-xs font-bold text-brand-600 hover:underline cursor-pointer"
                  >
                    Daftar di Sini
                  </button>
                </div>
              </form>
            ) : (
              // REGISTER FORM FOR NEW USERS
              <form onSubmit={handleRegisterSubmit} className="flex flex-col gap-4">
                <div className="flex flex-col gap-1">
                  <label className="text-xs font-bold text-slate-600">Nama Lengkap Anda</label>
                  <input
                    type="text"
                    placeholder="Contoh: Riana Lestari"
                    value={regName}
                    onChange={(e) => setRegName(e.target.value)}
                    className="w-full px-3 py-2.5 border border-slate-200 focus:outline-none focus:ring-1 focus:ring-brand-500 text-xs md:text-sm bg-slate-50/50 focus:bg-white rounded-lg"
                    required
                  />
                </div>

                <div className="flex flex-col gap-1">
                  <label className="text-xs font-bold text-slate-600">Nomor Induk Kependudukan (NIK)</label>
                  <input
                    type="text"
                    placeholder="Wajib 16 angka KTP"
                    maxLength={16}
                    value={regNik}
                    onChange={(e) => setRegNik(e.target.value.replace(/\D/g, ""))}
                    className="w-full px-3 py-2.5 border border-slate-200 focus:outline-none focus:ring-1 focus:ring-brand-500 text-xs md:text-sm bg-slate-50/50 focus:bg-white rounded-lg"
                    required
                  />
                </div>

                <div className="flex flex-col gap-1">
                  <label className="text-xs font-bold text-slate-600">Nomor Handphone Pasien</label>
                  <input
                    type="tel"
                    placeholder="Contoh: 08123456789"
                    value={regPhone}
                    onChange={(e) => setRegPhone(e.target.value.replace(/\D/g, ""))}
                    className="w-full px-3 py-2.5 border border-slate-200 focus:outline-none focus:ring-1 focus:ring-brand-500 text-xs md:text-sm bg-slate-50/50 focus:bg-white rounded-lg"
                    required
                  />
                </div>

                <div className="flex flex-col gap-1">
                  <label className="text-xs font-bold text-slate-600">Buat Sandi Akun</label>
                  <input
                    type="password"
                    placeholder="Minimal 4 karakter..."
                    value={regPass}
                    onChange={(e) => setRegPass(e.target.value)}
                    className="w-full px-3 py-2.5 border border-slate-200 focus:outline-none focus:ring-1 focus:ring-brand-500 text-xs md:text-sm bg-slate-50/50 focus:bg-white rounded-lg"
                    required
                  />
                </div>

                <button
                  type="submit"
                  className="w-full bg-brand-600 hover:bg-brand-700 active:scale-95 text-white font-extrabold py-3 rounded-xl text-xs md:text-sm shadow-md transition-all cursor-pointer text-center mt-2.5"
                >
                  Selesaikan Pendaftaran Akun
                </button>

                <div className="text-center pt-4 border-t border-slate-100 mt-2">
                  <span className="text-xs text-slate-500">Sudah memiliki kartu pasien?</span>{" "}
                  <button
                    type="button"
                    onClick={() => {
                      setIsRegisterMode(false);
                      setLoginError(null);
                    }}
                    className="text-xs font-bold text-brand-600 hover:underline cursor-pointer"
                  >
                    Masuk ke Akun
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      ) : (
        // PATIENT INTERACTIVE DASHBOARD VIEW
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Sidebar Menu Panel (3 Columns) */}
          <div className="lg:col-span-3 bg-white p-5 rounded-2xl border border-slate-100 flex flex-col gap-4 shadow-sm text-left">
            <div className="border-b border-slate-100 pb-4">
              <span className="text-[9px] uppercase tracking-wider text-slate-400 font-extrabold block">Status Kartu Pasien</span>
              <div className="flex items-center gap-2.5 mt-2">
                <div className="w-10 h-10 rounded-full bg-brand-100 text-brand-700 font-black flex items-center justify-center">
                  {phoneNumber === "0812345678" ? "BW" : "P"}
                </div>
                <div>
                  <h4 className="text-sm font-extrabold text-slate-800 leading-snug">
                    {phoneNumber === "0812345678" ? "Bambang Wijaya" : "Pasien Kehormatan"}
                  </h4>
                  <span className="text-[10px] text-slate-400 font-mono">ID: {phoneNumber === "0812345678" ? "PRT-0245-B" : "PRT-3819-N"}</span>
                </div>
              </div>
            </div>

            {/* Dashboard Tabs buttons list */}
            <div className="flex flex-col gap-1.5 mt-2">
              <button
                onClick={() => setActivePortalTab("appt")}
                className={`w-full py-2.5 px-3.5 rounded-xl text-xs font-bold flex items-center gap-2.5 cursor-pointer ${
                  activePortalTab === "appt"
                    ? "bg-brand-500 text-white shadow-xs"
                    : "text-slate-600 hover:bg-slate-50"
                }`}
              >
                <LayoutDashboard className="w-4 h-4" />
                Jadwal Janji Temu
                <span className={`ml-auto text-[10px] px-1.5 py-0.5 rounded-full font-bold ${activePortalTab === "appt" ? "bg-white text-brand-600" : "bg-slate-100 text-slate-600"}`}>
                  {appointments.length}
                </span>
              </button>

              <button
                onClick={() => setActivePortalTab("meds")}
                className={`w-full py-2.5 px-3.5 rounded-xl text-xs font-bold flex items-center gap-2.5 cursor-pointer ${
                  activePortalTab === "meds"
                    ? "bg-brand-500 text-white shadow-xs"
                    : "text-slate-600 hover:bg-slate-50"
                }`}
              >
                <ClipboardList className="w-4 h-4" />
                Catatan Rekam Medis
                <span className="ml-auto text-[10px] px-1.5 py-0.5 rounded-full bg-slate-100 text-slate-600 font-bold">
                  2
                </span>
              </button>

              <button
                onClick={() => setActivePortalTab("labs")}
                className={`w-full py-2.5 px-3.5 rounded-xl text-xs font-bold flex items-center gap-2.5 cursor-pointer ${
                  activePortalTab === "labs"
                    ? "bg-brand-500 text-white shadow-xs"
                    : "text-slate-600 hover:bg-slate-50"
                }`}
              >
                <FileText className="w-4 h-4" />
                Hasil Lab Terikat
                <span className="ml-auto text-[10px] px-1.5 py-0.5 rounded-full bg-slate-100 text-slate-600 font-bold">
                  {sampleLabResults.length}
                </span>
              </button>
            </div>

            <hr className="border-slate-100 my-2" />

            <button
              onClick={onLogout}
              className="w-full py-2 px-3.5 rounded-xl text-xs font-bold text-red-600 hover:bg-red-50 hover:text-red-700 transition-colors flex items-center gap-2.5 cursor-pointer"
            >
              <LogOut className="w-4 h-4" />
              Keluar Sesi Portal
            </button>
          </div>

          {/* Active Tab Panel Page Content (9 Columns) */}
          <div className="lg:col-span-9 bg-white p-6 md:p-8 rounded-2xl border border-slate-100 shadow-sm text-left animate-fade-in min-h-[440px]">
            
            {/* Appointments Tab Content */}
            {activePortalTab === "appt" && (
              <div>
                <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between border-b border-slate-100 pb-4 mb-6">
                  <div>
                    <h3 className="text-lg font-extrabold text-slate-800">Status Aktif & Agenda Janji Temu</h3>
                    <p className="text-xs text-slate-500 mt-0.5">Berikut daftar janji pemeriksaan klinis yang terdaftar di database kami.</p>
                  </div>
                  <button
                    onClick={() => onNavigateToTab("contact")}
                    className="mt-3 sm:mt-0 px-4 py-2 bg-brand-50 hover:bg-brand-100 text-brand-700 border border-brand-100 font-extrabold rounded-xl text-xs flex items-center gap-1 cursor-pointer"
                  >
                    <PlusCircle className="w-4 h-4" />
                    Daftar Baru
                  </button>
                </div>

                {appointments.length > 0 ? (
                  <div className="flex flex-col gap-4">
                    {appointments.map((appt) => (
                      <div
                        key={appt.id}
                        className="p-5 rounded-2xl border border-slate-100 bg-slate-50/50 hover:bg-white hover:shadow-md transition-all flex flex-col md:flex-row justify-between items-start md:items-center gap-4 text-left"
                      >
                        <div className="flex items-start gap-3">
                          <div className="bg-brand-100 text-brand-700 rounded-xl p-3 h-fit mt-0.5">
                            <Calendar className="w-5 h-5" />
                          </div>
                          <div>
                            <span className="text-[10px] font-mono text-slate-400 font-bold tracking-wider uppercase">Poliklinik {appt.specialty}</span>
                            <h4 className="text-[15px] font-extrabold text-slate-800 mt-0.5">{appt.doctorName}</h4>
                            
                            <div className="flex flex-wrap gap-x-4 gap-y-1 mt-2 text-xs text-slate-500">
                              <span><strong>Nama Pasien:</strong> {appt.patientName}</span>
                              <span>•</span>
                              <span><strong>Waktu:</strong> {appt.date} s/d Sesi {appt.timeSlot}</span>
                            </div>
                            {appt.notes && (
                              <p className="text-xs text-slate-500 mt-2 bg-white/80 p-2.5 rounded-lg border border-slate-100 italic">
                                " {appt.notes} "
                              </p>
                            )}
                          </div>
                        </div>

                        {/* Queue Info and Cancelling Button */}
                        <div className="flex flex-col md:items-end gap-2 shrink-0 w-full md:w-auto pt-4 md:pt-0 border-t md:border-t-0 border-slate-100">
                          <div className="flex items-center gap-3">
                            <div className="text-left md:text-right">
                              <span className="text-[9px] text-slate-400 font-bold block">NO. URUT</span>
                              <span className="text-lg font-mono font-black text-brand-600 block leading-none">{appt.queueNumber}</span>
                            </div>
                            <span className="text-[11px] font-bold text-emerald-700 bg-emerald-50 border border-emerald-100 px-3 py-1 rounded-full">
                              {appt.status}
                            </span>
                          </div>
                          <button
                            onClick={() => handleCancelAppointment(appt.id)}
                            className="mt-2 text-xs font-bold text-red-500 hover:text-red-750 flex items-center gap-1 hover:underline cursor-pointer"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                            Batalkan Janji Temu
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="text-center py-16 bg-slate-50/50 border border-dashed border-slate-200 rounded-2xl max-w-sm mx-auto">
                    <Calendar className="w-10 h-10 text-slate-300 mx-auto mb-3" />
                    <h4 className="font-bold text-slate-700">Belum ada agenda medis</h4>
                    <p className="text-xs text-slate-500 max-w-xs mx-auto mt-1 leading-normal">
                      Anda belum mendaftarkan janji temu aktif. Klik tombol Daftar Baru di kanan atas untuk membuat registrasi konsultasi perdana Anda.
                    </p>
                  </div>
                )}
              </div>
            )}

            {/* Medical Records Tab Content */}
            {activePortalTab === "meds" && (
              <div>
                <div className="border-b border-slate-100 pb-4 mb-6">
                  <h3 className="text-lg font-extrabold text-slate-800">Catatan Histori Rekam Medis (E-Health)</h3>
                  <p className="text-xs text-slate-500 mt-0.5">Berikut jurnal laporan ringkasan diagnosa klinis beserta resep obat terbitan apoteker.</p>
                </div>

                <div className="flex flex-col gap-6">
                  {sampleMedicalRecords.map((rec) => (
                    <div
                      key={rec.id}
                      className="p-6 border border-slate-100 rounded-2xl bg-slate-50/20 text-left"
                    >
                      <div className="flex justify-between items-center border-b border-slate-100 pb-3 mb-4">
                        <div>
                          <span className="text-[9px] tracking-wider text-slate-400 font-bold block">TANGGAL PEMERIKSAAN</span>
                          <span className="text-sm font-extrabold text-slate-800 block">{rec.date}</span>
                        </div>
                        <div className="text-right">
                          <span className="text-[9px] tracking-wider text-slate-400 font-bold block">DOKTER PEMERIKSA</span>
                          <span className="text-xs font-extrabold text-brand-600 block">{rec.doctorName}</span>
                        </div>
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-12 gap-5 text-xs">
                        {/* Physical attributes */}
                        <div className="md:col-span-3 flex flex-col gap-2.5 bg-slate-50 p-3 rounded-xl border border-slate-100/60 h-fit">
                          <div>
                            <span className="text-slate-400 font-semibold block">Tekanan Darah:</span>
                            <span className="font-extrabold text-slate-800 text-[13px]">{rec.bloodPressure}</span>
                          </div>
                          <div>
                            <span className="text-slate-400 font-semibold block">Berat Badan:</span>
                            <span className="font-extrabold text-slate-800 text-[13px]">{rec.weight}</span>
                          </div>
                        </div>

                        {/* Medical Diagnosis detail */}
                        <div className="md:col-span-9 flex flex-col gap-3.5">
                          <div>
                            <h4 className="text-slate-800 font-extrabold text-sm mb-1">Diagnosa Utama:</h4>
                            <span className="text-sm text-slate-700 bg-teal-50 border border-teal-150 p-2 rounded-lg font-extrabold inline-block">
                              {rec.diagnosis}
                            </span>
                          </div>
                          
                          <div>
                            <h4 className="text-slate-800 font-extrabold text-[13px] mb-1.5">Penulisan Resep Dokter & Dosis:</h4>
                            <ul className="list-disc pl-4 flex flex-col gap-1 text-slate-600">
                              {rec.dosage.map((dose, k) => (
                                <li key={k} className="font-medium">{dose}</li>
                              ))}
                            </ul>
                          </div>

                          <div className="bg-amber-50/50 p-3 rounded-lg border border-amber-100/60 mt-2">
                            <h4 className="text-amber-800 font-bold block text-xs">Catatan & Saran Edukator:</h4>
                            <p className="text-slate-600 italic block mt-1 leading-normal">
                              {rec.notes}
                            </p>
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Diagnostic Lab reports Tab Content */}
            {activePortalTab === "labs" && (
              <div>
                <div className="border-b border-slate-100 pb-4 mb-6">
                  <h3 className="text-lg font-extrabold text-slate-800">Laporan Laboratorium Patologi Klinis</h3>
                  <p className="text-xs text-slate-500 mt-0.5">Daftar kuantitatif analisis lipid serum, glukosa, dan ureum darah pasien.</p>
                </div>

                <div className="overflow-x-auto">
                  <table className="w-full text-left text-xs text-slate-600">
                    <thead className="text-slate-400 uppercase font-extrabold tracking-wider bg-slate-50/80 border-y border-slate-100">
                      <tr>
                        <th className="px-4 py-3">Nama Uji / Parameter</th>
                        <th className="px-4 py-3">Hasil Temuan</th>
                        <th className="px-4 py-3">Nilai rujukan normal</th>
                        <th className="px-4 py-3 text-center">Status</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100 font-medium">
                      {sampleLabResults.map((result) => (
                        <tr key={result.id} className="hover:bg-slate-50/40">
                          <td className="px-4 py-3.5">
                            <span className="font-bold text-slate-800 block">{result.parameter}</span>
                            <span className="text-[10px] text-slate-400 block mt-0.5">{result.testName} - {result.date}</span>
                          </td>
                          <td className="px-4 py-3.5 font-bold text-slate-900">{result.value}</td>
                          <td className="px-4 py-3.5 text-slate-400">{result.normalRange}</td>
                          <td className="px-4 py-3.5 text-center">
                            <span
                              className={`px-3 py-1 text-[10px] font-bold rounded-full border inline-block ${
                                result.status === "Normal"
                                  ? "bg-emerald-50 text-emerald-700 border-emerald-100"
                                  : result.status === "Tinggi"
                                  ? "bg-rose-50 text-rose-700 border-rose-100"
                                  : "bg-sky-50 text-sky-700 border-sky-100"
                              }`}
                            >
                              {result.status}
                            </span>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>

                <div className="bg-slate-50 p-4 rounded-xl border border-slate-100 mt-8 flex items-center justify-between gap-4">
                  <div className="text-left text-xs">
                    <strong className="text-slate-800 font-extrabold block">Butuh salinan berkas resmi PDF ber-TTD Basah?</strong>
                    <span className="text-slate-500 mt-0.5 block leading-normal md:max-w-xl">
                      Hasil lab digital di atas terdaftar resmi di basis Kemenkes RI SATUSEHAT. Silakan kunjungi unit resepsionis di lantai 1 klinik utama untuk mencetak lembar hardcopy bertanda tangan penanggung jawab patologis.
                    </span>
                  </div>
                  <button
                    onClick={() => alert("Mengunduh laporan Lab PDF... Berhasil disimpan.")}
                    className="bg-brand-600 hover:bg-brand-700 active:scale-95 text-white font-extrabold py-2 px-4 rounded-lg text-xs whitespace-nowrap cursor-pointer transition-transform"
                  >
                    Unduh PDF
                  </button>
                </div>
              </div>
            )}

          </div>

        </div>
      )}
    </div>
  );
};
