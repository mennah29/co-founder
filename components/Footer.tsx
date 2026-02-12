
import React from 'react';
import { translations } from '../translations';

interface FooterProps {
  lang: 'EN' | 'AR';
}

const Footer: React.FC<FooterProps> = ({ lang }) => {
  const t = translations[lang];

  return (
    <footer className="bg-[#0A0A0A] py-20 px-6 border-t border-white/5">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-16">
        <div className="md:col-span-2 space-y-8">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-amber rounded-lg flex items-center justify-center text-charcoal font-black text-xl">CF</div>
            <span className="text-2xl font-black text-white tracking-tighter uppercase">Co-Formation</span>
          </div>
          <p className="text-white/30 text-sm max-w-sm leading-relaxed font-light italic">
            {t.footer.desc}
          </p>
          <div className="flex space-x-8 text-[10px] font-black uppercase tracking-[0.4em] text-white/20">
            <a href="#" className="hover:text-amber transition-colors">{t.footer.privacy}</a>
            <a href="#" className="hover:text-amber transition-colors">{t.footer.terms}</a>
            <a href="#" className="hover:text-amber transition-colors">{t.footer.security}</a>
          </div>
        </div>

        <div className="space-y-6">
          <h4 className="text-amber font-black text-xs uppercase tracking-[0.3em]">{t.footer.protocol}</h4>
          <ul className="text-white/40 text-sm space-y-3 font-light">
            <li className="hover:text-white cursor-pointer transition">{t.footer.links.market}</li>
            <li className="hover:text-white cursor-pointer transition">{t.footer.links.engine}</li>
            <li className="hover:text-white cursor-pointer transition">{t.footer.links.events}</li>
            <li className="hover:text-white cursor-pointer transition">{t.footer.links.media}</li>
          </ul>
        </div>

        <div className="space-y-6">
          <h4 className="text-amber font-black text-xs uppercase tracking-[0.3em]">{t.footer.contact}</h4>
          <ul className="text-white/40 text-sm space-y-3 font-light">
            <li className="hover:text-white cursor-pointer transition">{t.footer.links.support}</li>
            <li className="hover:text-white cursor-pointer transition">{t.footer.links.partners}</li>
            <li className="hover:text-white cursor-pointer transition">{t.footer.links.press}</li>
            <li className="hover:text-white cursor-pointer transition">{t.footer.links.hq}</li>
          </ul>
        </div>
      </div>

      <div className="max-w-7xl mx-auto mt-20 pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-6">
        <p className="text-white/10 text-[10px] font-black uppercase tracking-[0.5em]">{t.footer.copyright}</p>
        <div className="flex space-x-6 opacity-20 grayscale hover:opacity-100 hover:grayscale-0 transition-all">
          <div className="w-5 h-5 bg-white rounded-full"></div>
          <div className="w-5 h-5 bg-white rounded-full"></div>
          <div className="w-5 h-5 bg-white rounded-full"></div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
