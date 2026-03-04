"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Search, Loader2, Star, TrendingUp, TrendingDown, Minus, Sparkles, Film, PlayCircle } from "lucide-react";
import { MovieInsight } from "@/types/movies";

export default function Home() {
  const [imdbId, setImdbId] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [data, setData] = useState<MovieInsight | null>(null);

  const handleSearch = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!imdbId.trim() || !imdbId.startsWith("tt")) {
      setError("Please enter a valid IMDb ID (e.g., tt0133093)");
      return;
    }
    setError("");
    setLoading(true);
    setData(null);
    try {
      const res = await fetch(`/api/analyze?id=${imdbId}`);
      if (!res.ok) throw new Error("Failed to fetch data");
      const result = await res.json();
      if (result.error) throw new Error(result.error);
      setData(result);
    } catch (err: any) {
      setError(err.message || "An unexpected error occurred.");
    } finally {
      setLoading(false);
    }
  };

  const getSentimentIcon = (classification: string) => {
    switch (classification) {
      case "positive": return <TrendingUp className="text-emerald-400 w-5 h-5 drop-shadow-[0_0_8px_rgba(52,211,153,0.8)]" />;
      case "negative": return <TrendingDown className="text-rose-500 w-5 h-5 drop-shadow-[0_0_8px_rgba(244,63,94,0.8)]" />;
      default: return <Minus className="text-amber-400 w-5 h-5 drop-shadow-[0_0_8px_rgba(251,191,36,0.8)]" />;
    }
  };

  return (
    <main className="min-h-screen bg-[#050505] text-slate-200 flex flex-col items-center overflow-x-hidden relative selection:bg-indigo-500/30 font-sans">
      
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-indigo-600/10 blur-[120px] rounded-full mix-blend-screen animate-pulse"></div>
        <div className="absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] bg-purple-600/10 blur-[150px] rounded-full mix-blend-screen"></div>
        <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-10 mix-blend-overlay"></div>
      </div>

      <div className="w-full max-w-5xl mt-16 p-6 z-10">
        
        <motion.div 
          initial={{ y: -30, opacity: 0 }} 
          animate={{ y: 0, opacity: 1 }} 
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="text-center mb-16"
        >
          <motion.div 
            whileHover={{ scale: 1.05 }}
            className="inline-flex justify-center mb-6 relative group"
          >
            <div className="absolute inset-0 bg-gradient-to-tr from-indigo-500 to-purple-500 blur-xl opacity-30 group-hover:opacity-50 transition-opacity rounded-full"></div>
            <div className="p-4 bg-white/5 rounded-2xl border border-white/10 backdrop-blur-xl relative z-10 shadow-2xl">
              <Film className="w-8 h-8 text-transparent bg-clip-text bg-gradient-to-br from-indigo-400 to-purple-400" stroke="url(#gradient)" />
              <svg width="0" height="0">
                <linearGradient id="gradient" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop stopColor="#818cf8" offset="0%" />
                  <stop stopColor="#c084fc" offset="100%" />
                </linearGradient>
              </svg>
            </div>
          </motion.div>
          <h1 className="text-5xl md:text-7xl font-bold mb-6 tracking-tight text-transparent bg-clip-text bg-gradient-to-b from-white via-slate-200 to-slate-500 drop-shadow-sm">
            Cinematic Intelligence
          </h1>
          <p className="text-slate-400 text-lg md:text-xl max-w-2xl mx-auto font-medium">
            Enter an IMDb ID to unlock deep AI audience insights, refined plots, and key cast details.
          </p>
        </motion.div>

        <motion.form 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.5 }}
          onSubmit={handleSearch} 
          className="relative flex items-center w-full max-w-2xl mx-auto mb-16 group z-20"
        >
          <div className="absolute -inset-1 bg-gradient-to-r from-indigo-500 via-purple-500 to-indigo-500 rounded-full blur-md opacity-20 group-hover:opacity-40 transition duration-500"></div>
          <div className="relative flex w-full">
            <Search className="absolute left-6 top-1/2 -translate-y-1/2 w-6 h-6 text-indigo-400/70" />
            <input
              type="text"
              placeholder="e.g., tt0133093"
              value={imdbId}
              onChange={(e) => setImdbId(e.target.value)}
              className="w-full bg-[#0a0a0a]/80 border border-white/10 backdrop-blur-2xl rounded-full py-5 pl-16 pr-40 focus:outline-none focus:border-indigo-500/50 focus:ring-1 focus:ring-indigo-500/50 transition-all text-lg text-white placeholder:text-slate-500 shadow-2xl"
            />
            <button
              type="submit"
              disabled={loading}
              className="absolute right-2 top-1/2 -translate-y-1/2 bg-gradient-to-r from-indigo-600 to-purple-600 text-white hover:shadow-[0_0_20px_rgba(79,70,229,0.4)] px-8 py-3 rounded-full font-bold transition-all disabled:opacity-50 disabled:grayscale flex items-center justify-center min-w-[130px] overflow-hidden"
            >
              {loading ? <Loader2 className="w-6 h-6 animate-spin" /> : "Analyze"}
            </button>
          </div>
        </motion.form>

        <AnimatePresence>
          {error && (
            <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.95 }} className="text-rose-400 text-center mb-8 bg-rose-500/10 py-4 rounded-2xl border border-rose-500/20 max-w-2xl mx-auto font-medium shadow-lg backdrop-blur-md">
              {error}
            </motion.div>
          )}
        </AnimatePresence>

        <AnimatePresence mode="wait">
          {data && (
            <motion.div
              key="result-card"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -30 }}
              transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
              className="relative w-full"
            >
              <div className="bg-[#0a0a0c]/90 border border-white/5 rounded-[2.5rem] p-8 md:p-12 flex flex-col md:flex-row gap-12 shadow-[0_30px_80px_rgba(0,0,0,0.8)] backdrop-blur-3xl relative overflow-hidden">
                
                <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-indigo-500/30 to-transparent"></div>
                
                <div className="w-full md:w-80 flex-shrink-0 z-10">
                  <div className="relative group rounded-3xl overflow-hidden shadow-[0_20px_50px_rgba(0,0,0,0.5)] border border-white/10 bg-zinc-900 aspect-[2/3]">
                    <img
                      src={data.poster}
                      alt={`${data.title} poster`}
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0c] via-transparent to-transparent opacity-80"></div>
                  </div>
                </div>

                <div className="flex-1 space-y-8 z-10 flex flex-col justify-center">
                  
                  <div>
                    <h2 className="text-4xl md:text-5xl font-bold text-white tracking-tight leading-tight mb-3">
                      {data.title} <span className="text-slate-500 text-3xl font-normal tracking-normal align-middle">({data.year})</span>
                    </h2>
                    <div className="flex items-center gap-3 mt-4">
                      <div className="flex items-center gap-2 bg-yellow-500/10 px-4 py-2 rounded-xl border border-yellow-500/20 backdrop-blur-sm">
                        <Star className="w-5 h-5 text-yellow-400 drop-shadow-[0_0_8px_rgba(250,204,21,0.5)]" fill="currentColor" />
                        <span className="font-bold text-yellow-400 text-lg tracking-wide">{data.rating} <span className="text-yellow-500/50 text-sm font-medium">/ 10</span></span>
                      </div>
                    </div>
                  </div>

                  <div className="space-y-6">
                    <div className="bg-white/[0.02] hover:bg-white/[0.04] transition-colors p-6 rounded-2xl border border-white/5">
                      <h3 className="text-xs font-bold text-indigo-400 uppercase tracking-widest mb-3 flex items-center gap-2">
                        <PlayCircle className="w-4 h-4" /> Refined Plot
                      </h3>
                      <p className="text-slate-300 leading-relaxed text-lg font-medium">{data.plot}</p>
                    </div>

                    <div className="bg-white/[0.02] hover:bg-white/[0.04] transition-colors p-6 rounded-2xl border border-white/5">
                      <h3 className="text-xs font-bold text-purple-400 uppercase tracking-widest mb-3 flex items-center gap-2">
                        <Sparkles className="w-4 h-4" /> Leading Cast
                      </h3>
                      <p className="text-slate-300 text-lg font-medium">{data.cast}</p>
                    </div>
                  </div>

                  <div className="p-8 bg-gradient-to-br from-indigo-900/20 to-purple-900/10 rounded-3xl border border-indigo-500/20 relative overflow-hidden group shadow-2xl mt-4">
                    <div className="absolute top-0 right-0 w-64 h-64 bg-indigo-500/10 rounded-full blur-[80px] -mr-20 -mt-20 pointer-events-none transition-all duration-700 group-hover:bg-indigo-500/20"></div>
                    <div className="relative z-10">
                      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
                        <h3 className="text-sm font-bold text-white uppercase tracking-widest opacity-90">Audience Verdict</h3>
                        <div className="flex items-center gap-2 px-5 py-2 bg-black/40 rounded-full border border-white/10 shadow-inner w-fit">
                          {getSentimentIcon(data.sentimentClassification)}
                          <span className="text-sm font-bold capitalize text-white tracking-wider">{data.sentimentClassification}</span>
                        </div>
                      </div>
                      <p className="text-indigo-50 text-xl leading-relaxed italic font-medium drop-shadow-sm">"{data.sentimentSummary}"</p>
                    </div>
                  </div>

                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </main>
  );
}