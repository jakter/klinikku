import { useState, useEffect } from "react";
import { Header } from "./components/Header";
import { Home } from "./components/Home";
import { Services } from "./components/Services";
import { Doctors } from "./components/Doctors";
import { Articles } from "./components/Articles";
import { Contact } from "./components/Contact";
import { PatientPortal } from "./components/PatientPortal";
import { Footer } from "./components/Footer";
import { AppointmentForm } from "./components/AppointmentForm";
import { X, CalendarCheck } from "lucide-react";

export default function App() {
  // Navigation State
  const [activeTab, setActiveTab] = useState<string>("home");
  
  // Floating Booking Modal State
  const [isBookingOpen, setIsBookingOpen] = useState(false);
  const [preselectedDoctor, setPreselectedDoctor] = useState("");
  const [preselectedSpecialty, setPreselectedSpecialty] = useState("");

  // Patient Login State (Persisted in SessionStorage)
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [username, setUsername] = useState<string | null>(null);
  const [phone, setPhone] = useState<string | null>(null);

  // Success Confirmation Popup State for quick user feedback
  const [successBookingMessage, setSuccessBookingMessage] = useState<string | null>(null);

  useEffect(() => {
    // Check if patient is already logged in
    const storedUser = sessionStorage.getItem("pratama_patient_username");
    const storedPhone = sessionStorage.getItem("pratama_patient_phone");
    if (storedUser && storedPhone) {
      setIsLoggedIn(true);
      setUsername(storedUser);
      setPhone(storedPhone);
    }
  }, []);

  const handleLogin = (name: string, phoneNumber: string) => {
    setIsLoggedIn(true);
    setUsername(name);
    setPhone(phoneNumber);
    sessionStorage.setItem("pratama_patient_username", name);
    sessionStorage.setItem("pratama_patient_phone", phoneNumber);
  };

  const handleLogout = () => {
    setIsLoggedIn(false);
    setUsername(null);
    setPhone(null);
    sessionStorage.removeItem("pratama_patient_username");
    sessionStorage.removeItem("pratama_patient_phone");
    setActiveTab("home");
  };

  const handleOpenBooking = () => {
    setPreselectedDoctor("");
    setPreselectedSpecialty("");
    setIsBookingOpen(true);
  };

  const handleSelectDoctorForBooking = (docName: string, specName: string) => {
    setPreselectedDoctor(docName);
    
    // Normalize specialty to match dropdown keys in form
    let normalizedSpec = "Poli Umum";
    if (specName.includes("Anak")) normalizedSpec = "Poli KIA (Ibu & Anak)";
    else if (specName.includes("Gigi")) normalizedSpec = "Poli Gigi";
    else if (specName.includes("Kebidanan") || specName.includes("Kandungan")) normalizedSpec = "Poli Kandungan (Obgyn)";
    
    setPreselectedSpecialty(normalizedSpec);
    setIsBookingOpen(true);
  };

  const handleBookingSuccess = () => {
    setIsBookingOpen(false);
    setSuccessBookingMessage("Janji Temu Berhasil Terdaftar! Silakan periksa detail nomor antrean Anda di tab Portal Pasien.");
    
    // Smooth scroll to top of page
    window.scrollTo({ top: 0, behavior: "smooth" });

    // Hide notice after 6.5s
    setTimeout(() => {
      setSuccessBookingMessage(null);
    }, 6500);

    // If on home, move to portal to check it out!
    if (activeTab === "home") {
      setActiveTab("portal");
    }
  };

  return (
    <div className="min-h-screen flex flex-col justify-between font-sans antialiased text-slate-800 bg-slate-50/55 selection:bg-brand-500 selection:text-white" id="main-app-container">
      
      {/* Top Header Navigation */}
      <Header
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        isLoggedIn={isLoggedIn}
        username={username}
        onLogout={handleLogout}
        onOpenBooking={handleOpenBooking}
      />

      {/* Booking success overlay toast message */}
      {successBookingMessage && (
        <div className="bg-emerald-600 text-white px-4 py-3.5 shadow-xl font-bold text-center text-xs sm:text-sm animate-fade-in flex items-center justify-center gap-2.5 relative z-40">
          <CalendarCheck className="w-5 h-5 animate-bounce shrink-0" />
          <span>{successBookingMessage}</span>
          <button 
            onClick={() => setSuccessBookingMessage(null)}
            className="ml-3 font-semibold hover:bg-emerald-700/50 px-2 py-0.5 rounded text-white cursor-pointer"
          >
            Tutup
          </button>
        </div>
      )}

      {/* Main Content Area based on chosen tab */}
      <main className="flex-grow">
        {activeTab === "home" && (
          <Home
            onNavigateToTab={setActiveTab}
            onOpenBooking={handleOpenBooking}
          />
        )}
        {activeTab === "services" && (
          <Services
            onOpenBooking={handleOpenBooking}
          />
        )}
        {activeTab === "doctors" && (
          <Doctors
            onSelectDoctorForBooking={handleSelectDoctorForBooking}
          />
        )}
        {activeTab === "articles" && (
          <Articles />
        )}
        {activeTab === "contact" && (
          <Contact
            onAppointmentCreated={handleBookingSuccess}
          />
        )}
        {activeTab === "portal" && (
          <PatientPortal
            isLoggedIn={isLoggedIn}
            onLogin={handleLogin}
            onLogout={handleLogout}
            onNavigateToTab={setActiveTab}
          />
        )}
      </main>

      {/* Brand Footer */}
      <Footer
        onNavigateToTab={setActiveTab}
        onOpenBooking={handleOpenBooking}
      />

      {/* Floating Appointment Booking Drawer Modal */}
      {isBookingOpen && (
        <div className="fixed inset-0 z-[110] flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-xs overflow-y-auto animate-fade-in" id="floating-booking-modal">
          <div className="relative w-full max-w-xl bg-white rounded-3xl shadow-2xl border border-slate-100 overflow-hidden my-8 animate-fade-in">
            {/* Close button on modal */}
            <button
              onClick={() => setIsBookingOpen(false)}
              className="absolute right-5 top-5 z-20 text-slate-400 hover:text-slate-600 hover:bg-slate-100 p-2 rounded-lg transition-colors cursor-pointer"
              aria-label="Close Booking Modal"
              id="btn-close-booking-modal"
            >
              <X className="w-5 h-5" />
            </button>
            <div className="p-1">
              <AppointmentForm
                initialDoctor={preselectedDoctor}
                initialSpecialty={preselectedSpecialty}
                onAppointmentCreated={handleBookingSuccess}
                onClose={() => setIsBookingOpen(false)}
              />
            </div>
          </div>
        </div>
      )}

    </div>
  );
}
