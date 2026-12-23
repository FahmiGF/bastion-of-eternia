import React, { useState } from 'react';
import { TOWER_SPELLS_DATA } from '../../data/spells';
import { TowerSpell, UserProfile } from '../../types/game';
import { sound } from '../../audio/SoundEngine';

interface TowerSpellbookModalProps {
  isOpen: boolean;
  onClose: () => void;
  userProfile: UserProfile;
  onUpdateProfile: (profile: UserProfile) => void;
}

export const TowerSpellbookModal: React.FC<TowerSpellbookModalProps> = ({
  isOpen,
  onClose,
  userProfile,
  onUpdateProfile,
}) => {
  const [selectedTowerKey, setSelectedTowerKey] = useState<string>('dragonfire_bastion');
  const [spellLevels, setSpellLevels] = useState<Record<string, { level: number; power: number; efficiency: number; specialization: number }>>({});

  if (!isOpen) return null;

  const allSpells = Object.entries(TOWER_SPELLS_DATA);
  const selectedSpellEntry = TOWER_SPELLS_DATA[selectedTowerKey] || allSpells[0][1];

  const currentLevels = spellLevels[selectedSpellEntry.id] || {
    level: selectedSpellEntry.currentLevel,
    power: selectedSpellEntry.branches.power.level,
    efficiency: selectedSpellEntry.branches.efficiency.level,
    specialization: selectedSpellEntry.branches.specialization.level,
  };

  const handleUpgradeBranch = (branchKey: 'power' | 'efficiency' | 'specialization') => {
    const costSilver = 200 * currentLevels[branchKey];
    if (userProfile.currencies.silver < costSilver) {
      sound.playDefeat();
      return;
    }

    sound.playMagic();
    const updatedCurrencies = {
      ...userProfile.currencies,
      silver: userProfile.currencies.silver - costSilver,
    };
    onUpdateProfile({ ...userProfile, currencies: updatedCurrencies });

    setSpellLevels((prev) => ({
      ...prev,
      [selectedSpellEntry.id]: {
        ...currentLevels,
        [branchKey]: Math.min(5, currentLevels[branchKey] + 1),
        level: Math.min(10, currentLevels.level + 1),
      },
    }));
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 backdrop-blur-md p-4">
      <div className="relative w-full max-w-5xl h-[85vh] bg-slate-900/95 border-2 border-indigo-500/50 rounded-2xl shadow-2xl flex flex-col overflow-hidden text-slate-100">
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 bg-slate-950/80 border-b border-indigo-500/30">
          <div className="flex items-center gap-3">
            <span className="text-3xl">📜✨</span>
            <div>
              <h2 className="text-2xl font-black tracking-wide text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 via-sky-300 to-purple-400 font-serif">
                THE TOWER SPELLBOOK
              </h2>
              <p className="text-xs text-slate-400">
                Active Tactical Abilities & 3-Branch Specialization Trees • Level 1-10 Progression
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

        {/* Content */}
        <div className="flex-1 flex overflow-hidden">
          {/* Left: Towers list */}
          <div className="w-1/3 p-4 overflow-y-auto border-r border-slate-800 space-y-2">
            {allSpells.map(([towerId, spell]) => {
              const isSelected = selectedTowerKey === towerId;
              const lvl = spellLevels[spell.id]?.level || spell.currentLevel;

              return (
                <div
                  key={towerId}
                  onClick={() => {
                    sound.playClick();
                    setSelectedTowerKey(towerId);
                  }}
                  className={`p-3 rounded-xl border transition-all cursor-pointer flex items-center gap-3 ${
                    isSelected
                      ? 'bg-indigo-950/40 border-indigo-400 shadow-lg shadow-indigo-500/20'
                      : 'bg-slate-900/60 border-slate-800 hover:border-slate-700 hover:bg-slate-800/60'
                  }`}
                >
                  <div className="w-10 h-10 rounded-xl bg-slate-950 border border-slate-700 flex items-center justify-center text-xl shrink-0">
                    {spell.icon}
                  </div>
                  <div className="flex-1 min-w-0">
                    <h4 className="font-bold text-xs text-slate-100 truncate">{spell.name}</h4>
                    <p className="text-[10px] text-slate-400 truncate">Tower: {spell.towerId}</p>
                    <div className="flex items-center gap-2 mt-1">
                      <span className="text-[10px] font-mono text-indigo-400 font-bold">LVL {lvl}/10</span>
                      <span className="text-[10px] font-mono text-slate-500">CD {spell.baseCooldown}s</span>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Right: Spell Detail & 3 Branches */}
          <div className="w-2/3 p-6 overflow-y-auto flex flex-col justify-between bg-slate-950/40">
            <div className="space-y-5">
              {/* Spell Overview */}
              <div className="p-4 rounded-2xl bg-gradient-to-br from-indigo-950/40 via-slate-900 to-slate-950 border border-indigo-500/30">
                <div className="flex items-start gap-4">
                  <div className="w-16 h-16 rounded-2xl bg-slate-950 border-2 border-indigo-500 flex items-center justify-center text-3xl shadow-xl">
                    {selectedSpellEntry.icon}
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center gap-2">
                      <h3 className="text-xl font-black text-slate-100">{selectedSpellEntry.name}</h3>
                      <span className="px-2 py-0.5 rounded text-xs font-bold uppercase bg-indigo-500/20 text-indigo-300 border border-indigo-500/40">
                        Level {currentLevels.level}/10
                      </span>
                    </div>
                    <p className="text-xs text-indigo-400 font-medium mt-0.5">
                      Target Tower: {selectedSpellEntry.towerId} • Base Cooldown: {selectedSpellEntry.baseCooldown}s • Mana: {selectedSpellEntry.manaCost}
                    </p>
                    <p className="text-xs text-slate-300 mt-2 leading-relaxed">
                      {selectedSpellEntry.description}
                    </p>
                  </div>
                </div>
              </div>

              {/* 3 Upgrade Branches */}
              <div className="space-y-3">
                <h4 className="text-xs uppercase font-bold text-indigo-400 tracking-wider">
                  Select Upgrade Branch:
                </h4>

                {/* Power Branch */}
                <div className="p-4 rounded-xl bg-slate-900/70 border border-slate-800 flex items-center justify-between">
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="text-rose-400 text-sm">⚔️</span>
                      <h5 className="font-bold text-sm text-slate-100">{selectedSpellEntry.branches.power.name}</h5>
                      <span className="text-[10px] px-1.5 py-0.5 rounded bg-rose-950/60 text-rose-300 border border-rose-800 font-mono">
                        Rank {currentLevels.power}/5
                      </span>
                    </div>
                    <p className="text-xs text-slate-400 mt-1">
                      {selectedSpellEntry.branches.power.bonusDescription}
                    </p>
                  </div>
                  <button
                    onClick={() => handleUpgradeBranch('power')}
                    disabled={currentLevels.power >= 5}
                    className={`px-4 py-2 rounded-xl font-bold text-xs transition-all ${
                      currentLevels.power >= 5
                        ? 'bg-slate-800 text-slate-500 cursor-not-allowed border border-slate-700'
                        : 'bg-rose-600 hover:bg-rose-500 text-white shadow-lg active:scale-95'
                    }`}
                  >
                    {currentLevels.power >= 5 ? 'MAXED' : `UPGRADE (${200 * currentLevels.power}g)`}
                  </button>
                </div>

                {/* Efficiency Branch */}
                <div className="p-4 rounded-xl bg-slate-900/70 border border-slate-800 flex items-center justify-between">
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="text-cyan-400 text-sm">⚡</span>
                      <h5 className="font-bold text-sm text-slate-100">{selectedSpellEntry.branches.efficiency.name}</h5>
                      <span className="text-[10px] px-1.5 py-0.5 rounded bg-cyan-950/60 text-cyan-300 border border-cyan-800 font-mono">
                        Rank {currentLevels.efficiency}/5
                      </span>
                    </div>
                    <p className="text-xs text-slate-400 mt-1">
                      {selectedSpellEntry.branches.efficiency.bonusDescription}
                    </p>
                  </div>
                  <button
                    onClick={() => handleUpgradeBranch('efficiency')}
                    disabled={currentLevels.efficiency >= 5}
                    className={`px-4 py-2 rounded-xl font-bold text-xs transition-all ${
                      currentLevels.efficiency >= 5
                        ? 'bg-slate-800 text-slate-500 cursor-not-allowed border border-slate-700'
                        : 'bg-cyan-600 hover:bg-cyan-500 text-white shadow-lg active:scale-95'
                    }`}
                  >
                    {currentLevels.efficiency >= 5 ? 'MAXED' : `UPGRADE (${200 * currentLevels.efficiency}g)`}
                  </button>
                </div>

                {/* Specialization Branch */}
                <div className="p-4 rounded-xl bg-slate-900/70 border border-slate-800 flex items-center justify-between">
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="text-purple-400 text-sm">🔮</span>
                      <h5 className="font-bold text-sm text-slate-100">{selectedSpellEntry.branches.specialization.name}</h5>
                      <span className="text-[10px] px-1.5 py-0.5 rounded bg-purple-950/60 text-purple-300 border border-purple-800 font-mono">
                        Rank {currentLevels.specialization}/5
                      </span>
                    </div>
                    <p className="text-xs text-slate-400 mt-1">
                      {selectedSpellEntry.branches.specialization.bonusDescription}
                    </p>
                  </div>
                  <button
                    onClick={() => handleUpgradeBranch('specialization')}
                    disabled={currentLevels.specialization >= 5}
                    className={`px-4 py-2 rounded-xl font-bold text-xs transition-all ${
                      currentLevels.specialization >= 5
                        ? 'bg-slate-800 text-slate-500 cursor-not-allowed border border-slate-700'
                        : 'bg-purple-600 hover:bg-purple-500 text-white shadow-lg active:scale-95'
                    }`}
                  >
                    {currentLevels.specialization >= 5 ? 'MAXED' : `UPGRADE (${200 * currentLevels.specialization}g)`}
                  </button>
                </div>
              </div>
            </div>

            {/* Footer */}
            <div className="mt-4 pt-3 border-t border-slate-800 flex items-center justify-between text-xs text-slate-400">
              <span>Kingdom Silver: <strong className="text-amber-400 font-mono">{userProfile.currencies.silver.toLocaleString()}g</strong></span>
              <span className="text-slate-500">Spell power scales automatically during live gameplay</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
