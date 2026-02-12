
import React, { useState } from 'react';
import { UserRole } from './types';
import { translations } from './translations';
import Header from './components/Header';
import Footer from './components/Footer';
import Pathfinder from './components/Pathfinder';
import NeedsCalculator from './components/NeedsCalculator';
import Marketplace from './components/Marketplace';
import Hub from './components/Hub';

const App: React.FC = () => {
  const [role, setRole] = useState<UserRole>(null);
  const [activeTab, setActiveTab] = useState<'Home' | 'Market' | 'Hub'>('Home');
  const [lang, setLang] = useState<'EN' | 'AR'>('EN');

  const t = translations[lang];

  const handleRoleSelect = (selectedRole: UserRole) => {
    setRole(selectedRole);
    setActiveTab('Home');
  };

  const toggleLang = () => setLang(prev => prev === 'EN' ? 'AR' : 'EN');

  const renderContent = () => {
    if (!role && activeTab !== 'Hub') {
      return <Pathfinder onSelect={handleRoleSelect} lang={lang} />;
    }

    switch (activeTab) {
      case 'Home':
        return (
          <div className="space-y-20 pb-20 animate-in fade-in slide-in-from-bottom-4 duration-700">
            <section className="text-center py-16 px-4">
              <h1 className="text-5xl md:text-7xl font-black text-white mb-6 tracking-tight">
                {t.home.hello} <span className="text-amber">{role ? t.role[role] : role}</span>.
              </h1>
              <p className="text-xl text-white/50 max-w-2xl mx-auto font-light leading-relaxed">
                {t.home.welcome}
              </p>
            </section>

            {role === 'Founder' && (
              <section className="px-4">
                <NeedsCalculator lang={lang} />
              </section>
            )}

            <section className="px-4">
              <div className="max-w-7xl mx-auto">
                <div className="flex justify-between items-end mb-8 border-b border-white/10 pb-4">
                  <div>
                    <h2 className="text-3xl font-bold text-white">{t.home.eliteMatches}</h2>
                    <p className="text-white/40 text-sm">{t.home.curated}</p>
                  </div>
                  <button
                    onClick={() => setActiveTab('Market')}
                    className="text-amber font-bold hover:text-white transition-colors text-sm uppercase tracking-widest"
                  >
                    {t.home.enterMarket}
                  </button>
                </div>
                <Marketplace limit={3} lang={lang} />
              </div>
            </section>

            <section className="px-4">
              <div className="max-w-7xl mx-auto">
                <div className="bg-slate-blue/20 rounded-[3rem] p-1 border border-white/5">
                  <Hub lang={lang} />
                </div>
              </div>
            </section>
          </div>
        );
      case 'Market':
        return (
          <div className="px-4 py-16 max-w-7xl mx-auto animate-in fade-in duration-500">
            <div className="mb-12">
              <h2 className="text-4xl font-bold text-white mb-2">{t.marketplace.title}</h2>
              <p className="text-white/40 italic">{t.marketplace.subtitle}</p>
            </div>
            <Marketplace lang={lang} />
          </div>
        );
      case 'Hub':
        return (
          <div className="px-4 py-16 max-w-7xl mx-auto animate-in fade-in duration-500">
            <Hub showDetailed lang={lang} />
          </div>
        );
      default:
        return null;
    }
  };

  return (
    <div className={`min-h-screen flex flex-col ${lang === 'AR' ? 'font-cairo' : 'font-inter'}`} dir={lang === 'AR' ? 'rtl' : 'ltr'}>
      <Header
        role={role}
        activeTab={activeTab}
        onTabChange={setActiveTab}
        onResetRole={() => { setRole(null); setActiveTab('Home'); }}
        lang={lang}
        onToggleLang={toggleLang}
      />
      <main className="flex-grow">
        {renderContent()}
      </main>
      <Footer lang={lang} />
    </div>
  );
};

export default App;
