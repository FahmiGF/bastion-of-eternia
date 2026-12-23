import React, { useEffect } from 'react';
import { BossTrailerInfo } from '../../types/game';
import { Skull, AlertTriangle, ShieldAlert, Swords } from 'lucide-react';
import { sound } from '../../audio/SoundEngine';

interface BossTrailerOverlayProps {
  bossInfo: BossTrailerInfo;
  onEngage: () => void;
}

export const BossTrailerOverlay: React.FC<BossTrailerOverlayProps> = ({ bossInfo, onEngage }) => {
  useEffect(() => {
    sound.playBossRoar();
  }, []);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 backdrop-blur-md p-4 animate-fadeIn">
      {/* Red Warning Flasher border */}
      <div className="absolute inset-0 pointer-events-none border-4 border-red-600/40 animate-pulse" />

      <div className="relative w-full max-w-2xl bg-gradient-to-b from-stone-900 via-stone-950 to-black border-2 border-red-600/60 rounded-2xl shadow-[0_0_60px_rgba(220,38,38,0.45)] overflow-hidden">
        {/* Top Warning Strip */}
        <div className="bg-gradient-to-r from-red-950 via-red-800 to-red-950 px-6 py-2.5 flex items-center justify-between border-b border-red-600/50">
          <div className="flex items-center gap-2 text-red-200 text-xs font-black tracking-widest uppercase">
            <AlertTriangle className="w-4 h-4 text-amber-400 animate-bounce" />
            <span>CRITICAL ALERT // CATASTROPHIC TITAN INCOMING</span>
          </div>
          <div className="flex items-center gap-1.5 px-2.5 py-0.5 rounded bg-red-950 border border-red-500/50 text-[11px] font-bold text-red-300">
            <ShieldAlert className="w-3.5 h-3.5 text-red-400" />
            <span>{bossInfo.threatLevel}</span>
          </div>
        </div>

        {/* Boss Center Presentation */}
        <div className="p-8 text-center flex flex-col items-center">
          {/* Animated Boss Icon Halo */}
          <div className="relative mb-6">
            <div className="absolute -inset-4 rounded-full bg-gradient-to-r from-red-600 via-amber-600 to-red-600 opacity-60 blur-xl animate-pulse" />
            <div className="relative w-28 h-28 rounded-full bg-stone-900 border-4 border-red-500 flex items-center justify-center text-6xl shadow-2xl">
              {bossInfo.bossIcon}
            </div>
            <div className="absolute -bottom-2 -right-2 p-1.5 bg-red-700 rounded-full border-2 border-stone-900">
              <Skull className="w-5 h-5 text-white" />
            </div>
          </div>

          <h2 className="text-3xl font-black text-transparent bg-clip-text bg-gradient-to-r from-red-400 via-amber-200 to-red-500 tracking-wide uppercase mb-1">
            {bossInfo.bossName}
          </h2>
          <p className="text-sm font-semibold text-red-400/90 tracking-widest uppercase mb-6">
            {bossInfo.bossTitle}
          </p>

          {/* Menacing Boss Quote */}
          <div className="w-full bg-stone-900/90 border-l-4 border-red-600 p-4 rounded-r-xl mb-4 text-left shadow-inner">
            <span className="text-[10px] font-bold tracking-widest text-red-500 uppercase block mb-1">Threat Transmission:</span>
            <p className="text-base text-stone-200 italic font-serif leading-relaxed">
              "{bossInfo.introQuote}"
            </p>
          </div>

          {/* Hero Response */}
          <div className="w-full bg-blue-950/40 border-l-4 border-amber-500 p-3.5 rounded-r-xl mb-8 text-left shadow-inner">
            <span className="text-[10px] font-bold tracking-widest text-amber-400 uppercase block mb-0.5">Hero Defense Order:</span>
            <p className="text-sm text-amber-100 font-medium leading-snug">
              {bossInfo.heroResponse}
            </p>
          </div>

          {/* Action Button */}
          <button
            onClick={() => {
              sound.playSword();
              onEngage();
            }}
            className="w-full sm:w-72 py-4 px-6 rounded-xl bg-gradient-to-r from-red-700 via-red-600 to-amber-600 hover:from-red-600 hover:to-amber-500 text-white font-black text-lg tracking-wider shadow-[0_0_30px_rgba(220,38,38,0.6)] hover:shadow-[0_0_40px_rgba(220,38,38,0.8)] transition-all transform hover:-translate-y-0.5 active:translate-y-0 flex items-center justify-center gap-3 cursor-pointer"
          >
            <Swords className="w-6 h-6 animate-pulse" />
            <span>ENGAGE TITAN!</span>
          </button>
        </div>
      </div>
    </div>
  );
};
