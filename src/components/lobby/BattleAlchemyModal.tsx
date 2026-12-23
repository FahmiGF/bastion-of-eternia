import React, { useState } from 'react';
import { BATTLE_POTIONS_DATA } from '../../data/potions';
import { BattlePotion, UserProfile } from '../../types/game';
import { sound } from '../../audio/SoundEngine';

interface BattleAlchemyModalProps {
  isOpen: boolean;
  onClose: () => void;
  userProfile: UserProfile;
  onUpdateProfile: (profile: UserProfile) => void;
}

export const BattleAlchemyModal: React.FC<BattleAlchemyModalProps> = ({
  isOpen,
  onClose,
  userProfile,
  onUpdateProfile,
}) => {
  const [selectedType, setSelectedType] = useState<string>('all');
  const [selectedPotionId, setSelectedPotionId] = useState<string>('greater_vitality');

  if (!isOpen) return null;

  const allPotions = Object.values(BATTLE_POTIONS_DATA);
  const filteredPotions = allPotions.filter((p) => {
    if (selectedType === 'consumable' && p.type !== 'consumable') return false;
    if (selectedType === 'catalyst' && p.type !== 'catalyst') return false;
    return true;
  });

  const selectedPotion: BattlePotion = BATTLE_POTIONS_DATA[selectedPotionId] || allPotions[0];

  const handleBrewPotion = (potion: BattlePotion) => {
    if (userProfile.currencies.silver < potion.costSilver) {
      sound.playDefeat();
      return;
    }

    sound.playMagic();
    const updated = {
      ...userProfile,
      currencies: {
        ...userProfile.currencies,
        silver: userProfile.currencies.silver - potion.costSilver,
      },
    };
    onUpdateProfile(updated);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 backdrop-blur-md p-4">
      <div className="relative w-full max-w-5xl h-[85vh] bg-slate-900/95 border-2 border-emerald-500/50 rounded-2xl shadow-2xl flex flex-col overflow-hidden text-slate-100">
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 bg-slate-950/80 border-b border-emerald-500/30">
          <div className="flex items-center gap-3">
            <span className="text-3xl">🧪⚗️</span>
            <div>
              <h2 className="text-2xl font-black tracking-wide text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 via-teal-300 to-cyan-400 font-serif">
                BATTLE ALCHEMY & CATALYSTS
              </h2>
              <p className="text-xs text-slate-400">
                10 Player Consumables & 10 Tower Catalyst Infusions • Live Battle Amplification
              </p>
            </div>
          </div>
          <button
            onClick={() => {
              sound.playClick();
              onClose();
            }}
            className="w-10 h-10 rounded-xl bg-slate-800 hover:bg-rose-900/60 text-slate-300 hover:text-rose-200 border border-slate-700 hover:border-rose-500 transition-all flex items-center justify-center font-bold"
          >
            ✕
          </button>
        </div>

        {/* Filters */}
        <div className="px-6 py-3 bg-slate-950/50 border-b border-slate-800 flex items-center gap-2 text-xs">
          {[
            { id: 'all', label: 'All Concoctions (20)' },
            { id: 'consumable', label: 'Player Consumables (10)' },
            { id: 'catalyst', label: 'Tower Catalysts (10)' },
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => {
                sound.playClick();
                setSelectedType(tab.id);
              }}
              className={`px-3 py-1.5 rounded-lg font-bold transition-all ${
                selectedType === tab.id
                  ? 'bg-emerald-600 text-white shadow-lg'
                  : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Content */}
        <div className="flex-1 flex overflow-hidden">
          {/* Left Grid */}
          <div className="w-1/2 p-4 overflow-y-auto border-r border-slate-800 grid grid-cols-2 gap-2.5 content-start">
            {filteredPotions.map((pot) => {
              const isSelected = selectedPotion.id === pot.id;
              const rarityColor =
                pot.rarity === 'mythic'
                  ? 'bg-rose-950 text-rose-300 border-rose-500'
                  : pot.rarity === 'legendary'
                  ? 'bg-amber-950 text-amber-300 border-amber-500'
                  : pot.rarity === 'epic'
                  ? 'bg-purple-950 text-purple-300 border-purple-500'
                  : 'bg-cyan-950 text-cyan-300 border-cyan-500';

              return (
                <div
                  key={pot.id}
                  onClick={() => {
                    sound.playClick();
                    setSelectedPotionId(pot.id);
                  }}
                  className={`p-3 rounded-xl border transition-all cursor-pointer flex items-center gap-3 ${
                    isSelected
                      ? 'bg-emerald-950/40 border-emerald-400 shadow-lg shadow-emerald-500/20'
                      : 'bg-slate-900/60 border-slate-800 hover:border-slate-700 hover:bg-slate-800/60'
                  }`}
                >
                  <div className="w-11 h-11 rounded-xl bg-slate-950 border border-slate-700 flex items-center justify-center text-2xl shrink-0">
                    {pot.icon}
                  </div>
                  <div className="flex-1 min-w-0">
                    <h4 className="font-bold text-xs text-slate-100 truncate">{pot.name}</h4>
                    <p className="text-[10px] text-slate-400 truncate capitalize">{pot.target} • {pot.type}</p>
                    <div className="flex items-center gap-1.5 mt-1">
                      <span className={`px-1.5 py-0.2 rounded text-[9px] font-bold border ${rarityColor}`}>
                        {pot.rarity.toUpperCase()}
                      </span>
                      <span className="text-[10px] text-amber-400 font-mono font-bold">
                        {pot.costSilver}g
                      </span>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Right Inspector */}
          {selectedPotion && (
            <div className="w-1/2 p-6 overflow-y-auto flex flex-col justify-between bg-slate-950/40">
              <div className="space-y-4">
                <div className="p-4 rounded-2xl bg-gradient-to-br from-emerald-950/40 via-slate-900 to-slate-950 border border-emerald-500/30">
                  <div className="flex items-start gap-4">
                    <div className="w-16 h-16 rounded-2xl bg-slate-950 border-2 border-emerald-500 flex items-center justify-center text-3xl shadow-xl">
                      {selectedPotion.icon}
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center gap-2">
                        <h3 className="text-xl font-black text-slate-100">{selectedPotion.name}</h3>
                        <span className="px-2 py-0.5 rounded text-xs font-bold uppercase bg-emerald-500/20 text-emerald-300 border border-emerald-500/40">
                          {selectedPotion.type}
                        </span>
                      </div>
                      <p className="text-xs text-emerald-400 font-medium mt-0.5">
                        Target: {selectedPotion.target.toUpperCase()} • Duration: {selectedPotion.duration > 0 ? `${selectedPotion.duration}s` : 'Instant'}
                      </p>
                      <p className="text-xs text-slate-300 mt-2 leading-relaxed">
                        {selectedPotion.description}
                      </p>
                    </div>
                  </div>
                </div>

                {/* Stat Buffs */}
                {selectedPotion.statBuffs && (
                  <div className="p-4 rounded-xl bg-slate-900/70 border border-slate-800 text-xs">
                    <span className="text-slate-400 font-bold uppercase tracking-wider text-[10px] block mb-2">
                      Imbued Tower Stat Buffs:
                    </span>
                    <div className="grid grid-cols-2 gap-2 text-slate-200">
                      {selectedPotion.statBuffs.damage && <div>⚔️ +{selectedPotion.statBuffs.damage} Damage</div>}
                      {selectedPotion.statBuffs.pierce && <div>🎯 +{selectedPotion.statBuffs.pierce} Pierce</div>}
                      {selectedPotion.statBuffs.splashRadius && <div>💥 +{selectedPotion.statBuffs.splashRadius} Splash</div>}
                      {selectedPotion.statBuffs.chainCount && <div>⚡ +{selectedPotion.statBuffs.chainCount} Lightning Chain</div>}
                      {selectedPotion.statBuffs.slowEffect && <div>❄️ 50% Slow Effect</div>}
                    </div>
                  </div>
                )}
              </div>

              {/* Purchase button */}
              <div className="mt-4 pt-3 border-t border-slate-800 flex items-center justify-between">
                <div>
                  <span className="text-xs text-slate-400 block font-bold">Cost to Brew</span>
                  <span className="text-amber-400 font-mono font-bold text-sm">
                    🪙 {selectedPotion.costSilver} Silver
                  </span>
                </div>
                <button
                  onClick={() => handleBrewPotion(selectedPotion)}
                  disabled={userProfile.currencies.silver < selectedPotion.costSilver}
                  className={`px-6 py-2.5 rounded-xl font-black text-xs transition-all ${
                    userProfile.currencies.silver < selectedPotion.costSilver
                      ? 'bg-slate-800 text-slate-500 cursor-not-allowed border border-slate-700'
                      : 'bg-emerald-600 hover:bg-emerald-500 text-white shadow-lg active:scale-95'
                  }`}
                >
                  {userProfile.currencies.silver < selectedPotion.costSilver ? 'INSUFFICIENT SILVER' : 'BREW CONCOCTION'}
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
