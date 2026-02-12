
import React from 'react';
import { UserRole } from '../types';
import { Zap, ShieldCheck, Cpu, ArrowUpRight } from 'lucide-react';
import { translations } from '../translations';

interface PathfinderProps {
  onSelect: (role: UserRole) => void;
  lang: 'EN' | 'AR';
}

const Pathfinder: React.FC<PathfinderProps> = ({ onSelect, lang }) => {
  const t = translations[lang];

  const roles: { id: UserRole; title: string; subtitle: string; desc: string; icon: React.ReactNode; color: string; action: string }[] = [
    {
      id: 'Founder',
      title: t.pathfinder.roles.Founder.title,
      subtitle: t.pathfinder.roles.Founder.subtitle,
      desc: t.pathfinder.roles.Founder.desc,
      action: t.pathfinder.roles.Founder.action,
      icon: <Zap size={28} />,
      color: 'bg-slate-blue'
    },
    {
      id: 'Investor',
      title: t.pathfinder.roles.Investor.title,
      subtitle: t.pathfinder.roles.Investor.subtitle,
      desc: t.pathfinder.roles.Investor.desc,
      action: t.pathfinder.roles.Investor.action,
      icon: <ShieldCheck size={28} />,
      color: 'bg-amber'
    },
    {
      id: 'Talent',
      title: t.pathfinder.roles.Talent.title,
      subtitle: t.pathfinder.roles.Talent.subtitle,
      desc: t.pathfinder.roles.Talent.desc,
      action: t.pathfinder.roles.Talent.action,
      icon: <Cpu size={28} />,
      color: 'bg-white/10'
    }
  ];

  return (
    <div className="min-h-[90vh] flex flex-col items-center justify-center px-6 py-20 relative overflow-hidden">
      {/* Background Decorative Elements */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-slate-blue/5 rounded-full blur-[120px] -z-10"></div>

      <div className="text-center mb-20 max-w-4xl space-y-6 animate-in fade-in zoom-in duration-1000">
        <h2 className="text-amber text-sm font-black uppercase tracking-[0.4em]">{t.pathfinder.eyebrow}</h2>
        <h1 className="text-6xl md:text-8xl font-black text-white leading-tight tracking-tighter">
          {t.pathfinder.titleStart} <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber to-white">{t.pathfinder.titleEnd}</span>
        </h1>
        <p className="text-xl text-white/40 font-light max-w-2xl mx-auto leading-relaxed italic">
          {t.pathfinder.subtitle}
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 w-full max-w-7xl">
        {roles.map((role) => (
          <button
            key={role.id}
            onClick={() => onSelect(role.id)}
            className="group relative bg-[#1A1A1A] border border-white/5 hover:border-amber/30 rounded-[2.5rem] p-10 text-left transition-all duration-500 hover:shadow-[0_20px_60px_-15px_rgba(255,183,3,0.1)] hover:-translate-y-3 overflow-hidden flex flex-col"
          >
            {/* Hover Accent */}
            <div className={`absolute top-0 ${lang === 'AR' ? 'left-0' : 'right-0'} p-10 opacity-0 group-hover:opacity-100 transition-opacity`}>
              <ArrowUpRight className={`text-amber ${lang === 'AR' ? '-scale-x-100' : ''}`} size={32} />
            </div>

            <div className={`${role.id === 'Investor' ? 'bg-amber text-charcoal' : 'bg-white/5 text-amber'} w-14 h-14 rounded-2xl flex items-center justify-center mb-10 shadow-xl group-hover:scale-110 transition-transform duration-500`}>
              {role.icon}
            </div>

            <div className="space-y-2 mb-6">
              <span className="text-amber text-[10px] font-black uppercase tracking-[0.3em]">{role.subtitle}</span>
              <h3 className="text-3xl font-bold text-white tracking-tight">{role.title}</h3>
            </div>

            <p className="text-white/40 font-light leading-relaxed mb-10 flex-grow">
              {role.desc}
            </p>

            <div className="flex items-center space-x-2 text-white/20 font-black text-xs uppercase tracking-widest group-hover:text-amber transition-colors">
              <span>{role.action}</span>
              <div className="w-8 h-px bg-white/10 group-hover:bg-amber group-hover:w-16 transition-all"></div>
            </div>
          </button>
        ))}
      </div>

      <div className="mt-24 text-white/20 text-[10px] font-black uppercase tracking-[0.5em] flex items-center space-x-4">
        <span className="w-16 h-px bg-white/5"></span>
        <span>{t.pathfinder.access}</span>
        <span className="w-16 h-px bg-white/5"></span>
      </div>
    </div>
  );
};

export default Pathfinder;
