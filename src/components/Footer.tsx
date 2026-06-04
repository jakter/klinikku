import React from "react";
import { HeartPulse, MapPin, PhoneCall, Mail, ChevronRight } from "lucide-react";

interface FooterProps {
  onNavigateToTab: (tab: string) => void;
  onOpenBooking: () => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigateToTab, onOpenBooking }) => {
  const links = [
    { label: "Beranda Utama", id: "home" },
    { label: "Katalog Poliklinik", id: "services" },
    { label: "Tim Dokter Spesialis", id: "doctors" },
    { label: "Wawasan Kesehatan", id: "articles" },
    { label: "Kontak & Alamat", id: "contact" },
  ];

  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-slate-900 text-slate-350 border-t-4 border-brand-500 font-sans text-left">
      
      {/* Top Banner section */}
      <div className="border-b border-slate-800 py-10 px-4">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-3">
            <div className="bg-brand-500 text-white p-2.5 rounded-xl">
              <HeartPulse className="w-6 h-6 animate-pulse" />
            </div>
            <div>
              <span className="text-lg font-black text-white block tracking-tight">Klinik Pratama Terpadu</span>
              <span className="text-xs text-slate-400 block tracking-wide mt-0.5">Solusi Pelayanan Medis Paripurna Keluarga</span>
            </div>
          </div>
          
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 w-full sm:w-auto">
            <button
              onClick={onOpenBooking}
              className="bg-brand-500 hover:bg-brand-600 text-white font-extrabold px-6 py-3 rounded-xl text-xs sm:text-sm shadow-md transition-all cursor-pointer text-center"
            >
              Registrasi Antrean Online
            </button>
            <a
              href="tel:1500888"
              className="border border-red-500/40 hover:bg-red-950/30 text-red-400 font-bold px-6 py-3 rounded-xl text-xs sm:text-sm transition-all text-center"
            >
              Hotline IGD 24 Jam
            </a>
          </div>
        </div>
      </div>

      {/* Main grids column links */}
      <div className="max-w-7xl mx-auto px-4 py-16 grid grid-cols-1 md:grid-cols-12 gap-10">
        
        {/* Branch address and tagline info */}
        <div className="md:col-span-5 flex flex-col gap-4">
          <h4 className="text-xs font-extrabold uppercase tracking-widest text-slate-400">Deskripsi Kantor Utama</h4>
          <p className="text-xs text-slate-400 leading-relaxed">
            Klinik Pratama berdedikasi melayani pemeriksaan medis umum, gigi, KB & KIA, 
            vaksinasi, serta uji laboratorium terpadu di kawasan DKI Jakarta. Melayani pasien asuransi 
            rekanan utama & rujukan pertama BPJS secara andal serta manusiawi.
          </p>
          <div className="flex flex-col gap-2.5 text-xs text-slate-300 mt-2">
            <span className="flex items-start gap-2.5">
              <MapPin className="w-4.5 h-4.5 text-brand-500 shrink-0 mt-0.5" />
              <span>Gedung Medika Utama, Jl. Jend. Sudirman Kav. 21, Kuningan, Jakarta Selatan.</span>
            </span>
            <span className="flex items-center gap-2.5">
              <PhoneCall className="w-4.5 h-4.5 text-brand-500 shrink-0" />
              <span>Customer Care: +62 21 555 1234 (Senin - Sabtu)</span>
            </span>
            <span className="flex items-center gap-2.5">
              <Mail className="w-4.5 h-4.5 text-brand-500 shrink-0" />
              <span>Email: info@klinikpratama.co.id</span>
            </span>
          </div>
        </div>

        {/* Quick Menu Connections */}
        <div className="md:col-span-3 flex flex-col gap-4">
          <h4 className="text-xs font-extrabold uppercase tracking-widest text-slate-400">Navigasi Portal</h4>
          <ul className="flex flex-col gap-2 text-xs">
            {links.map((link) => (
              <li key={link.id}>
                <button
                  onClick={() => onNavigateToTab(link.id)}
                  className="flex items-center gap-1.5 text-slate-400 hover:text-brand-400 transition-colors cursor-pointer focus:outline-none"
                >
                  <ChevronRight className="w-3.5 h-3.5 text-brand-500" />
                  {link.label}
                </button>
              </li>
            ))}
          </ul>
        </div>

        {/* Dynamic Trust metrics and licenses */}
        <div className="md:col-span-4 flex flex-col gap-4">
          <h4 className="text-xs font-extrabold uppercase tracking-widest text-slate-400">Lisensi & Akreditasi</h4>
          <p className="text-xs text-slate-400 leading-relaxed">
            Izin Operasional Klinik No: <span className="font-mono text-slate-350">503/492.P/SDK/X/2024</span><br />
            Bekerja sama dengan Balai Laboratorium Kesehatan DKI Jakarta dan Lembaga Akreditasi Fasilitas Kesehatan Indonesia (LAFKI).
          </p>
          <div className="mt-2 p-3.5 rounded-xl bg-slate-800/50 border border-slate-800 text-[11px] text-slate-400 leading-relaxed">
            <strong>Komitmen Kebersihan:</strong> Seluruh instrumen sterilisasi uap (Autoclave) dipantau berkala dengan indikator biologis guna menjamin nol infeksi nosokomial.
          </div>
        </div>

      </div>

      {/* Credit line bottom */}
      <div className="bg-slate-950 py-5 px-4 text-center border-t border-slate-850/65">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row justify-between items-center gap-3 text-xs text-slate-500 font-medium">
          <span>
            © {currentYear} Klinik Pratama Utama. Seluruh hak cipta dilindungi undang-undang RI.
          </span>
          <span className="flex gap-4">
            <a href="#privacy" className="hover:underline">Kebijakan Privasi</a>
            <span>•</span>
            <a href="#terms" className="hover:underline">Syarat Ketentuan</a>
          </span>
        </div>
      </div>

    </footer>
  );
};
