
import React, { useState } from 'react';
import { analyzeLaunchReadiness } from '../services/geminiService';
import { ReadinessResult } from '../types';
import { BarChart3, ShieldAlert, CheckCircle, Loader2, Zap, LayoutGrid } from 'lucide-react';
import { translations } from '../translations';

interface NeedsCalculatorProps {
  lang: 'EN' | 'AR';
}

const NeedsCalculator: React.FC<NeedsCalculatorProps> = ({ lang }) => {
  const [description, setDescription] = useState('');
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<ReadinessResult | null>(null);
  const t = translations[lang];

  const handleAnalyze = async () => {
    if (!description.trim()) return;
    setLoading(true);
    try {
      // Future: Pass lang to analysis service if we want Arabic response
      const data = await analyzeLaunchReadiness(description);
      setResult(data);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-7xl mx-auto">
      <div className="bg-[#1A1A1A] rounded-[3rem] p-10 md:p-16 border border-white/5 relative overflow-hidden shadow-2xl">
        {/* Abstract Background */}
        <div className={`absolute top-0 ${lang === 'AR' ? 'left-0' : 'right-0'} w-96 h-96 bg-amber/5 rounded-full blur-[100px] -mt-48 ${lang === 'AR' ? '-ml-48' : '-mr-48'}`}></div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 relative z-10">
          <div className="lg:col-span-5 space-y-8">
            <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-amber/10 border border-amber/20">
              <Zap size={14} className="text-amber" />
              <span className="text-[10px] font-black text-amber uppercase tracking-widest">{t.needs.eyebrow}</span>
            </div>

            <h2 className="text-4xl md:text-5xl font-black text-white leading-tight">{t.needs.titleStart} <span className="text-amber">{t.needs.titleEnd}</span> {t.needs.titleSuffix}</h2>
            <p className="text-white/40 font-light leading-relaxed text-lg">
              {t.needs.desc}
            </p>

            <div className="space-y-6">
              <div className="relative">
                <textarea
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  placeholder={t.needs.placeholder}
                  className="w-full h-48 p-8 bg-charcoal border border-white/5 rounded-[2rem] focus:border-amber/50 outline-none transition-all resize-none text-white/80 placeholder:text-white/10 font-light text-lg"
                />
              </div>
              <button
                onClick={handleAnalyze}
                disabled={loading || !description.trim()}
                className="w-full py-5 bg-amber text-charcoal rounded-2xl font-black uppercase tracking-[0.2em] hover:bg-white transition-all transform hover:scale-[1.02] active:scale-[0.98] disabled:opacity-30 disabled:hover:scale-100"
              >
                {loading ? (
                  <div className="flex items-center justify-center space-x-3">
                    <Loader2 size={20} className="animate-spin" />
                    <span>{t.needs.crunching}</span>
                  </div>
                ) : (
                  <span>{t.needs.generate}</span>
                )}
              </button>
            </div>
          </div>

          <div className="lg:col-span-7 bg-charcoal/40 rounded-[2.5rem] border border-white/5 p-10 flex flex-col justify-center min-h-[500px]">
            {result ? (
              <div className="space-y-12 animate-in fade-in slide-in-from-right-8 duration-700">
                <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
                  <div className="space-y-2">
                    <span className="text-white/30 text-xs font-black uppercase tracking-[0.3em]">{t.needs.marketReadiness}</span>
                    <p className="text-7xl font-black text-white tracking-tighter">{result.score}%</p>
                  </div>
                  <div className="px-6 py-2 rounded-full border border-amber/20 bg-amber/5 text-amber text-xs font-black uppercase tracking-widest">
                    {result.status}
                  </div>
                </div>

                <div className="h-2 w-full bg-white/5 rounded-full overflow-hidden">
                  <div
                    className="bg-gradient-to-r from-amber to-amber/50 h-full transition-all duration-1000"
                    style={{ width: `${result.score}%` }}
                  />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
                  <div className="space-y-6">
                    <div className="flex items-center space-x-3 border-b border-white/5 pb-3">
                      <ShieldAlert size={18} className="text-red-400" />
                      <h4 className="text-white font-bold text-sm uppercase tracking-widest">{t.needs.criticalGaps}</h4>
                    </div>
                    <ul className="space-y-4">
                      {result.gaps.map((gap, i) => (
                        <li key={i} className="flex items-start space-x-3 group">
                          <div className="w-1.5 h-1.5 rounded-full bg-amber mt-1.5 group-hover:scale-150 transition-transform"></div>
                          <span className="text-white/50 text-sm font-light italic leading-snug">{gap}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div className="space-y-6">
                    <div className="flex items-center space-x-3 border-b border-white/5 pb-3">
                      <LayoutGrid size={18} className="text-amber" />
                      <h4 className="text-white font-bold text-sm uppercase tracking-widest">{t.needs.actionPlan}</h4>
                    </div>
                    <ul className="space-y-4">
                      {result.recommendations.map((rec, i) => (
                        <li key={i} className="flex items-start space-x-3 group">
                          <CheckCircle size={14} className="text-white/20 mt-0.5 group-hover:text-amber transition-colors" />
                          <span className="text-white/50 text-sm font-light leading-snug">{rec}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            ) : (
              <div className="flex flex-col items-center justify-center text-center p-12 space-y-8">
                <div className="w-24 h-24 bg-white/5 rounded-full flex items-center justify-center text-white/10">
                  <BarChart3 size={48} />
                </div>
                <div className="space-y-2">
                  <p className="text-white/40 font-light text-lg italic">{t.needs.awaiting}</p>
                  <p className="text-[10px] text-amber/30 font-black uppercase tracking-[0.4em]">{t.needs.standby}</p>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default NeedsCalculator;
