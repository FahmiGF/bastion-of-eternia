import React from 'react';
import { useGame } from '../../context/GameContext';
import { HEROES_DATA } from '../../data/heroes';
import { TOWERS_DATA } from '../../data/towers';
import { Sparkles, Shield, Flame } from 'lucide-react';

export const LobbyDiorama: React.FC = () => {
  const { profile } = useGame();
  const hero = HEROES_DATA[profile.loadout.hero] || HEROES_DATA['lord_commander'];
  const favTowerId = profile.loadout.pve[0] || 'squire';
  const favTower = TOWERS_DATA[favTowerId] || TOWERS_DATA['squire'];

  return (
    <div className="relative w-full h-72 md:h-80 rounded-2xl overflow-hidden border-2 border-amber-600/30 shadow-2xl bg-gradient-to-b from-slate-900 via-indigo-950/60 to-slate-900 flex items-end justify-center select-none">
      {/* Dynamic Sky with Stars & Moon */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-amber-900/20 via-slate-900/40 to-transparent pointer-events-none" />
      <div className="absolute top-6 left-12 w-16 h-16 rounded-full bg-amber-100/10 blur-xl pointer-events-none" />
      <div className="absolute top-10 right-20 text-3xl opacity-80 animate-pulse pointer-events-none">🌙</div>

      {/* Floating Magic Sparks */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute bottom-10 left-1/4 w-2 h-2 rounded-full bg-amber-400 blur-[1px] animate-bounce opacity-70" />
        <div className="absolute bottom-20 right-1/3 w-1.5 h-1.5 rounded-full bg-purple-400 blur-[1px] animate-ping opacity-60" />
        <div className="absolute bottom-14 right-1/4 w-2 h-2 rounded-full bg-emerald-400 blur-[1px] animate-pulse opacity-70" />
      </div>

      {/* Castle Ramparts Silhouette */}
      <div className="absolute bottom-0 inset-x-0 h-32 bg-gradient-to-t from-slate-950 to-slate-900/80 border-t border-slate-700/60">
        {/* Battlements notches */}
        <div className="flex justify-around items-start -mt-3.5 px-4">
          {Array.from({ length: 12 }).map((_, i) => (
            <div key={i} className="w-6 h-4 bg-slate-900 border-t-2 border-amber-600/40 rounded-t-sm" />
          ))}
        </div>
      </div>

      {/* Banner Crest */}
      <div className="absolute top-4 left-6 bg-slate-900/80 border border-amber-500/40 px-3 py-1 rounded-full text-xs text-amber-300 font-bold flex items-center gap-1.5 backdrop-blur-sm shadow-md">
        <Sparkles className="w-3.5 h-3.5 text-amber-400" />
        <span>CITADEL OF ETERNIA</span>
      </div>

      {/* Characters on the Ramparts */}
      <div className="relative z-10 flex items-end justify-center gap-12 md:gap-20 pb-4">
        {/* Left: Favorite Tower Guard */}
        <div className="flex flex-col items-center group cursor-pointer transition-transform hover:scale-105">
          <div className="text-xs bg-slate-800/90 text-slate-300 border border-slate-700 px-2 py-0.5 rounded-md mb-2 shadow opacity-90">
            {favTower.name} (Star {profile.inventory[favTower.id]?.star || 1} ⭐)
          </div>
          <div className="w-20 h-20 rounded-2xl bg-gradient-to-t from-slate-800 to-slate-700 border-2 border-slate-500 flex items-center justify-center text-4xl shadow-xl transform transition-transform group-hover:-translate-y-1">
            {favTower.icon}
          </div>
          <div className="w-16 h-2 bg-black/60 rounded-full blur-[2px] mt-1" />
        </div>

        {/* Center: Hero Sovereign with Glow & Halo */}
        <div className="flex flex-col items-center group cursor-pointer transition-transform hover:scale-105 -mb-2">
          <div className="text-xs bg-amber-500/20 text-amber-300 border border-amber-500/60 px-3 py-0.5 rounded-full mb-2 font-bold shadow-lg flex items-center gap-1">
            <Flame className="w-3 h-3 text-amber-400" />
            {hero.title}
          </div>
          <div className="relative w-24 h-24 rounded-2xl bg-gradient-to-t from-amber-950 to-amber-700 border-2 border-amber-400 flex items-center justify-center text-5xl shadow-[0_0_25px_rgba(245,158,11,0.4)] animate-pulse">
            {hero.icon}
            <div className="absolute -top-2 -right-2 bg-red-600 border border-white text-[10px] text-white font-extrabold px-1.5 py-0.5 rounded-full">
              HERO
            </div>
          </div>
          <div className="w-20 h-3 bg-black/70 rounded-full blur-[3px] mt-1" />
        </div>

        {/* Right: Castle Standard Banner */}
        <div className="flex flex-col items-center opacity-90">
          <div className="text-xs bg-slate-800/90 text-slate-300 border border-slate-700 px-2 py-0.5 rounded-md mb-2 shadow">
            Royal Vanguard
          </div>
          <div className="w-16 h-20 bg-gradient-to-b from-amber-700 to-amber-900 border-2 border-amber-500 rounded-b-xl flex flex-col items-center justify-center text-3xl shadow-lg">
            <span>🛡️</span>
          </div>
          <div className="w-14 h-2 bg-black/60 rounded-full blur-[2px] mt-1" />
        </div>
      </div>
    </div>
  );
};
