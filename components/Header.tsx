
import React from 'react';
import { UserRole } from '../types';
import { LayoutDashboard, Users, Radio, Globe, LogOut, ChevronRight } from 'lucide-react';

interface HeaderProps {
  role: UserRole;
  activeTab: 'Home' | 'Market' | 'Hub';
  onTabChange: (tab: 'Home' | 'Market' | 'Hub') => void;
  onResetRole: () => void;
  lang: 'EN' | 'AR';
  onToggleLang: () => void;
}

import { translations } from '../translations';

interface HeaderProps {
  role: UserRole;
  activeTab: 'Home' | 'Market' | 'Hub';
  onTabChange: (tab: 'Home' | 'Market' | 'Hub') => void;
  onResetRole: () => void;
  lang: 'EN' | 'AR';
  onToggleLang: () => void;
}

const Header: React.FC<HeaderProps> = ({ role, activeTab, onTabChange, onResetRole, lang, onToggleLang }) => {
  const t = translations[lang];

  return (
    <header className="sticky top-0 z-50 bg-[#121212]/90 backdrop-blur-xl border-b border-white/5 px-6 py-5">
      <div className="max-w-7xl mx-auto flex justify-between items-center">
        <div className="flex items-center space-x-4 cursor-pointer group" onClick={() => onTabChange('Home')}>
          <div className="w-10 h-10 bg-amber rounded-lg flex items-center justify-center text-charcoal font-black text-xl group-hover:rotate-12 transition-transform">
            CF
          </div>
          <span className="text-xl font-black text-white tracking-tighter uppercase">Co-Formation</span>
        </div>

        <nav className="hidden lg:flex items-center space-x-10">
          {role && (
            <>
              <button
                onClick={() => onTabChange('Home')}
                className={`text-sm font-bold uppercase tracking-widest transition-all ${activeTab === 'Home' ? 'text-amber' : 'text-white/40 hover:text-white'}`}
              >
                {t.header.dashboard}
              </button>
              <button
                onClick={() => onTabChange('Market')}
                className={`text-sm font-bold uppercase tracking-widest transition-all ${activeTab === 'Market' ? 'text-amber' : 'text-white/40 hover:text-white'}`}
              >
                {t.header.marketplace}
              </button>
            </>
          )}
          <button
            onClick={() => onTabChange('Hub')}
            className={`text-sm font-bold uppercase tracking-widest transition-all ${activeTab === 'Hub' ? 'text-amber' : 'text-white/40 hover:text-white'}`}
          >
            {t.header.events}
          </button>
        </nav>

        <div className="flex items-center space-x-6">
          <button
            onClick={onToggleLang}
            className="flex items-center space-x-2 text-xs font-bold text-white/50 hover:text-amber transition-colors border border-white/10 px-3 py-1.5 rounded-full"
          >
            <Globe size={14} />
            <span>{lang === 'EN' ? 'العربية' : 'ENGLISH'}</span>
          </button>

          {role ? (
            <div className="flex items-center space-x-4">
              <div className="h-8 w-px bg-white/10 mx-2"></div>
              <button
                onClick={onResetRole}
                className="group flex items-center space-x-2 text-white/40 hover:text-red-400 transition-colors"
                title={t.header.signOut}
              >
                <LogOut size={18} />
                <span className="text-xs font-bold uppercase tracking-tighter hidden sm:inline">{t.header.reset}</span>
              </button>
            </div>
          ) : (
            <div className="hidden sm:block text-[10px] text-amber font-black uppercase tracking-[0.2em] border-l border-white/10 pl-6">
              {t.header.slogan}
            </div>
          )}
        </div>
      </div>
    </header>
  );
};

export default Header;
