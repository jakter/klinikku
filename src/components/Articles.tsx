import React, { useState } from "react";
import { Search, Calendar, Clock, ArrowRight, BookOpen, X, Sparkles, Send, CheckCircle2 } from "lucide-react";
import { Article } from "../types";
import { articlesData } from "../data/articles";

export const Articles: React.FC = () => {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("Semua");
  const [selectedArticle, setSelectedArticle] = useState<Article | null>(null);
  
  // Newsletter Sign-Up State
  const [emailInput, setEmailInput] = useState("");
  const [subscribeStatus, setSubscribeStatus] = useState<boolean>(false);

  const categories = ["Semua", "Nutrisi", "Gigi & Mulut", "Kesehatan Ibu", "Gaya Hidup", "Tips Harian"];

  const filteredArticles = articlesData.filter((article) => {
    const matchesSearch = article.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          article.summary.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          article.tags.some(t => t.toLowerCase().includes(searchQuery.toLowerCase()));

    const matchesCategory = selectedCategory === "Semua" || article.category === selectedCategory;

    return matchesSearch && matchesCategory;
  });

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!emailInput || !emailInput.includes("@")) {
      alert("Silakan masukkan alamat email yang valid.");
      return;
    }
    setSubscribeStatus(true);
    setEmailInput("");
    setTimeout(() => {
      setSubscribeStatus(false);
    }, 4500);
  };

  // Find the featured article
  const featuredArticle = articlesData.find(a => a.id === "art-featured") || articlesData[0];

  return (
    <div className="max-w-7xl mx-auto px-4 py-12 animate-fade-in">
      {/* Title Header */}
      <div className="text-center mb-12">
        <span className="text-xs font-bold text-brand-600 tracking-widest uppercase block mb-1">Edukasi & Portal Informasi</span>
        <h1 className="text-3xl md:text-5xl font-extrabold text-slate-800 tracking-tight leading-none mb-4">
          Wawasan Kesehatan Terpercaya
        </h1>
        <p className="text-slate-500 max-w-2xl mx-auto text-sm md:text-base">
          Temukan koleksi artikel kesehatan mutakhir, panduan gizi seimbang, dan tips 
          pencegahan penyakit dari tim dokter andalan kami demi kesejahteraan Anda sekeluarga.
        </p>
      </div>

      {/* Filter and Search Section */}
      <div className="bg-white p-4 rounded-2xl border border-slate-100 flex flex-col md:flex-row gap-4 items-center justify-between mb-12 shadow-xs">
        {/* Category filters */}
        <div className="flex flex-wrap gap-1.5 w-full md:w-auto">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-3.5 py-1.5 rounded-lg text-xs md:text-sm font-semibold transition-all cursor-pointer ${
                selectedCategory === cat
                  ? "bg-brand-500 text-white shadow-xs"
                  : "bg-slate-50 hover:bg-slate-100 text-slate-600"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Article Search Bar */}
        <div className="relative w-full md:w-80">
          <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4.5 h-4.5 text-slate-400" />
          <input
            type="text"
            placeholder="Cari artikel kesehatan..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-10 pr-4 py-2 border border-slate-200 rounded-xl text-xs md:text-sm bg-slate-50/50 focus:bg-white focus:outline-none focus:ring-1 focus:ring-brand-500"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* Main Feed Column */}
        <div className="lg:col-span-8 flex flex-col gap-10">
          {/* Featured Article Hero (only visible if searching is resetting or category matches Tips Harian/Semua) */}
          {selectedCategory === "Semua" && !searchQuery && (
            <div
              onClick={() => setSelectedArticle(featuredArticle)}
              className="bg-white rounded-2xl border border-slate-100 overflow-hidden shadow-xs hover:border-brand-200 transition-all cursor-pointer group"
              id="article-featured-card"
            >
              <div className="grid grid-cols-1 md:grid-cols-12">
                <div className="md:col-span-6 h-64 md:h-full relative overflow-hidden">
                  <img
                    src={featuredArticle.image}
                    alt={featuredArticle.title}
                    className="w-full h-full object-cover group-hover:scale-[1.02] transition-transform duration-500"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute top-4 left-4 bg-brand-500 text-white font-extrabold text-[10px] px-3 py-1 rounded-md uppercase tracking-wider">
                    Sorotan Utama
                  </div>
                </div>
                
                <div className="md:col-span-6 p-6 md:p-8 flex flex-col justify-between text-left">
                  <div>
                    <span className="text-[10px] inline-block uppercase tracking-widest font-extrabold text-brand-600 mb-2">
                      {featuredArticle.category}
                    </span>
                    <h2 className="text-xl md:text-2xl font-extrabold text-slate-800 group-hover:text-brand-600 transition-colors leading-tight">
                      {featuredArticle.title}
                    </h2>
                    <p className="text-sm text-slate-500 mt-3 leading-relaxed">
                      {featuredArticle.summary}
                    </p>
                  </div>

                  <div className="mt-8 pt-6 border-t border-slate-50 flex items-center justify-between">
                    <div className="flex items-center gap-2.5">
                      <img
                        src={featuredArticle.authorAvatar}
                        alt={featuredArticle.author}
                        className="w-8 h-8 rounded-full border border-slate-100"
                        referrerPolicy="no-referrer"
                      />
                      <div>
                        <div className="text-xs font-bold text-slate-700">{featuredArticle.author}</div>
                        <div className="text-[10px] text-slate-400 font-semibold">{featuredArticle.authorRole}</div>
                      </div>
                    </div>
                    <span className="text-xs font-bold text-brand-600 flex items-center gap-1 group-hover:translate-x-1 transition-transform">
                      Baca Selengkapnya
                      <ArrowRight className="w-3.5 h-3.5" />
                    </span>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Articles Grid list */}
          {filteredArticles.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {filteredArticles
                .filter(a => a.id !== "art-featured" || (selectedCategory !== "Semua" || searchQuery))
                .map((article) => (
                  <div
                    key={article.id}
                    onClick={() => setSelectedArticle(article)}
                    className="bg-white rounded-2xl border border-slate-100 overflow-hidden flex flex-col justify-between text-left hover:shadow-md hover:border-brand-200 transition-all cursor-pointer group"
                  >
                    <div>
                      {/* Image header */}
                      <div className="h-44 relative overflow-hidden">
                        <img
                          src={article.image}
                          alt={article.title}
                          className="w-full h-full object-cover group-hover:scale-[1.02] transition-transform duration-500"
                          referrerPolicy="no-referrer"
                        />
                        <div className="absolute top-3 left-3 bg-white/90 backdrop-blur-xs text-[10px] font-extrabold text-slate-600 px-2 rounded">
                          {article.category}
                        </div>
                      </div>

                      {/* Info body */}
                      <div className="p-5">
                        <div className="flex items-center gap-3 text-[10px] text-slate-400 font-bold mb-2">
                          <span className="flex items-center gap-1">
                            <Calendar className="w-3.5 h-3.5" />
                            {article.date}
                          </span>
                          <span>•</span>
                          <span className="flex items-center gap-1">
                            <Clock className="w-3.5 h-3.5" />
                            {article.readTime}
                          </span>
                        </div>
                        
                        <h3 className="text-base font-extrabold text-slate-800 group-hover:text-brand-600 transition-colors leading-snug">
                          {article.title}
                        </h3>
                        
                        <p className="text-xs text-slate-500 mt-2 line-clamp-2 leading-relaxed">
                          {article.summary}
                        </p>
                      </div>
                    </div>

                    {/* Author footer */}
                    <div className="p-5 pt-0 border-t border-slate-50/50 mt-4 flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <img
                          src={article.authorAvatar}
                          alt={article.author}
                          className="w-7 h-7 rounded-full border border-slate-100"
                          referrerPolicy="no-referrer"
                        />
                        <span className="text-[11px] font-bold text-slate-600">{article.author}</span>
                      </div>
                      
                      <span className="text-[10px] font-bold text-brand-600 flex items-center gap-1 hover:underline">
                        Baca
                        <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
                      </span>
                    </div>
                  </div>
                ))}
            </div>
          ) : (
            <div className="text-center bg-slate-50 border border-dashed border-slate-200 rounded-2xl py-12 px-4">
              <BookOpen className="w-8 h-8 text-slate-300 mx-auto mb-3" />
              <h3 className="font-bold text-slate-700">Artikel tidak ditemukan</h3>
              <p className="text-xs text-slate-500 mt-1">
                Kata kunci atau filter kategori Anda tidak sesuai dengan pustaka artikel kami.
              </p>
            </div>
          )}
        </div>

        {/* Sidebar Newsletter widgets */}
        <div className="lg:col-span-4 flex flex-col gap-6">
          {/* Newsletter Box */}
          <div className="bg-gradient-to-br from-brand-600 to-brand-700 text-white p-6 rounded-2xl shadow-xs text-left relative overflow-hidden">
            <div className="absolute right-[-10px] bottom-[-10px] opacity-10">
              <Sparkles className="w-32 h-32" />
            </div>
            
            <h3 className="text-lg font-bold mb-2">Pustaka Mingguan Sehat</h3>
            <p className="text-xs text-brand-100 leading-relaxed mb-6">
              Dapatkan edukasi medis gratis, info pencegahan virus, dan resep nutrisi anak 
              dari para dokter spesialis kami langsung ke inbox email Anda setiap hari Senin.
            </p>

            {subscribeStatus ? (
              <div className="bg-transparent border border-brand-400 bg-brand-500/30 p-4 rounded-xl flex items-start gap-2.5 text-white animate-fade-in">
                <CheckCircle2 className="w-4.5 h-4.5 text-emerald-300 shrink-0 mt-0.5" />
                <div className="text-xs font-semibold leading-relaxed">
                  Langganan Berhasil! Silakan periksa inbox email pendaftaran Anda segera untuk verifikasi.
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubscribe} className="flex flex-col gap-2.5">
                <input
                  type="email"
                  placeholder="Masukkan alamat email Anda"
                  value={emailInput}
                  onChange={(e) => setEmailInput(e.target.value)}
                  className="w-full py-2.5 px-3 bg-white/10 focus:bg-white focus:text-slate-800 placeholder-teal-100 border border-white/20 focus:outline-none focus:ring-1 focus:ring-white rounded-lg text-xs md:text-sm text-white"
                  required
                />
                <button
                  type="submit"
                  className="w-full bg-white hover:bg-slate-50 text-brand-700 font-extrabold py-2.5 rounded-lg text-xs md:text-sm shadow flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
                >
                  <Send className="w-4 h-4" />
                  Daftar Newsletter
                </button>
              </form>
            )}
          </div>

          {/* Quick FAQ Box */}
          <div className="bg-white p-6 rounded-2xl border border-slate-100 text-left">
            <h3 className="text-sm font-extrabold text-slate-800 uppercase tracking-wider mb-4">FAQ Klinik Pratama</h3>
            <div className="flex flex-col gap-4">
              <div>
                <h4 className="text-xs font-bold text-slate-700">Apakah rujukan BPJS berlaku di sini?</h4>
                <p className="text-xs text-slate-500 mt-1 leading-relaxed">
                  Klinik kami melayani asuransi swasta utama dan pasien umum mandiri. Untuk BPJS, kami melayani rujukan pertama tingkat faskes primer tertentu.
                </p>
              </div>
              <div>
                <h4 className="text-xs font-bold text-slate-700">Kapan hasil tes Lab dapat diambil?</h4>
                <p className="text-xs text-slate-500 mt-1 leading-relaxed">
                  Untuk panel kolesterol, glukosa, dan darah lengkap, hanya memerlukan waktu 45-60 menit setelah pengambilan spesimen darah.
                </p>
              </div>
            </div>
          </div>
        </div>

      </div>

      {/* Detailed Article Modal (Shows up on clicking an article) */}
      {selectedArticle && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-xs overflow-y-auto animate-fade-in" id="article-detail-modal">
          <div className="bg-white rounded-2xl max-w-3xl w-full max-h-[85vh] overflow-y-auto shadow-2xl border border-slate-100 animate-fade-in">
            {/* Modal Header banner */}
            <div className="sticky top-0 bg-white border-b border-slate-100 z-10 px-6 py-4 flex justify-between items-center">
              <span className="text-xs font-bold uppercase tracking-widest text-brand-600">
                Laman Artikel: {selectedArticle.category}
              </span>
              <button
                onClick={() => setSelectedArticle(null)}
                className="text-slate-400 hover:text-slate-700 hover:bg-slate-50 p-2 rounded-lg transition-colors cursor-pointer"
                id="btn-close-article-modal"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Modal Body Scroll area */}
            <div className="p-6 md:p-8 text-left">
              <h1 className="text-2xl md:text-3xl font-extrabold text-slate-900 leading-tight">
                {selectedArticle.title}
              </h1>

              {/* Author & date card */}
              <div className="flex items-center gap-4 py-4 my-5 border-y border-slate-100">
                <img
                  src={selectedArticle.authorAvatar}
                  alt={selectedArticle.author}
                  className="w-10 h-10 rounded-full border border-slate-200"
                  referrerPolicy="no-referrer"
                />
                <div>
                  <div className="text-xs font-extrabold text-slate-800">{selectedArticle.author}</div>
                  <div className="text-[10px] text-slate-400 font-semibold">{selectedArticle.authorRole}</div>
                </div>
                <div className="ml-auto text-[10px] text-slate-400 font-bold flex flex-col items-end">
                  <span>DITERBITKAN:</span>
                  <span>{selectedArticle.date} ({selectedArticle.readTime})</span>
                </div>
              </div>

              {/* Featured image */}
              <div className="rounded-xl overflow-hidden shadow-xs h-72 mb-6">
                <img
                  src={selectedArticle.image}
                  alt={selectedArticle.title}
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
              </div>

              {/* Article Content paragraphs */}
              <div className="flex flex-col gap-4 text-sm text-slate-700 leading-relaxed font-sans">
                {selectedArticle.content.map((para, i) => (
                  <p key={i}>{para}</p>
                ))}
              </div>

              {/* Tags panel */}
              <div className="mt-8 pt-6 border-t border-slate-100 flex flex-wrap gap-2">
                <span className="text-xs font-bold text-slate-400 mr-2 uppercase self-center">KATA KUNCI:</span>
                {selectedArticle.tags.map((tag) => (
                  <span key={tag} className="text-xs bg-slate-100 font-semibold text-slate-600 px-3 py-1 rounded-full">
                    #{tag}
                  </span>
                ))}
              </div>

              {/* Medical Review Disclaimer */}
              <div className="mt-8 bg-brand-50/50 p-4 rounded-xl border border-brand-100/60 text-xs text-brand-800 leading-relaxed">
                <strong>Sanggahan Medis:</strong> Seluruh artikel pendidikan di portal Klinik Pratama disunting oleh tim spesialis terakreditasi kami untuk menyebarkan edukasi hidup sehat. Informasi ini bersifat promotif & preventif, dan bukan pengganti diagnosis klinis tatap muka dari fasilitas gawat darurat atau apoteker Anda.
              </div>
            </div>
            
            {/* Modal footer Close button */}
            <div className="bg-slate-50 px-6 py-4 flex justify-end">
              <button
                onClick={() => setSelectedArticle(null)}
                className="bg-slate-700 hover:bg-slate-800 text-white font-bold py-2.5 px-6 rounded-xl text-xs transition-transform transform active:scale-95 cursor-pointer"
              >
                Tutup Jendela Baca
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
