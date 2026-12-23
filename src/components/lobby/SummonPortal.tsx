import React, { useState } from 'react';
import { useGame } from '../../context/GameContext';
import { GACHA_BANNERS, GachaBanner, GACHA_RATES } from '../../data/gacha';
import { Sparkles, Star, Info, ShieldCheck, Flame } from 'lucide-react';
import { sound } from '../../audio/SoundEngine';

interface SummonPortalProps {
  onClose: () => void;
}

interface RevealCard {
  towerId: string;
  name: string;
  rarity: string;
  icon: string;
  color: string;
  isNew: boolean;
  shardsGranted: number;
}

export const SummonPortal: React.FC<SummonPortalProps> = ({ onClose }) => {
  const { profile, executeGacha } = useGame();
  const [selectedBannerId, setSelectedBannerId] = useState<string>('banner_rateup_archmage');
  const [revealResults, setRevealResults] = useState<RevealCard[] | null>(null);
  const [showRatesModal, setShowRatesModal] = useState<boolean>(false);

  const banner = GACHA_BANNERS.find((b) => b.id === selectedBannerId) || GACHA_BANNERS[0];

  const handleSummon = (count: 1 | 10) => {
    const results = executeGacha(banner.id, count);
    if (results) {
      setRevealResults(results);
    }
  };

  const pullsUntilHardPity = Math.max(0, 80 - profile.gachaPity.standardPulls);
  const pullsUntilEpic = Math.max(0, 20 - profile.gachaPity.epicPity);

  return (
    <div className="fixed inset-0 z-50 bg-black/90 backdrop-blur-md flex items-center justify-center p-3 md:p-6 select-none">
      <div className="w-full max-w-4xl h-[88vh] bg-slate-900 border-2 border-purple-700/60 rounded-2xl shadow-2xl flex flex-col overflow-hidden">
        {/* Header */}
        <div className="bg-slate-950 px-6 py-4 border-b border-purple-900/40 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Sparkles className="w-6 h-6 text-purple-400 animate-spin" />
            <div>
              <h2 className="text-xl font-black text-purple-300 font-fantasy tracking-wider">
                ROYAL SUMMON PORTAL
              </h2>
              <span className="text-xs text-slate-400">Call legendary guardians to your citadel</span>
            </div>
          </div>

          <div className="flex items-center gap-4">
            {/* Currency Tracker */}
            <div className="flex items-center gap-3 bg-slate-900 px-3 py-1.5 rounded-xl border border-slate-800 text-xs">
              <span className="flex items-center gap-1 text-purple-200 font-bold">
                💎 {profile.currencies.gems.toLocaleString()}
              </span>
              <span className="flex items-center gap-1 text-amber-300 font-bold">
                📜 {profile.currencies.scrolls.toLocaleString()}
              </span>
            </div>

            <button
              onClick={() => setShowRatesModal(true)}
              className="p-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 border border-slate-700"
              title="Summon Probabilities & Rules"
            >
              <Info className="w-4 h-4" />
            </button>

            <button onClick={onClose} className="text-slate-400 hover:text-white text-2xl font-bold">
              ✕
            </button>
          </div>
        </div>

        {/* Banner Selector Tabs */}
        <div className="flex gap-2 p-3 bg-slate-950/80 border-b border-slate-800 overflow-x-auto">
          {GACHA_BANNERS.map((b) => (
            <button
              key={b.id}
              onClick={() => {
                sound.playCoin();
                setSelectedBannerId(b.id);
              }}
              className={`px-4 py-2 rounded-xl text-xs font-black uppercase tracking-wider transition-all flex items-center gap-2 whitespace-nowrap ${
                selectedBannerId === b.id
                  ? 'bg-purple-600 text-white shadow-lg ring-1 ring-purple-300'
                  : 'bg-slate-800 text-slate-400 hover:text-slate-200'
              }`}
            >
              <span>{b.name}</span>
              <span className="text-[10px] bg-black/40 px-1.5 py-0.5 rounded text-amber-300">{b.badge}</span>
            </button>
          ))}
        </div>

        {/* Banner Display Artwork & Callout */}
        <div className="flex-1 relative overflow-hidden bg-gradient-to-b from-purple-950/50 via-slate-900 to-slate-950 flex flex-col justify-between p-6">
          <div className="relative z-10">
            <span className="text-xs uppercase font-extrabold text-purple-400 tracking-widest">{banner.badge}</span>
            <h1 className="text-3xl md:text-4xl font-black text-amber-300 font-fantasy mt-1 drop-shadow-md">
              {banner.name}
            </h1>
            <p className="text-sm text-slate-300 max-w-lg mt-2 leading-relaxed">{banner.subtitle}</p>
          </div>

          {/* Central Magical Portal Rune */}
          <div className="absolute inset-0 flex items-center justify-center pointer-events-none opacity-40">
            <div className="w-80 h-80 rounded-full border-4 border-dashed border-purple-500/40 animate-[spin_30s_linear_infinite]" />
            <div className="absolute w-60 h-60 rounded-full border-2 border-amber-400/30 animate-[spin_20s_linear_infinite_reverse]" />
            <div className="absolute text-7xl animate-pulse">⚡</div>
          </div>

          {/* Pity Counters & Safeguards */}
          <div className="relative z-10 bg-slate-950/80 backdrop-blur-md p-4 rounded-xl border border-purple-900/50 flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-4 text-xs">
              <div className="flex items-center gap-2 text-slate-300">
                <ShieldCheck className="w-4 h-4 text-emerald-400" />
                <span>
                  Legendary Hard Pity:{' '}
                  <b className="text-amber-300 font-bold">{pullsUntilHardPity} pulls remaining</b> (50/50 guarantee)
                </span>
              </div>
              <div className="hidden md:block text-slate-400">|</div>
              <div className="text-slate-300">
                Guaranteed Epic in: <b className="text-purple-300 font-bold">{pullsUntilEpic} pulls</b>
              </div>
            </div>

            {/* Pull Buttons */}
            <div className="flex items-center gap-3 w-full sm:w-auto">
              {/* 1x Pull */}
              <button
                onClick={() => handleSummon(1)}
                className="flex-1 sm:flex-initial px-5 py-3 rounded-xl bg-slate-800 hover:bg-slate-700 border border-slate-600 text-slate-100 font-bold text-xs shadow flex flex-col items-center justify-center transition-transform active:scale-95"
              >
                <span>SUMMON 1x</span>
                <span className="text-[10px] text-amber-300 mt-0.5">1 📜 or 150 💎</span>
              </button>

              {/* 10x Pull */}
              <button
                onClick={() => handleSummon(10)}
                className="flex-1 sm:flex-initial px-8 py-3 rounded-xl bg-gradient-to-r from-purple-600 via-amber-500 to-purple-600 hover:from-purple-500 hover:to-amber-400 text-slate-950 font-black text-sm shadow-[0_0_25px_rgba(168,85,247,0.5)] border border-amber-300 flex flex-col items-center justify-center transition-transform active:scale-95"
              >
                <span>SUMMON 10x</span>
                <span className="text-[10px] font-bold text-slate-950 mt-0.5">
                  {banner.costScrolls} 📜 or {banner.costGems} 💎
                </span>
              </button>
            </div>
          </div>
        </div>

        {/* Reveal Results Overlay */}
        {revealResults && (
          <div className="absolute inset-0 z-50 bg-black/95 backdrop-blur-lg flex flex-col items-center justify-center p-6 animate-fadeIn">
            <h2 className="text-2xl font-black text-amber-300 font-fantasy mb-6">SUMMON RESULTS</h2>

            <div className="grid grid-cols-2 sm:grid-cols-5 gap-4 max-w-3xl w-full">
              {revealResults.map((card, idx) => (
                <div
                  key={idx}
                  className={`p-4 rounded-2xl border-2 flex flex-col items-center justify-center text-center shadow-xl animate-bounce-short ${
                    card.rarity === 'legendary'
                      ? 'bg-amber-950/60 border-amber-400 shadow-[0_0_20px_rgba(245,158,11,0.6)]'
                      : card.rarity === 'epic'
                      ? 'bg-purple-950/60 border-purple-400 shadow-[0_0_15px_rgba(168,85,247,0.4)]'
                      : card.rarity === 'rare'
                      ? 'bg-blue-950/60 border-blue-400'
                      : 'bg-slate-800/60 border-slate-600'
                  }`}
                >
                  <div className="text-4xl mb-2">{card.icon}</div>
                  <span className="font-extrabold text-xs text-slate-100">{card.name}</span>
                  <span className="text-[10px] uppercase font-bold text-amber-400 mt-0.5">{card.rarity}</span>

                  {card.isNew ? (
                    <span className="text-[10px] font-black text-emerald-400 bg-emerald-950/80 px-2 py-0.5 rounded-full mt-2 border border-emerald-500/50">
                      NEW RECRUIT!
                    </span>
                  ) : (
                    <span className="text-[10px] font-bold text-purple-300 bg-purple-950/80 px-2 py-0.5 rounded-full mt-2 border border-purple-500/50">
                      +{card.shardsGranted} Shards 🔮
                    </span>
                  )}
                </div>
              ))}
            </div>

            <button
              onClick={() => setRevealResults(null)}
              className="mt-8 px-8 py-3 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-black text-sm shadow-xl"
            >
              CONFIRM
            </button>
          </div>
        )}

        {/* Rates Disclosure Modal */}
        {showRatesModal && (
          <div className="absolute inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4">
            <div className="w-full max-w-md bg-slate-900 border border-slate-700 rounded-2xl p-6 shadow-2xl flex flex-col gap-4">
              <div className="flex items-center justify-between border-b border-slate-800 pb-2">
                <h3 className="font-bold text-amber-300 text-sm uppercase">Transparent Summon Rates</h3>
                <button onClick={() => setShowRatesModal(false)} className="text-slate-400 hover:text-white">✕</button>
              </div>

              <div className="flex flex-col gap-2 text-xs text-slate-300">
                <div className="flex justify-between py-1 border-b border-slate-800">
                  <span className="text-amber-400 font-bold">Mythic</span>
                  <span>{(GACHA_RATES.mythic * 100).toFixed(1)}%</span>
                </div>
                <div className="flex justify-between py-1 border-b border-slate-800">
                  <span className="text-amber-300 font-bold">Legendary</span>
                  <span>{(GACHA_RATES.legendary * 100).toFixed(1)}% (Pity starts pull 50, hard at 80)</span>
                </div>
                <div className="flex justify-between py-1 border-b border-slate-800">
                  <span className="text-purple-300 font-bold">Epic</span>
                  <span>{(GACHA_RATES.epic * 100).toFixed(1)}% (Guaranteed every 20 pulls)</span>
                </div>
                <div className="flex justify-between py-1 border-b border-slate-800">
                  <span className="text-blue-300 font-bold">Rare</span>
                  <span>{(GACHA_RATES.rare * 100).toFixed(1)}% (Guaranteed in 10-pull)</span>
                </div>
                <div className="flex justify-between py-1 border-b border-slate-800">
                  <span className="text-slate-300 font-bold">Common</span>
                  <span>{(GACHA_RATES.common * 100).toFixed(1)}%</span>
                </div>
              </div>

              <p className="text-[11px] text-slate-400 leading-relaxed">
                Duplicates automatically convert into Shards for Star Ascension. Duplicate protection ensures every summon contributes to account progression.
              </p>

              <button
                onClick={() => setShowRatesModal(false)}
                className="w-full py-2 bg-slate-800 hover:bg-slate-700 rounded-xl text-slate-200 text-xs font-bold"
              >
                Close
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
