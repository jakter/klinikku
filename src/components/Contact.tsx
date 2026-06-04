import React, { useState } from "react";
import { Phone, Mail, MessageSquare, MapPin, Clock, Heart, Share2, Compass, AlertCircle, FileText } from "lucide-react";
import { AppointmentForm } from "./AppointmentForm";
import { Appointment } from "../types";

interface ContactProps {
  onAppointmentCreated: (appt: Appointment) => void;
}

export const Contact: React.FC<ContactProps> = ({ onAppointmentCreated }) => {
  const [activeTabSub, setActiveTabSub] = useState<"maps" | "trans">("maps");

  const contactInfos = [
    {
      label: "Telepon Kantor",
      value: "+62 21 555 1234",
      sub: "Layanan administrasi & klaim asuransi",
      icon: Phone,
      action: "tel:+62215551234",
      actionText: "Telepon Sekarang",
      color: "border-sky-100 bg-sky-50 text-sky-600",
    },
    {
      label: "Chat WhatsApp",
      value: "+62 812 3456 7890",
      sub: "Pendaftaran cepat & info jadwal dokter",
      icon: MessageSquare,
      action: "https://wa.me/6281234567890?text=Halo%20Klinik%20Pratama%2C%20saya%20ingin%20bertanya%20info%20layanan...",
      actionText: "Mulai Chat WA",
      color: "border-emerald-100 bg-emerald-50 text-emerald-600",
    },
    {
      label: "Email Resmi",
      value: "info@klinikpratama.co.id",
      sub: "Kerjasama bisnis & lamaran kerja medis",
      icon: Mail,
      action: "mailto:info@klinikpratama.co.id",
      actionText: "Kirim Email",
      color: "border-indigo-100 bg-indigo-50 text-indigo-600",
    },
  ];

  const socialLinks = [
    { name: "Instagram", handle: "@klinikpratama.id", color: "hover:text-pink-600" },
    { name: "Facebook", handle: "Klinik Pratama Jakarta", color: "hover:text-blue-600" },
    { name: "YouTube", handle: "Klinik Pratama Indonesia", color: "hover:text-red-600" },
    { name: "Twitter / X", handle: "@KlinikPratama", color: "hover:text-black" },
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 py-12 animate-fade-in">
      
      {/* Title Header */}
      <div className="text-center mb-16">
        <span className="text-xs font-bold text-brand-600 tracking-widest uppercase block mb-1">Hubungi & Kunjungi Lokasi Kami</span>
        <h1 className="text-3xl md:text-5xl font-extrabold text-slate-800 tracking-tight leading-none mb-4">
          Hubungi Kami
        </h1>
        <p className="text-slate-500 max-w-2xl mx-auto text-sm md:text-base">
          Hubungi tim administrasi kami secara instan via telepon, WhatsApp, atau langsung datangi 
          cabang utama kami yang berlokasi strategis di pusat Kota Jakarta.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
        
        {/* Left Column: Map and Contact Info (7 Cols out of 12) */}
        <div className="lg:col-span-7 flex flex-col gap-8 text-left">
          
          {/* Custom Interactive Map block */}
          <div className="bg-white rounded-2xl border border-slate-100 overflow-hidden shadow-xs">
            {/* Map Nav tab selector */}
            <div className="bg-slate-50/80 px-4 py-2 border-b border-slate-100 flex gap-2">
              <button
                onClick={() => setActiveTabSub("maps")}
                className={`px-3 py-1.5 rounded-lg text-xs font-bold flex items-center gap-1.5 transition-colors cursor-pointer ${
                  activeTabSub === "maps"
                    ? "bg-brand-500 text-white"
                    : "text-slate-600 hover:bg-slate-100"
                }`}
              >
                <MapPin className="w-3.5 h-3.5" />
                Satelit & Peta Lokasi
              </button>
              <button
                onClick={() => setActiveTabSub("trans")}
                className={`px-3 py-1.5 rounded-lg text-xs font-bold flex items-center gap-1.5 transition-colors cursor-pointer ${
                  activeTabSub === "trans"
                    ? "bg-brand-500 text-white"
                    : "text-slate-600 hover:bg-slate-100"
                }`}
              >
                <Compass className="w-3.5 h-3.5" />
                Rute Transportasi Umum
              </button>
            </div>

            {/* Map Container View */}
            {activeTabSub === "maps" ? (
              <div className="relative h-80 bg-slate-100 flex items-center justify-center overflow-hidden">
                {/* Beautiful Map Graphic Hotlink */}
                <img
                  src="https://images.unsplash.com/photo-1524661135-423995f22d0b?auto=format&fit=crop&q=80&w=800"
                  alt="Jakarta Selatan Map Mockup"
                  className="w-full h-full object-cover opacity-60 absolute inset-0 filter grayscale-[20%]"
                  referrerPolicy="no-referrer"
                />
                
                {/* Visual marker pin on the map image */}
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 flex flex-col items-center z-15 animate-bounce">
                  <div className="bg-brand-600 text-white px-3 py-1.5 rounded-xl font-extrabold text-[11px] shadow-lg border border-white whitespace-nowrap mb-1">
                    Klinik Pratama Utama
                  </div>
                  <div className="w-6 h-6 rounded-full bg-brand-500 border-4 border-white shadow-xl flex items-center justify-center">
                    <Heart className="w-3 h-3 text-white fill-current" />
                  </div>
                  <div className="w-2.5 h-2.5 rounded-full bg-brand-800 opacity-50 blur-xs"></div>
                </div>

                {/* Floating GPS directions box */}
                <div className="absolute bottom-4 left-4 right-4 bg-white/95 backdrop-blur-md p-3 rounded-xl shadow-md border border-white flex items-center justify-between gap-4">
                  <div className="text-left">
                    <span className="text-[9px] uppercase tracking-wider text-slate-400 font-bold block">Koordinat Lokasi</span>
                    <span className="text-xs font-bold text-slate-600 block">-6.22384, 106.82194 (Kuningan, Jaksel)</span>
                  </div>
                  <a
                    href="https://maps.google.com"
                    target="_blank"
                    rel="noreferrer"
                    className="bg-brand-600 hover:bg-brand-700 text-white text-xs font-bold py-1.5 px-3 rounded-lg transition-transform active:scale-95 whitespace-nowrap"
                  >
                    Buka Google Maps
                  </a>
                </div>
              </div>
            ) : (
              <div className="p-6 bg-slate-50/50 h-80 overflow-y-auto flex flex-col gap-4 text-left">
                <div className="flex items-start gap-3">
                  <div className="bg-brand-100 text-brand-700 p-2 rounded-lg font-bold text-xs shrink-0">Train</div>
                  <div>
                    <h4 className="text-xs font-bold text-slate-800">Via MRT Jakarta</h4>
                    <p className="text-xs text-slate-500 mt-0.5 leading-relaxed">
                      Turun di Stasiun Bendungan Hilir (Benhil). Keluar melalui pintu B, dilanjutkan berjalan kaki ke arah timur sepanjang 350 meter. Posisi Klinik tepat di samping Gedung Mayapada Tower.
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-3 border-t border-slate-100 pt-4">
                  <div className="bg-blue-100 text-blue-700 p-2 rounded-lg font-bold text-xs shrink-0">Bus</div>
                  <div>
                    <h4 className="text-xs font-bold text-slate-800">Via Transjakarta (TJ)</h4>
                    <p className="text-xs text-slate-500 mt-0.5 leading-relaxed">
                      Gunakan Busway koridor 1 (Blok M - Kota), turun di Halte Bendungan Hilir. Berjalan menyusuri jembatan penyeberangan (JPO) ke arah Sudirman Kav. 21.
                    </p>
                  </div>
                </div>
              </div>
            )}

            {/* Address detail description block below the map */}
            <div className="p-6 md:p-8 grid grid-cols-1 md:grid-cols-2 gap-6 bg-white border-t border-slate-55">
              <div>
                <h3 className="text-base font-extrabold text-slate-800 mb-2.5 flex items-center gap-1.5">
                  <MapPin className="w-5 h-5 text-brand-500" />
                  Alamat Cabang Utama
                </h3>
                <p className="text-xs text-slate-500 leading-relaxed max-w-sm">
                  Klinik Pratama Tower, Gedung Medika Lt. 1-2, Jl. Jend. Sudirman Kav. 21, 
                  Kuningan, Kota Jakarta Selatan, DKI Jakarta 12920.
                </p>
              </div>
              <div className="border-t md:border-t-0 md:border-l border-slate-100 pt-4 md:pt-0 md:pl-6">
                <h3 className="text-base font-extrabold text-slate-800 mb-2.5 flex items-center gap-1.5">
                  <Clock className="w-5 h-5 text-brand-500" />
                  Jam Operasional Layanan
                </h3>
                <ul className="text-xs text-slate-500 flex flex-col gap-1.5 leading-relaxed">
                  <li><strong>Senin - Sabtu:</strong> 08:00 - 20:00 WIB (Poli Dokter)</li>
                  <li><strong>Laboratorium:</strong> 24 Jam Nonstop</li>
                  <li><strong>Unit Gawat Darurat:</strong> 24 Jam Nonstop</li>
                  <li className="text-red-600 font-semibold flex items-center gap-1 mt-0.5">
                    <AlertCircle className="w-3.5 h-3.5" />
                    Minggu & Libur Nasional: Poliklinik Tutup
                  </li>
                </ul>
              </div>
            </div>
          </div>

          {/* Quick Contact info cards row */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {contactInfos.map((info, idx) => {
              const Icon = info.icon;
              return (
                <div key={idx} className="bg-white p-5 rounded-2xl border border-slate-100 flex flex-col justify-between hover:shadow-md transition-all">
                  <div className="text-left">
                    <div className={`p-2.5 rounded-lg border w-fit mb-4 ${info.color}`}>
                      <Icon className="w-4.5 h-4.5" />
                    </div>
                    <h4 className="text-xs font-bold text-slate-400 uppercase tracking-widest leading-none">{info.label}</h4>
                    <span className="text-sm font-extrabold text-slate-850 block mt-2.5 break-words">{info.value}</span>
                    <p className="text-[11px] text-slate-400 mt-1 leading-snug">{info.sub}</p>
                  </div>
                  <a
                    href={info.action}
                    target={info.action.startsWith("http") ? "_blank" : undefined}
                    rel="noreferrer"
                    className="mt-5 w-full text-center bg-slate-50 hover:bg-brand-500 hover:text-white border border-slate-100 hover:border-brand-500 text-slate-600 text-xs font-extrabold py-2 rounded-xl transition-all block"
                  >
                    {info.actionText}
                  </a>
                </div>
              );
            })}
          </div>

          {/* Social media connections */}
          <div className="bg-white p-6 rounded-2xl border border-slate-100/80">
            <h3 className="text-sm font-extrabold text-slate-800 uppercase tracking-wider mb-4 flex items-center gap-1.5">
              <Share2 className="w-4.5 h-4.5 text-brand-500" />
              Ikuti Media Sosial Kami
            </h3>
            <p className="text-xs text-slate-500 mb-4 inline-block">
              Silakan ikuti kanal media sosial resmi kami untuk mendapatkan pengumuman jadwal libur dokter, tips nutrisi harian, 
              maupun video edukasi ginekologi dan tumbuh kembang anak gratis lainnya.
            </p>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
              {socialLinks.map((link) => (
                <div
                  key={link.name}
                  className="bg-slate-50 p-3 rounded-xl border border-slate-100 flex flex-col items-start hover:bg-white hover:shadow-xs hover:border-brand-100 transition-all cursor-pointer group"
                >
                  <span className="text-xs font-bold text-slate-700 block">{link.name}</span>
                  <span className={`text-[10px] text-slate-400 font-semibold block mt-0.5 leading-none transition-colors ${link.color} group-hover:underline`}>
                    {link.handle}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right Column: Embedded Appointment Register Form (5 Cols out of 12) */}
        <div className="lg:col-span-5 h-full sticky top-32">
          <AppointmentForm onAppointmentCreated={onAppointmentCreated} />
        </div>

      </div>
    </div>
  );
};
