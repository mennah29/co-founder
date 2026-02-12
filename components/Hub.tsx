
import React from 'react';
import { Event, PodcastEpisode } from '../types';
import { Play, Calendar, MapPin, Clock, ArrowRight, Radio, ExternalLink } from 'lucide-react';
import { translations } from '../translations';

const MOCK_EVENTS: Event[] = [
  { id: '1', title: 'Global Fintech Symposium', date: 'DEC 15, 2024', time: '09:00 AM', location: 'Hilton Ballroom A', type: 'Talk' },
  { id: '2', title: 'Executive Networking Night', date: 'DEC 22, 2024', time: '07:30 PM', location: 'Slate Sky Lounge', type: 'Networking' },
  { id: '3', title: 'Venture Capital Intensive', date: 'JAN 05, 2025', time: '10:00 AM', location: 'Innovation District', type: 'Workshop' },
];

const MOCK_PODCASTS: PodcastEpisode[] = [
  { id: '1', title: 'The Hyper-Scale Formula', guest: 'Dr. Sarah Malek', duration: '52 min', thumbnail: 'https://images.unsplash.com/photo-1590602847861-f357a9332bbc?w=600&h=400&fit=crop' },
  { id: '2', title: 'Venture Cycles in Emergent Markets', guest: 'Marcus Chen', duration: '38 min', thumbnail: 'https://images.unsplash.com/photo-1589903308904-1010c2294adc?w=600&h=400&fit=crop' },
];

interface HubProps {
  showDetailed?: boolean;
  lang: 'EN' | 'AR';
}

const Hub: React.FC<HubProps> = ({ showDetailed, lang }) => {
  const t = translations[lang];

  return (
    <div className="space-y-20 p-8 md:p-16 bg-[#121212] rounded-[3rem] border border-white/5 shadow-2xl">
      {/* Featured Podcast Lounge */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-20">
        <div className="space-y-10">
          <div className="inline-flex items-center space-x-2 text-amber">
            <Radio size={18} />
            <span className="font-black uppercase tracking-[0.4em] text-xs">{t.hub.broadcast}</span>
          </div>
          <h2 className="text-5xl font-black text-white leading-tight">{t.hub.loungeStart} <span className="text-amber">{t.hub.loungeEnd}</span> {t.hub.loungeSuffix}</h2>
          <p className="text-white/40 text-xl font-light leading-relaxed">
            {t.hub.desc}
          </p>
          <div className="flex space-x-6 pt-4">
            <button className="px-10 py-4 bg-amber text-charcoal rounded-2xl font-black uppercase tracking-widest hover:scale-105 transition-all">
              {t.hub.launchPlayer}
            </button>
            <button className="px-10 py-4 border border-white/10 text-white font-black uppercase tracking-widest hover:bg-white/5 transition-all">
              {t.hub.library}
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {MOCK_PODCASTS.map((pod) => (
            <div key={pod.id} className="group cursor-pointer">
              <div className="relative rounded-[2rem] overflow-hidden mb-6 aspect-video">
                <img src={pod.thumbnail} alt={pod.title} className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700 group-hover:scale-110" />
                <div className="absolute inset-0 bg-gradient-to-t from-charcoal to-transparent opacity-60"></div>
                <div className="absolute bottom-6 left-6 right-6 flex items-center justify-between">
                  <div className="w-12 h-12 bg-amber rounded-full flex items-center justify-center text-charcoal shadow-xl transform group-hover:scale-125 transition-all">
                    <Play size={20} fill="currentColor" />
                  </div>
                  <span className="text-white/70 text-[10px] font-black uppercase tracking-widest bg-charcoal/80 backdrop-blur-md px-3 py-1 rounded-full">
                    {pod.duration}
                  </span>
                </div>
              </div>
              <h3 className="font-bold text-white text-lg mb-2 group-hover:text-amber transition-colors leading-tight">{pod.title}</h3>
              <p className="text-white/30 text-xs font-medium uppercase tracking-widest">{pod.guest}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Events Grid */}
      <div className="border-t border-white/5 pt-20">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div className="space-y-2">
            <h2 className="text-4xl font-black text-white">{t.hub.globalEvents}</h2>
            <p className="text-white/40 font-light italic">{t.hub.reserved}</p>
          </div>
          <button className="flex items-center space-x-2 text-amber font-black text-xs uppercase tracking-[0.3em] hover:text-white transition-colors">
            <span>{t.hub.calendar}</span>
            <ExternalLink size={14} />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {MOCK_EVENTS.map((event) => (
            <div key={event.id} className="group bg-white/5 p-8 rounded-[2.5rem] border border-white/5 hover:border-amber/30 transition-all duration-500 hover:-translate-y-2 flex flex-col">
              <div className="flex justify-between items-start mb-8">
                <div className="bg-amber text-charcoal px-4 py-1 rounded-full text-[10px] font-black uppercase tracking-widest">
                  {event.type}
                </div>
                <Calendar size={18} className="text-white/10" />
              </div>

              <h3 className="text-2xl font-bold text-white mb-6 group-hover:text-amber transition-colors leading-snug">{event.title}</h3>

              <div className="space-y-4 mt-auto">
                <div className="flex items-center text-white/40 text-xs font-medium uppercase tracking-widest">
                  <Clock size={14} className="mr-3 text-amber" />
                  <span>{event.date} // {event.time}</span>
                </div>
                <div className="flex items-center text-white/40 text-xs font-medium uppercase tracking-widest">
                  <MapPin size={14} className="mr-3 text-amber" />
                  <span>{event.location}</span>
                </div>
              </div>

              <button className="mt-10 w-full py-4 border border-white/10 text-white/50 group-hover:text-charcoal group-hover:bg-white group-hover:border-white text-[10px] font-black uppercase tracking-[0.3em] rounded-xl transition-all">
                {t.hub.secureInvitation}
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Hub;
