import React from "react";
import { PhoneCall, Calendar, ShieldCheck, Stethoscope, Activity, Heart, Clock, Award, Star, ArrowRight } from "lucide-react";

interface HomeProps {
  onNavigateToTab: (tab: string) => void;
  onOpenBooking: () => void;
}

export const Home: React.FC<HomeProps> = ({ onNavigateToTab, onOpenBooking }) => {
  const statistics = [
    { label: "Dokter Spesialis", value: "12+", icon: Stethoscope, color: "text-brand-600 bg-brand-50" },
    { label: "Pasien Terlayani", value: "25k+", icon: Heart, color: "text-rose-600 bg-rose-50" },
    { label: "Kepuasan Pasien", value: "99.8%", icon: Star, color: "text-amber-500 bg-amber-50" },
    { label: "Jam Layanan IGD", value: "24 Jam", icon: Clock, color: "text-emerald-600 bg-emerald-50" },
  ];

  const coreValues = [
    {
      title: "Layanan Medis Komprehensif",
      description: "Dari pengobatan umum, gigi spesifik, pemeriksaan kebidanan hingga tindakan diagnosa laboratorium terpadu.",
      icon: Activity,
    },
    {
      title: "Dokter Berpengalaman",
      description: "Tim dokter bersertifikat, ramah, dan berpengalaman puluhan tahun di rumah sakit rujukan nasional Indonesia.",
      icon: Award,
    },
    {
      title: "Keamanan Teruji & Bersertifikat",
      description: "Mengikuti protokol sterilisasi standar Kementerian Kesehatan RI guna menjamin kebersihan instrumen medis.",
      icon: ShieldCheck,
    },
  ];

  const testimonials = [
    {
      name: "Riana Lestari",
      role: "Ibu Rumah Tangga (Pasien dr. Sarah, Sp.A)",
      text: "Sangat bersyukur berkonsultasi di Klinik Pratama. Penjelasan dr. Sarah sangat tenang dan sabar menghadapi anak saya yang mulanya takut dengan jarum. Tempatnya juga sangat bersih dan bebas kuman.",
      stars: 5,
    },
    {
      name: "Bambang Wijaya",
      role: "Hub Utama (Pasien dr. Ahmad Rifai, Sp.PD)",
      text: "Portal Pasiennya luar biasa! Saya mendaftar lewat web malam hari, langsung dapat nomor antrean digital, lalu saat datang tinggal scan barcode di layanan lab tanpa harus antre berjam-jam.",
      stars: 5,
    },
  ];

  return (
    <div className="animate-fade-in">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-b from-brand-50 via-white to-slate-50 py-16 md:py-24 px-4">
        <div className="absolute inset-0 opacity-35 bg-[radial-gradient(#14b8a6_1px,transparent_1px)] [background-size:24px_24px] pointer-events-none"></div>
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-center relative z-10 animate-fade-in">
          
          {/* Hero Left Content */}
          <div className="lg:col-span-7 flex flex-col items-start gap-6">
            <div className="inline-flex items-center gap-2 bg-brand-100 text-brand-800 text-xs px-3 py-1.5 rounded-full font-bold uppercase tracking-wider shadow-xs">
              <ShieldCheck className="w-4.5 h-4.5 text-brand-600" />
              Layanan Terakreditasi Paripurna Kemenkes
            </div>
            
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-slate-800 tracking-tight leading-[1.1] md:leading-tight">
              Kesehatan Keluarga Anda, <span className="text-brand-600">Prioritas Utama Kami</span>
            </h1>
            
            <p className="text-lg text-slate-600 leading-relaxed max-w-2xl">
              Nikmati pelayanan kesehatan modern prima dengan dokter spesialis profesional, 
              fasilitas modern terpadu, serta kemudahan pendaftaran janji temu digital tanpa antre panjang di klinik.
            </p>
            
            <div className="flex flex-wrap gap-4 w-full sm:w-auto">
              <button
                onClick={onOpenBooking}
                className="w-full sm:w-auto flex items-center justify-center gap-2 bg-brand-600 hover:bg-brand-700 active:scale-[0.98] text-white px-8 py-3.5 rounded-xl font-extrabold shadow-lg hover:shadow-brand-100 transition-all cursor-pointer text-base"
                id="btn-hero-booking"
              >
                <Calendar className="w-5 h-5" />
                Buat Janji Temu Online
              </button>
              <button
                onClick={() => onNavigateToTab("services")}
                className="w-full sm:w-auto flex items-center justify-center gap-2 bg-white hover:bg-slate-50 border border-slate-300 text-slate-700 px-8 py-3.5 rounded-xl font-bold transition-all cursor-pointer text-base"
                id="btn-hero-services"
              >
                Lihat Layanan Kami
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>

            {/* Quick emergency access bar */}
            <div className="flex items-center gap-3 mt-4 bg-red-50 text-red-800 p-3.5 rounded-xl border border-red-100 w-full md:max-w-xl">
              <div className="bg-red-600 text-white p-2 rounded-lg shrink-0">
                <PhoneCall className="w-5 h-5" />
              </div>
              <div className="text-left">
                <div className="text-xs font-semibold text-red-600 uppercase tracking-wider block">Panggilan Darurat Medis?</div>
                <div className="text-base font-bold text-red-900 block pt-0.5">
                  Hubungi Ambulans (24 Jam) di <a href="tel:1500888" className="underline hover:text-red-700">1500-888</a>
                </div>
              </div>
            </div>
          </div>

          {/* Hero Right Graphic Container */}
          <div className="lg:col-span-5 relative">
            <div className="absolute -inset-1 rounded-3xl bg-gradient-to-tr from-brand-400 to-emerald-300 opacity-20 blur-2xl"></div>
            <div className="relative bg-white rounded-3xl overflow-hidden shadow-2xl border border-slate-100 p-3">
              <img
                src="https://images.unsplash.com/photo-1579684389782-64d84b5e902a?auto=format&fit=crop&q=80&w=600"
                alt="Klinik Pratama Medical Staff"
                className="rounded-2xl w-full h-[380px] object-cover"
                referrerPolicy="no-referrer"
              />
              
              {/* Overlay dynamic card 1: Doctor Available */}
              <div className="absolute bottom-6 left-6 right-6 bg-white/95 backdrop-blur-md p-4 rounded-xl shadow-lg border border-white flex items-center gap-3">
                <div className="bg-emerald-500 text-white p-2.5 rounded-lg">
                  <Activity className="w-6 h-6 animate-pulse" />
                </div>
                <div>
                  <span className="text-[10px] uppercase tracking-widest text-slate-400 font-bold block">Status Pelayanan</span>
                  <span className="text-sm font-extrabold text-slate-800 block">Fasilitas & Layanan Kami Standby 24/7</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Statistics section */}
      <section className="bg-white py-12 px-4 border-y border-slate-100">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
            {statistics.map((stat, i) => {
              const Icon = stat.icon;
              return (
                <div
                  key={i}
                  className="bg-slate-50/50 p-6 rounded-2xl border border-slate-100/80 flex flex-col items-center text-center group hover:bg-white hover:shadow-xl hover:border-brand-100 transition-all duration-300"
                >
                  <div className={`p-3 rounded-xl mb-3 ${stat.color} transition-transform group-hover:scale-110`}>
                    <Icon className="w-6 h-6" />
                  </div>
                  <span className="text-3xl font-extrabold text-slate-800 tracking-tight block">
                    {stat.value}
                  </span>
                  <span className="text-xs md:text-sm text-slate-500 font-medium block mt-1">
                    {stat.label}
                  </span>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Interactive Process Guide "Tiga Langkah Mudah" */}
      <section className="py-20 px-4 bg-slate-50">
        <div className="max-w-7xl mx-auto text-center">
          <span className="text-xs font-bold text-brand-600 tracking-widest uppercase block mb-2">Sistem Pendaftaran</span>
          <h2 className="text-3xl md:text-4xl font-extrabold text-slate-800 mb-4 tracking-tight">
            Bagaimana Cara Daftar Janji Temu Online?
          </h2>
          <p className="text-slate-500 max-w-2xl mx-auto mb-16 text-sm md:text-base">
            Tanpa perlu repot antre panjang sejak subuh, kini registrasi pemeriksaan medis 
            bisa Anda lakukan mandiri dari smartphone Anda dalam 3 langkah ringkas.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 relative">
            <div className="absolute top-1/2 left-0 right-0 h-0.5 bg-brand-100 hidden md:block -translate-y-8 z-0"></div>
            
            {/* Step 1 */}
            <div className="bg-white p-8 rounded-2xl border border-slate-100 relative z-10 text-center flex flex-col items-center group hover:shadow-xl hover:translate-y-[-4px] transition-all duration-300">
              <div className="w-14 h-14 rounded-full bg-brand-500 text-white flex items-center justify-center font-extrabold text-lg mb-6 shadow-md border-4 border-brand-50 group-hover:scale-110 transition-transform">
                1
              </div>
              <h3 className="text-lg font-bold text-slate-800 mb-2">Pilih Dokter & Poli</h3>
              <p className="text-sm text-slate-500 leading-relaxed">
                Pilih spesialisasi poli medis (Poli Anak, Gigi, KIA, Kandungan) beserta dokter pilihan Anda di halaman jadwal tim medis.
              </p>
            </div>

            {/* Step 2 */}
            <div className="bg-white p-8 rounded-2xl border border-slate-100 relative z-10 text-center flex flex-col items-center group hover:shadow-xl hover:translate-y-[-4px] transition-all duration-300">
              <div className="w-14 h-14 rounded-full bg-brand-500 text-white flex items-center justify-center font-extrabold text-lg mb-6 shadow-md border-4 border-brand-50 group-hover:scale-110 transition-transform">
                2
              </div>
              <h3 className="text-lg font-bold text-slate-800 mb-2">Isi Data Diri</h3>
              <p className="text-sm text-slate-500 leading-relaxed">
                Lengkapi formulir pendaftaran digital dengan NIK, nomor WhatsApp aktif, 
                dan tentukan estimasi jam konsultasi Anda.
              </p>
            </div>

            {/* Step 3 */}
            <div className="bg-white p-8 rounded-2xl border border-slate-100 relative z-10 text-center flex flex-col items-center group hover:shadow-xl hover:translate-y-[-4px] transition-all duration-300">
              <div className="w-14 h-14 rounded-full bg-brand-500 text-white flex items-center justify-center font-extrabold text-lg mb-6 shadow-md border-4 border-brand-50 group-hover:scale-110 transition-transform">
                3
              </div>
              <h3 className="text-lg font-bold text-slate-800 mb-2">Terima Antrean Digital</h3>
              <p className="text-sm text-slate-500 leading-relaxed">
                Sistem kami mengirim kode registrasi & nomor urut janji temu ke WhatsApp Anda. Anda juga dapat melihat datanya langsung di Portal Pasien.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Core Values Section */}
      <section className="py-20 px-4 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <span className="text-xs font-bold text-brand-600 tracking-widest uppercase block mb-2">Keunggulan Klinik</span>
              <h2 className="text-3xl md:text-4xl font-extrabold text-slate-800 tracking-tight mb-6">
                Standar Layanan Kesehatan yang Efisien & Humanis
              </h2>
              <p className="text-slate-500 mb-10 leading-relaxed text-sm md:text-base">
                Klinik Pratama terus berinovasi untuk memberikan kenyamanan dan integritas 
                layanan medis terbaik demi mempercepat pemulihan pasien dan mengawal kesehatan keluarga Indonesia secara optimal.
              </p>

              <div className="flex flex-col gap-6">
                {coreValues.map((value, idx) => {
                  const Icon = value.icon;
                  return (
                    <div key={idx} className="flex gap-4">
                      <div className="bg-brand-50 text-brand-600 p-3 rounded-lg shrink-0 h-fit">
                        <Icon className="w-5 h-5" />
                      </div>
                      <div>
                        <h4 className="text-base font-bold text-slate-800">{value.title}</h4>
                        <p className="text-sm text-slate-500 mt-1 leading-relaxed">
                          {value.description}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            <div className="relative">
              <div className="absolute -inset-1 rounded-3xl bg-gradient-to-tr from-brand-200 to-rose-200 opacity-25 blur-xl"></div>
              <div className="relative bg-slate-50 border border-slate-100 rounded-3xl p-4 overflow-hidden">
                <img
                  src="https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?auto=format&fit=crop&q=80&w=600"
                  alt="Doctor with patient"
                  className="rounded-2xl w-full h-[400px] object-cover"
                  referrerPolicy="no-referrer"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20 px-4 bg-slate-50 border-t border-slate-100">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <span className="text-xs font-bold text-brand-600 tracking-widest uppercase block mb-1">Pengalaman Pasien</span>
            <h2 className="text-3xl font-extrabold text-slate-800 tracking-tight">Apa Kata Mereka Tentang Kami?</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {testimonials.map((t, idx) => (
              <div key={idx} className="bg-white p-8 rounded-2xl shadow-sm border border-slate-100 flex flex-col justify-between hover:shadow-md transition-shadow">
                <div>
                  <div className="flex text-amber-400 gap-1 mb-4">
                    {[...Array(t.stars)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-current" />
                    ))}
                  </div>
                  <p className="text-slate-600 italic leading-relaxed text-sm">
                    "{t.text}"
                  </p>
                </div>
                <div className="flex items-center gap-3 mt-6 pt-6 border-t border-slate-50">
                  <div className="bg-brand-100 text-brand-700 w-10 h-10 rounded-full font-bold flex items-center justify-center">
                    {t.name.charAt(0)}
                  </div>
                  <div>
                    <h4 className="text-sm font-extrabold text-slate-800">{t.name}</h4>
                    <span className="text-xs text-slate-500 font-medium">{t.role}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
          
          <div className="mt-12 bg-white rounded-2xl p-8 border border-slate-100/80 flex flex-col md:flex-row items-center justify-between gap-6 max-w-4xl mx-auto shadow-xs">
            <div className="text-left">
              <h3 className="text-lg font-bold text-slate-800">Butuh Konsultasi Mendesak Sore Ini?</h3>
              <p className="text-sm text-slate-500 mt-1 max-w-xl">
                Tersedia kuota dokter standby untuk pasien UGD dan Poliklinik Sore. Silakan daftarkan reservasi jam kunjungan Anda segera.
              </p>
            </div>
            <button
              onClick={onOpenBooking}
              className="bg-brand-600 hover:bg-brand-700 active:scale-95 text-white px-6 py-3 rounded-xl text-sm font-bold shadow-md transition-all cursor-pointer whitespace-nowrap"
            >
              Cek Slot Dokter
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};
