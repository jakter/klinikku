import React, { useState } from "react";
import { Phone, Clock, Menu, X, Stethoscope, User, CalendarRange, HeartPulse } from "lucide-react";

interface HeaderProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
  isLoggedIn: boolean;
  username: string | null;
  onLogout: () => void;
  onOpenBooking: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  activeTab,
  setActiveTab,
  isLoggedIn,
  username,
  onLogout,
  onOpenBooking,
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navItems = [
    { id: "home", label: "Beranda" },
    { id: "services", label: "Layanan" },
    { id: "doctors", label: "Dokter" },
    { id: "articles", label: "Wawasan Sehat" },
    { id: "contact", label: "Hubungi Kami" },
  ];

  const handleNavClick = (tabId: string) => {
    setActiveTab(tabId);
    setMobileMenuOpen(false);
  };

  return (
    <header className="sticky top-0 z-50 w-full bg-white shadow-xs border-b border-slate-100">
      {/* Emergency Hotline Header Bar */}
      <div className="bg-gradient-to-r from-red-600 to-red-700 text-white py-2 px-4 text-xs md:text-sm font-medium transition-all">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-1">
          <div className="flex items-center gap-2">
            <span className="flex h-2 w-2 relative">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-100 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-red-400"></span>
            </span>
            <div className="flex items-center gap-1 font-semibold text-red-50">
              <Phone className="w-3.5 h-3.5 animate-bounce" />
              HOTLINE IGD & AMBULANS (24 JAM):
            </div>
            <a href="tel:1500888" className="hover:underline font-bold text-white tracking-wider">
              1500-888
            </a>
          </div>
          <div className="flex items-center gap-4 text-red-100 text-[11px] md:text-xs">
            <span className="flex items-center gap-1">
              <Clock className="w-3.5 h-3.5" />
              Poliklinik: Senin - Sabtu (08:00 - 20:00) | Minggu Tutup
            </span>
            <span className="hidden md:inline-block">|</span>
            <span className="hidden md:inline-block">Unit Gawat Darurat (UGD) & Laborat: Buka 24 Jam</span>
          </div>
        </div>
      </div>

      {/* Main Navigation Bar */}
      <div className="bg-white px-4 py-3.5">
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          {/* Logo */}
          <button
            onClick={() => handleNavClick("home")}
            className="flex items-center gap-2 group text-left cursor-pointer focus:outline-none"
            id="brand-logo"
          >
            <div className="bg-brand-500 text-white p-2 rounded-xl group-hover:scale-105 transition-transform duration-200">
              <HeartPulse className="w-6 h-6" />
            </div>
            <div>
              <span className="text-xl font-extrabold tracking-tight text-slate-800 block leading-none">
                KLINIK PRATAMA
              </span>
              <span className="text-[10px] font-semibold tracking-widest text-slate-400 block uppercase pt-0.5">
                Solusi Medis Keluarga Terpercaya
              </span>
            </div>
          </button>

          {/* Desktop Navigation Links */}
          <nav className="hidden lg:flex items-center gap-1 font-medium">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => handleNavClick(item.id)}
                className={`px-4 py-2 rounded-lg text-sm transition-all duration-200 cursor-pointer ${
                  activeTab === item.id
                    ? "bg-brand-50 text-brand-700 font-semibold border-b-2 border-brand-500 rounded-b-none"
                    : "text-slate-600 hover:text-brand-600 hover:bg-slate-50"
                }`}
                id={`nav-${item.id}`}
              >
                {item.label}
              </button>
            ))}
          </nav>

          {/* Right Action buttons */}
          <div className="hidden lg:flex items-center gap-3">
            {isLoggedIn ? (
              <div className="flex items-center gap-2">
                <button
                  onClick={() => handleNavClick("portal")}
                  className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg border text-sm font-semibold transition-all cursor-pointer ${
                    activeTab === "portal"
                      ? "border-brand-500 bg-brand-50 text-brand-700"
                      : "border-slate-200 hover:bg-slate-50 text-slate-700"
                  }`}
                  id="nav-portal-active"
                >
                  <User className="w-4 h-4 text-brand-500" />
                  Hi, {username}
                </button>
                <button
                  onClick={onLogout}
                  className="px-3 py-1.5 rounded-lg text-slate-500 hover:text-red-600 hover:bg-red-50 text-sm font-medium transition-all cursor-pointer"
                  id="btn-logout"
                >
                  Keluar
                </button>
              </div>
            ) : (
              <button
                onClick={() => handleNavClick("portal")}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg border text-sm font-semibold cursor-pointer ${
                  activeTab === "portal"
                    ? "border-brand-500 bg-brand-50 text-brand-600"
                    : "border-slate-200 hover:bg-slate-50 text-slate-700"
                }`}
                id="btn-login-header"
              >
                <User className="w-4 h-4" />
                Portal Pasien
              </button>
            )}

            <button
              onClick={onOpenBooking}
              className="flex items-center gap-2 bg-brand-600 hover:bg-brand-700 active:scale-[0.98] text-white px-5 py-2 rounded-xl text-sm font-bold shadow-md hover:shadow-brand-100 transition-all cursor-pointer"
              id="cta-booking-header"
            >
              <CalendarRange className="w-4 h-4" />
              Daftar Janji Temu
            </button>
          </div>

          {/* Mobile Menu Button */}
          <div className="flex items-center gap-2 lg:hidden">
            {isLoggedIn && (
              <button
                onClick={() => handleNavClick("portal")}
                className="p-2 text-brand-600 hover:bg-brand-50 rounded-lg cursor-pointer"
                id="btn-mobile-portal-icon"
              >
                <User className="w-5 h-5" />
              </button>
            )}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 text-slate-700 hover:bg-slate-100 rounded-lg focus:outline-none cursor-pointer"
              aria-label="Toggle Menu"
              id="btn-hamburger"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer menu */}
      {mobileMenuOpen && (
        <div className="lg:hidden border-t border-slate-100 bg-white px-4 py-3 animate-fade-in shadow-lg">
          <div className="flex flex-col gap-2">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => handleNavClick(item.id)}
                className={`w-full text-left px-4 py-2.5 rounded-lg text-sm font-semibold transition-all cursor-pointer ${
                  activeTab === item.id
                    ? "bg-brand-50 text-brand-700 border-l-4 border-brand-500"
                    : "text-slate-600 hover:bg-slate-50"
                }`}
              >
                {item.label}
              </button>
            ))}
            
            <hr className="my-2 border-slate-100" />
            
            {isLoggedIn ? (
              <div className="flex flex-col gap-2">
                <div className="px-4 py-2 text-sm text-slate-500">
                  Masuk sebagai: <span className="font-bold text-slate-800">{username}</span>
                </div>
                <button
                  onClick={() => handleNavClick("portal")}
                  className="w-full text-left px-4 py-2.5 rounded-lg text-sm font-semibold text-brand-600 hover:bg-brand-50 cursor-pointer"
                >
                  Dashboard Pasien
                </button>
                <button
                  onClick={() => {
                    onLogout();
                    setMobileMenuOpen(false);
                  }}
                  className="w-full text-left px-4 py-2.5 rounded-lg text-sm font-semibold text-red-600 hover:bg-red-50 cursor-pointer"
                >
                  Keluar dari Akun
                </button>
              </div>
            ) : (
              <button
                onClick={() => handleNavClick("portal")}
                className="w-full text-left px-4 py-2.5 rounded-lg text-sm font-semibold text-slate-600 hover:bg-slate-50 flex items-center gap-2 cursor-pointer"
              >
                <User className="w-4 h-4 text-slate-400" />
                Portal Pasien / Login
              </button>
            )}

            <button
              onClick={() => {
                onOpenBooking();
                setMobileMenuOpen(false);
              }}
              className="w-full text-center bg-brand-600 hover:bg-brand-700 text-white font-bold py-3 px-4 rounded-xl text-sm transition-all shadow-md mt-2 flex items-center justify-center gap-2 cursor-pointer"
            >
              <CalendarRange className="w-4 h-4" />
              Daftar Janji Temu
            </button>
          </div>
        </div>
      )}
    </header>
  );
};
