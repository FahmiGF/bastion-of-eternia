import React, { useState } from 'react';
import { useGame } from '../../context/GameContext';
import { ShoppingBag, Sparkles, Gift, Check, Shield } from 'lucide-react';
import { sound } from '../../audio/SoundEngine';
import confetti from 'canvas-confetti';

interface ShopModalProps {
  onClose: () => void;
}

export const ShopModal: React.FC<ShopModalProps> = ({ onClose }) => {
  const { profile, addSilver, addGems, addScrolls } = useGame();
  const [claimedDaily, setClaimedDaily] = useState(false);

  const handleClaimDaily = () => {
    if (claimedDaily) return;
    setClaimedDaily(true);
    addSilver(500);
    addGems(150);
    addScrolls(2);
    sound.playVictory();
    confetti({ particleCount: 80, spread: 60 });
  };

  const handlePurchaseGems = (gemAmount: number, label: string) => {
    addGems(gemAmount);
    sound.playCoin();
    confetti({ particleCount: 50, spread: 45 });
  };

  const handleBuyScrollsWithGems = (scrolls: number, gemCost: number) => {
    if (profile.currencies.gems < gemCost) return;
    addGems(-gemCost);
    addScrolls(scrolls);
    sound.playCoin();
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/85 backdrop-blur-md flex items-center justify-center p-3 md:p-6 select-none">
      <div className="w-full max-w-4xl h-[85vh] bg-slate-900 border-2 border-emerald-700/60 rounded-2xl shadow-2xl flex flex-col overflow-hidden">
        {/* Header */}
        <div className="bg-slate-950 px-6 py-4 border-b border-slate-800 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <ShoppingBag className="w-6 h-6 text-emerald-400" />
            <div>
              <h2 className="text-xl font-black text-emerald-300 font-fantasy tracking-wider">
                ROYAL BAZAAR & TREASURY
              </h2>
              <span className="text-xs text-slate-400">Summon scrolls, Royal Gems, and Daily Tributes</span>
            </div>
          </div>

          <div className="flex items-center gap-4">
            <div className="flex items-center gap-3 bg-slate-900 px-3 py-1.5 rounded-xl border border-slate-800 text-xs">
              <span className="text-purple-300 font-bold">💎 {profile.currencies.gems.toLocaleString()}</span>
              <span className="text-amber-300 font-bold">📜 {profile.currencies.scrolls.toLocaleString()}</span>
            </div>
            <button onClick={onClose} className="text-slate-400 hover:text-white text-2xl font-bold">
              ✕
            </button>
          </div>
        </div>

        {/* Content */}
        <div className="flex-1 p-6 overflow-y-auto flex flex-col gap-6">
          {/* Daily Tribute Section */}
          <div className="bg-gradient-to-r from-amber-950/60 via-slate-900 to-amber-950/60 p-5 rounded-2xl border-2 border-amber-500/50 flex flex-col sm:flex-row items-center justify-between gap-4 shadow-lg">
            <div className="flex items-center gap-4">
              <div className="w-14 h-14 rounded-2xl bg-amber-500/20 border border-amber-400 flex items-center justify-center text-3xl">
                🎁
              </div>
              <div>
                <span className="text-xs uppercase font-extrabold text-amber-400 tracking-wider">Free Daily Tribute</span>
                <h3 className="text-lg font-black text-slate-100 font-fantasy">King's Daily Supply Chest</h3>
                <p className="text-xs text-slate-300 mt-0.5">Contains 500 Silver, 150 Royal Gems, and 2 Summon Scrolls!</p>
              </div>
            </div>

            <button
              onClick={handleClaimDaily}
              disabled={claimedDaily}
              className={`px-6 py-3 rounded-xl font-black text-xs uppercase tracking-wider flex items-center gap-2 shadow-lg transition-all ${
                claimedDaily
                  ? 'bg-slate-800 text-slate-500 cursor-not-allowed border border-slate-700'
                  : 'bg-amber-500 hover:bg-amber-400 text-slate-950 ring-2 ring-amber-300 active:scale-95'
              }`}
            >
              {claimedDaily ? (
                <>
                  <Check className="w-4 h-4" /> CLAIMED FOR TODAY
                </>
              ) : (
                <>
                  <Gift className="w-4 h-4" /> CLAIM FREE REWARD
                </>
              )}
            </button>
          </div>

          {/* Summon Scroll Packs */}
          <div>
            <h3 className="text-sm font-bold text-slate-200 uppercase tracking-wider mb-3">Summon Scroll Exchange</h3>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              {[
                { count: 1, gems: 150, title: 'Single Scroll', badge: 'Standard' },
                { count: 5, gems: 700, title: 'Scroll Bundle', badge: 'Save 50 Gems' },
                { count: 10, gems: 1350, title: 'Grand Scroll Case', badge: 'Save 150 Gems (Recommended)' },
              ].map((pack, idx) => (
                <div key={idx} className="bg-slate-950 p-4 rounded-xl border border-slate-800 flex flex-col justify-between gap-3 shadow">
                  <div>
                    <div className="flex items-center justify-between">
                      <span className="text-2xl">📜 x{pack.count}</span>
                      <span className="text-[10px] bg-purple-950 text-purple-300 font-bold px-2 py-0.5 rounded border border-purple-800">
                        {pack.badge}
                      </span>
                    </div>
                    <h4 className="font-extrabold text-sm text-slate-100 mt-2">{pack.title}</h4>
                    <p className="text-xs text-slate-400 mt-0.5">Used at the Summon Portal for recruiting heroes and towers.</p>
                  </div>

                  <button
                    onClick={() => handleBuyScrollsWithGems(pack.count, pack.gems)}
                    disabled={profile.currencies.gems < pack.gems}
                    className="w-full py-2 bg-purple-600 hover:bg-purple-500 disabled:opacity-40 rounded-xl font-black text-xs text-white shadow"
                  >
                    BUY FOR {pack.gems} 💎
                  </button>
                </div>
              ))}
            </div>
          </div>

          {/* Royal Gems Simulation */}
          <div>
            <h3 className="text-sm font-bold text-slate-200 uppercase tracking-wider mb-3">Royal Gem Top-Up (Simulation)</h3>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              {[
                { amount: 500, label: 'Handful of Gems', price: '$2.99' },
                { amount: 1200, label: 'Pouch of Gems', price: '$6.99' },
                { amount: 2800, label: 'Casket of Gems', price: '$14.99' },
                { amount: 6500, label: 'Citadel Hoard', price: '$29.99' },
              ].map((gem, idx) => (
                <div key={idx} className="bg-slate-950 p-4 rounded-xl border border-slate-800 flex flex-col items-center text-center gap-2 shadow">
                  <div className="text-3xl">💎</div>
                  <span className="font-black text-sm text-purple-200">+{gem.amount.toLocaleString()} Gems</span>
                  <span className="text-xs text-slate-400">{gem.label}</span>
                  <button
                    onClick={() => handlePurchaseGems(gem.amount, gem.label)}
                    className="w-full mt-2 py-1.5 bg-emerald-600 hover:bg-emerald-500 rounded-lg text-xs font-black text-white"
                  >
                    TEST ADD (FREE)
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
