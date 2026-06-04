import React, { useState } from "react";
import { Activity, ShieldAlert, HeartHandshake, Baby, TestTube, Pill, ShieldAlert as VaccineIcon, Calculator, ChevronRight, Check } from "lucide-react";

interface ServicesProps {
  onOpenBooking: () => void;
}

export const Services: React.FC<ServicesProps> = ({ onOpenBooking }) => {
  // BMI Calculator State
  const [weight, setWeight] = useState<string>("");
  const [height, setHeight] = useState<string>("");
  const [bmiResult, setBmiResult] = useState<{
    score: number;
    category: string;
    description: string;
    color: string;
  } | null>(null);

  // Due Date Calculator State
  const [hpht, setHpht] = useState<string>("");
  const [dueDateResult, setDueDateResult] = useState<{
    hpl: string;
    gestation: number; // in weeks
    advice: string;
  } | null>(null);

  const servicesList = [
    {
      id: "poli-umum",
      title: "Poliklinik Umum",
      icon: Activity,
      color: "text-emerald-600 bg-emerald-50 border-emerald-100",
      description: "Pemeriksaan medis umum, diagnosis awal, penanganan penyakit akut/kronis ringan, surat rujukan, dan konsultasi kesehatan berkala untuk dewasa.",
      features: ["Konsultasi Dokter Umum", "Pemeriksaan Tekanan Darah & Gula Darah", "Surat Keterangan Sehat (SKS)", "Terapi Penanganan Gejala Flu & Demam"],
    },
    {
      id: "poli-gigi",
      title: "Poliklinik Gigi",
      icon: HeartHandshake,
      color: "text-sky-600 bg-sky-50 border-sky-100",
      description: "Perawatan kesehatan gigi, penambalan komposit, pencabutan gigi sulung & permanen, pembersihan karang gigi (scaling), dan konsultasi gigi anak.",
      features: ["Scaling Gigi Premium", "Penambalan Composite Laser", "Pencabutan Gigi Ringan - Sedang", "Konservasi & Edukasi Karies Gigi"],
    },
    {
      id: "poli-kia",
      title: "Poli KIA (Ibu & Anak)",
      icon: Baby,
      color: "text-rose-600 bg-rose-50 border-rose-100",
      description: "Pemeriksaan antenatal (ANC), imunisasi tumbuh kembang bayi, pelayanan KB (IUD, Implan, Suntik), konseling laktasi, dan pemeriksaan kehamilan berkala.",
      features: ["Imunisasi Dasar Lengkap Bayi", "Implan & KB Suntik Berkala", "Pemeriksaan Kehamilan Antenatal Care", "Edukasi Mpasi & Laktasi"],
    },
    {
      id: "laboratorium",
      title: "Laboratorium Klinis",
      icon: TestTube,
      color: "text-amber-500 bg-amber-50 border-amber-100",
      description: "Fasilitas analisa sampel darah, urine, glukosa, kolesterol total, asam urat, tes fungsional hati/ginjal cepat dengan standar akurasi tinggi.",
      features: ["Tes Hematologi Lengkap", "Panel Lemak (Kolesterol/Trigliserida)", "Skrining Diabetes Melitus", "Tes Urinalisis Cepat"],
    },
    {
      id: "farmasi",
      title: "Layanan Farmasi & Apotek",
      icon: Pill,
      color: "text-indigo-600 bg-indigo-50 border-indigo-100",
      description: "Apotek terintegrasi dengan obat-obatan orisinal bersertifikat BPOM lengkap, penyiapan resep dokter cepat, dan edukasi konsumsi obat oleh apoteker.",
      features: ["Lengkap Obat Resep & Bebas (OTC)", "Edukasi Konsumsi Obat Presisi", "Penyimpanan Standar Industri", "Jaminan Keaslian Obat 100%"],
    },
    {
      id: "vaksinasi",
      title: "Vaksinasi & Imunisasi",
      icon: VaccineIcon,
      color: "text-teal-600 bg-teal-50 border-teal-100",
      description: "Pemberian vaksin pelindung influenza dewasa, pneumonia, HPV kanker serviks, serta penyediaan vaksin anak wajib sesuai rekomendasi KARS.",
      features: ["Vaksin Influenza Dewasa Tahunan", "Vaksin PCV (Pneumonia)", "Vaksin HPV (Kanker Serviks)", "Sertifikat Digital Imunisasi"],
    },
  ];

  const calculateBMI = (e: React.FormEvent) => {
    e.preventDefault();
    const w = parseFloat(weight);
    const h = parseFloat(height) / 100; // cm to m

    if (isNaN(w) || isNaN(h) || w <= 0 || h <= 0) {
      alert("Silakan masukkan nilai berat dan tinggi badan yang valid.");
      return;
    }

    const bmi = w / (h * h);
    let cat = "";
    let desc = "";
    let col = "";

    // Kemenkes Indonesia IMT Standards
    if (bmi < 18.5) {
      cat = "Kekurangan Berat Badan (Sangat Kurus)";
      desc = "Disarankan meningkatkan asupan nutrisi padat gizi, konsumsi tambahan protein protein berkualitas tinggi, serta berkonsultasi dengan dokter spesialis anak atau penyakit dalam mengenai penambahan berat badan sehat.";
      col = "bg-sky-50 text-sky-700 border-sky-200";
    } else if (bmi >= 18.5 && bmi < 23.0) {
      cat = "Normal (Berat Badan Ideal)";
      desc = "Selamat! Berat badan Anda berada dalam kategori ideal dan seimbang. Sangat disarankan untuk mempertahankan pola diet gizi seimbang serta berolahraga teratur 150 menit seminggu.";
      col = "bg-emerald-50 text-emerald-700 border-emerald-200";
    } else if (bmi >= 23.0 && bmi < 25.0) {
      cat = "Kelebihan Berat Badan (Slight Overweight)";
      desc = "Anda mendekati batas obesitas. Sebaiknya kurangi makanan berlemak jenuh/tinggi gula, biasakan minum air putih sebelum makan, dan perbanyak mobilitas fisik harian Anda.";
      col = "bg-amber-50 text-amber-700 border-amber-200";
    } else {
      cat = "Obesitas (Overweight Berat/Obese)";
      desc = "Kondisi obesitas berisiko tinggi memicu hipertensi, kolesterol, asam urat, atau diabetes melitus tipe 2. Silakan jadwalkan pemeriksaan laboratorium lipid serta konsultasi program diet sehat ke tim dokter kami.";
      col = "bg-rose-50 text-rose-700 border-rose-200";
    }

    setBmiResult({
      score: Math.round(bmi * 10) / 10,
      category: cat,
      description: desc,
      color: col,
    });
  };

  const calculateDueDate = (e: React.FormEvent) => {
    e.preventDefault();
    if (!hpht) {
      alert("Silakan pilih tanggal Hari Pertama Haid Terakhir (HPHT) Anda.");
      return;
    }

    const hphtDate = new Date(hpht);
    
    // Naegele's Rule: add 7 days, subtract 3 months, add 1 year
    const hpl = new Date(hphtDate);
    hpl.setDate(hphtDate.getDate() + 280); // 40 weeks, 280 days is the standard standard gestational length

    // Calculate current gestational age (weeks difference)
    const today = new Date();
    const diffTime = today.getTime() - hphtDate.getTime();
    const diffDays = Math.floor(diffTime / (1000 * 60 * 60 * 24));
    const weeks = Math.floor(diffDays / 7);

    const options: any = { year: "numeric", month: "long", day: "numeric" };
    const formattedHPL = hpl.toLocaleDateString("id-ID", options);

    let adviceText = "";
    if (weeks < 0) {
      adviceText = "Tanggal HPHT yang Anda masukkan berada di masa depan. Mohon koreksi pilihan Anda.";
    } else if (weeks < 13) {
      adviceText = "Anda berada dalam Trimester Pertama. Masa perkembangan pembentukan organ vital janin. Sangat penting mengonsumsi suplemen Asam Folat 400 mcg setiap hari untuk mencegah defek tabung saraf janin.";
    } else if (weeks >= 13 && weeks < 28) {
      adviceText = "Selamat! Anda memasuki Trimester Kedua. Tingkat mual biasanya berkurang. Fokus pada kalsium, zat besi, pemeriksaan USG skrining anatomi janin, dan penuhi cairan harian.";
    } else if (weeks >= 28 && weeks <= 42) {
      adviceText = "Anda di Trimester Ketiga. Kepala bayi bersiap turun ke jalan lahir. Kurangi aktivitas lelah berlebih, persiapkan barang persalinan, dan lakukan kontrol dokter kandungan seminggu sekali.";
    } else {
      adviceText = "Perkiraan HPL telah terlampaui. Disarankan berkonsultasi secepatnya dengan dr. Linda Wijaya, Sp.OG untuk mengantisipasi ketuban pecah dini atau induksi medis.";
    }

    setDueDateResult({
      hpl: formattedHPL,
      gestation: weeks < 0 ? 0 : weeks,
      advice: adviceText,
    });
  };

  return (
    <div className="max-w-7xl mx-auto px-4 py-12 animate-fade-in">
      {/* Title Header */}
      <div className="text-center mb-16">
        <span className="text-xs font-bold text-brand-600 tracking-widest uppercase block mb-1">Katalog Medis Pratama</span>
        <h1 className="text-3xl md:text-5xl font-extrabold text-slate-800 tracking-tight leading-none mb-4">
          Solusi Kesehatan Terpadu untuk Keluarga Anda
        </h1>
        <p className="text-slate-500 max-w-2xl mx-auto text-sm md:text-base">
          Nikmati aneka poliklinik medis berspesifikasi tinggi, lengkap dengan apotek 
          dan laboratorium terintegrasi cepat guna menjawab semua keluhan medis Anda.
        </p>
      </div>

      {/* Services Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-20">
        {servicesList.map((service) => {
          const Icon = service.icon;
          return (
            <div
              key={service.id}
              className="bg-white p-6 rounded-2xl border border-slate-100 flex flex-col justify-between hover:shadow-xl hover:border-brand-200 transition-all group"
            >
              <div>
                <div className="flex items-center gap-3 mb-4">
                  <div className={`p-3 rounded-lg border shrink-0 ${service.color}`}>
                    <Icon className="w-6 h-6" />
                  </div>
                  <h3 className="text-lg font-bold text-slate-800 group-hover:text-brand-600 transition-colors">
                    {service.title}
                  </h3>
                </div>
                <p className="text-sm text-slate-500 leading-relaxed mb-6">
                  {service.description}
                </p>
                <div className="border-t border-slate-50 pt-4">
                  <span className="text-[11px] uppercase tracking-widest font-extrabold text-slate-400 block mb-3">Tindakan Khusus</span>
                  <ul className="flex flex-col gap-2.5">
                    {service.features.map((feature, idx) => (
                      <li key={idx} className="flex items-start gap-2.5 text-xs text-slate-600">
                        <div className="bg-emerald-500 text-white rounded-full p-0.5 mt-0.5">
                          <Check className="w-3 h-3" />
                        </div>
                        <span className="font-medium">{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
              <div className="mt-8 pt-4 border-t border-slate-50">
                <button
                  onClick={onOpenBooking}
                  className="w-full text-center bg-brand-50 hover:bg-brand-100 text-brand-700 font-extrabold py-2.5 px-4 rounded-xl text-xs transition-colors flex items-center justify-center gap-1 cursor-pointer"
                >
                  Daftar Poli Ini
                  <ChevronRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          );
        })}
      </div>

      <hr className="border-slate-100 my-16" />

      {/* Interactive Tool Section - Calculators */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start bg-slate-50 p-8 rounded-3xl border border-slate-100/60 shadow-xs">
        
        {/* BMI Calculator */}
        <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm">
          <div className="flex items-center gap-2 mb-4 border-b border-slate-100 pb-3">
            <Calculator className="w-5 h-5 text-brand-600" />
            <h3 className="text-lg font-extrabold text-slate-800">Kalkulator IMT Mandiri (BMI)</h3>
          </div>
          <p className="text-xs text-slate-500 leading-relaxed mb-6">
            Pemeriksaan Indeks Massa Tubuh (IMT) membantu memperkirakan rentang berat ideal 
            tubuh Anda guna mencegah diabetes atau penyakit kardiorespirasi kronis.
          </p>

          <form onSubmit={calculateBMI} className="flex flex-col gap-4">
            <div className="grid grid-cols-2 gap-4">
              <div className="flex flex-col gap-1.5 text-left">
                <label className="text-xs font-bold text-slate-600">Berat Badan (kg)</label>
                <input
                  type="number"
                  placeholder="Contoh: 65"
                  value={weight}
                  onChange={(e) => setWeight(e.target.value)}
                  className="w-full py-2 px-3 border border-slate-200 rounded-lg text-sm bg-slate-50/50 focus:bg-white focus:outline-none focus:ring-1 focus:ring-brand-500"
                  required
                />
              </div>
              <div className="flex flex-col gap-1.5 text-left">
                <label className="text-xs font-bold text-slate-600">Tinggi Badan (cm)</label>
                <input
                  type="number"
                  placeholder="Contoh: 170"
                  value={height}
                  onChange={(e) => setHeight(e.target.value)}
                  className="w-full py-2 px-3 border border-slate-200 rounded-lg text-sm bg-slate-50/50 focus:bg-white focus:outline-none focus:ring-1 focus:ring-brand-500"
                  required
                />
              </div>
            </div>

            <button
              type="submit"
              className="w-full bg-brand-600 hover:bg-brand-700 text-white font-bold py-2.5 rounded-xl text-xs transition-colors cursor-pointer"
            >
              Hitung Skor IMT Anda
            </button>
          </form>

          {/* BMI Result Overlay */}
          {bmiResult && (
            <div className={`mt-6 p-4 rounded-xl border animate-fade-in ${bmiResult.color}`}>
              <div className="flex justify-between items-center mb-1">
                <span className="text-xs font-bold uppercase tracking-wider">Hasil Diagnosis IMT</span>
                <span className="text-2xl font-extrabold">{bmiResult.score}</span>
              </div>
              <div className="text-sm font-extrabold">{bmiResult.category}</div>
              <p className="text-xs mt-2 leading-relaxed opacity-90">{bmiResult.description}</p>
            </div>
          )}
        </div>

        {/* Due Date Pregnancy Calculator */}
        <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm font-sans">
          <div className="flex items-center gap-2 mb-4 border-b border-slate-100 pb-3">
            <Baby className="w-5 h-5 text-rose-500" />
            <h3 className="text-lg font-extrabold text-slate-800">Estimasi Kelahiran (Kalkulator HPL)</h3>
          </div>
          <p className="text-xs text-slate-500 leading-relaxed mb-6">
            Kalkulator Hari Perkiraan Lahir (HPL) didasarkan pada rumus Naegele menggunakan 
            Hari Pertama Haid Terakhir (HPHT) guna mendukung perencanaan menyambut buah hati.
          </p>

          <form onSubmit={calculateDueDate} className="flex flex-col gap-4">
            <div className="flex flex-col gap-1.5 text-left">
              <label className="text-xs font-bold text-slate-600">Pilih Tanggal Pertama Haid Terakhir (HPHT)</label>
              <input
                type="date"
                value={hpht}
                onChange={(e) => setHpht(e.target.value)}
                className="w-full py-2 px-3 border border-slate-200 rounded-lg text-sm bg-slate-50/50 focus:bg-white focus:outline-none focus:ring-1 focus:ring-brand-500"
                required
              />
            </div>

            <button
              type="submit"
              className="w-full bg-rose-500 hover:bg-rose-600 text-white font-bold py-2.5 rounded-xl text-xs transition-colors cursor-pointer"
            >
              Estimasi Tanggal HPL Saya
            </button>
          </form>

          {/* Pregnancy Result Overlay */}
          {dueDateResult && (
            <div className="mt-6 p-4 rounded-xl bg-rose-50 border border-rose-100 text-rose-800 animate-fade-in">
              <div className="flex flex-col gap-1">
                <span className="text-xs font-bold uppercase tracking-wider text-rose-500">Estimasi Hari Kelahiran (HPL)</span>
                <span className="text-lg font-extrabold text-rose-900">{dueDateResult.hpl}</span>
              </div>
              <div className="text-xs font-semibold mt-2 text-rose-700">
                Usia Kandungan Anda Saat Ini: <span className="font-extrabold text-rose-900">{dueDateResult.gestation} Minggu</span>
              </div>
              <p className="text-xs mt-2 leading-relaxed text-slate-700">{dueDateResult.advice}</p>
            </div>
          )}
        </div>

      </div>
    </div>
  );
};
