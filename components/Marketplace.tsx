
import React, { useState } from 'react';
import { Profile, InvestmentType } from '../types';
import { Shield, MapPin, Briefcase, Gem, Search, SlidersHorizontal, Lock } from 'lucide-react';
import { translations } from '../translations';

const MOCK_PROFILES: Profile[] = [
  {
    id: '1',
    name: 'Ahmed Mansour',
    role: 'Founder',
    title: 'EdTech Architect',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=400&fit=crop',
    type: 'Idea',
    bio: 'Pioneering Arabic-native LLMs for distributed technical education systems.',
    tags: ['AI', 'System Design', 'Cairo'],
    isLocked: true
  },
  {
    id: '2',
    name: 'Sarah El-Gazzar',
    role: 'Investor',
    title: 'Managing Director',
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400&h=400&fit=crop',
    type: 'Money',
    bio: 'Deploying growth capital into series-A fintech ventures across the MENA region.',
    tags: ['Series-A', 'M&A', 'Global'],
    isLocked: false
  },
  {
    id: '3',
    name: 'Omar Khalil',
    role: 'Talent',
    title: 'Principal Engineer',
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400&h=400&fit=crop',
    type: 'Skill',
    bio: 'Ex-FAANG engineer specialized in high-throughput distributed systems and cryptography.',
    tags: ['Rust', 'Blockchain', 'Remote'],
    isLocked: false
  },
  {
    id: '4',
    name: 'Layla Fawzy',
    role: 'Founder',
    title: 'Sustainability Officer',
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=400&h=400&fit=crop',
    type: 'Idea',
    bio: 'Circular economy platform optimizing industrial waste management at scale.',
    tags: ['Greentech', 'Supply Chain', 'Alexandria'],
    isLocked: true
  },
  {
    id: '5',
    name: 'Youssef Radi',
    role: 'Talent',
    title: 'UX Strategist',
    avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400&h=400&fit=crop',
    type: 'Skill',
    bio: 'Crafting premium digital experiences for the world\'s most ambitious brands.',
    tags: ['Design Ops', 'Product Strategy', 'Dubai'],
    isLocked: false
  }
];

interface MarketplaceProps {
  limit?: number;
  lang: 'EN' | 'AR';
}

const Marketplace: React.FC<MarketplaceProps> = ({ limit, lang }) => {
  const [filter, setFilter] = useState<InvestmentType | 'All'>('All');
  const t = translations[lang];

  const filteredProfiles = MOCK_PROFILES
    .filter(p => filter === 'All' || p.type === filter)
    .slice(0, limit);

  const getTypeStyle = (type: InvestmentType) => {
    switch (type) {
      case 'Skill': return 'border-blue-500/30 text-blue-400 bg-blue-500/5';
      case 'Money': return 'border-amber/30 text-amber bg-amber/5';
      case 'Idea': return 'border-purple-500/30 text-purple-400 bg-purple-500/5';
    }
  };

  const getFilterLabel = (filterType: InvestmentType | 'All') => {
    if (filterType === 'All') return t.marketplace.all;
    if (filterType === 'Skill') return t.marketplace.skill;
    if (filterType === 'Money') return t.marketplace.money;
    if (filterType === 'Idea') return t.marketplace.idea;
    return filterType;
  };

  return (
    <div className="space-y-12">
      {!limit && (
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 bg-[#1A1A1A] p-6 rounded-[2rem] border border-white/5 shadow-xl">
          <div className="relative flex-grow max-w-lg">
            <Search className={`absolute ${lang === 'AR' ? 'right-4' : 'left-4'} top-1/2 -translate-y-1/2 text-white/20`} size={18} />
            <input
              type="text"
              placeholder={t.marketplace.searchPlaceholder}
              className={`w-full ${lang === 'AR' ? 'pr-12 pl-6' : 'pl-12 pr-6'} py-3 bg-charcoal border border-transparent focus:border-amber/30 rounded-xl outline-none transition text-white placeholder:text-white/10 text-sm`}
            />
          </div>
          <div className="flex items-center space-x-3 overflow-x-auto pb-2 md:pb-0">
            <SlidersHorizontal size={18} className="text-white/20 mr-2 shrink-0" />
            {(['All', 'Skill', 'Money', 'Idea'] as const).map((type) => (
              <button
                key={type}
                onClick={() => setFilter(type)}
                className={`px-6 py-2 rounded-full text-[10px] font-black uppercase tracking-widest transition-all ${filter === type ? 'bg-amber text-charcoal' : 'bg-white/5 text-white/40 hover:bg-white/10 hover:text-white'
                  }`}
              >
                {getFilterLabel(type)}
              </button>
            ))}
          </div>
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {filteredProfiles.map((profile) => (
          <div
            key={profile.id}
            className="group relative bg-[#1A1A1A] rounded-[2.5rem] border border-white/5 p-8 hover:border-amber/20 transition-all duration-500 hover:shadow-2xl hover:shadow-amber/5 flex flex-col"
          >
            {profile.isLocked && (
              <div className={`absolute top-6 ${lang === 'AR' ? 'left-8' : 'right-8'} text-white/10`} title="Protected Profile">
                <Lock size={16} />
              </div>
            )}

            <div className="flex items-center space-x-5 mb-8">
              <div className="relative">
                <img
                  src={profile.avatar}
                  alt={profile.name}
                  className="w-16 h-16 rounded-2xl object-cover grayscale group-hover:grayscale-0 transition-all duration-500 border border-white/10"
                />
                <div className={`absolute -bottom-1 ${lang === 'AR' ? '-left-1' : '-right-1'} w-4 h-4 bg-green-500 border-2 border-[#1A1A1A] rounded-full`}></div>
              </div>
              <div className={lang === 'AR' ? 'mr-4' : ''}>
                <h3 className="text-xl font-bold text-white tracking-tight">{profile.name}</h3>
                <p className="text-white/30 text-[10px] font-black uppercase tracking-widest mt-1">{profile.title}</p>
              </div>
            </div>

            <p className="text-white/50 text-sm font-light leading-relaxed mb-8 italic">
              "{profile.bio}"
            </p>

            <div className="flex flex-wrap gap-2 mb-10">
              {profile.tags.map((tag) => (
                <span key={tag} className="px-3 py-1 bg-white/5 text-white/30 text-[10px] rounded-full font-bold uppercase tracking-tighter border border-white/5">
                  {tag}
                </span>
              ))}
            </div>

            <div className="mt-auto flex items-center justify-between pt-6 border-t border-white/5">
              <div className={`px-4 py-1.5 rounded-full text-[9px] font-black uppercase tracking-widest border ${getTypeStyle(profile.type)}`}>
                {getFilterLabel(profile.type)}
              </div>
              <button className="text-white/30 font-black text-[10px] uppercase tracking-[0.2em] group-hover:text-amber transition-colors flex items-center">
                {t.marketplace.protocolStart} <span className={`ml-2 transform ${lang === 'AR' ? 'rotate-180 group-hover:-translate-x-2' : 'group-hover:translate-x-2'} transition-transform`}>→</span>
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Marketplace;
