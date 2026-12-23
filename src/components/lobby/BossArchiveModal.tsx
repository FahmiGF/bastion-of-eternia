import React, { useState } from 'react';
import { BOSS_ARCHIVE_DATA } from '../../data/bosses';
import { BossArchiveEntry, UserProfile } from '../../types/game';
import { sound } from '../../audio/SoundEngine';

interface BossArchiveModalProps {
  isOpen: boolean;
  onClose: () => void;
  userProfile: UserProfile;
  onLaunchBossRush?: (bossId: string) => void;
}

export const BossArchiveModal: React.FC<BossArchiveModalProps> = ({
  isOpen,
  onClose,
  userProfile,
  onLaunchBossRush,
}) => {
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [selectedBossId, setSelectedBossId] = useState<string>('ignaroth');

  if (!isOpen) return null;

  const allBosses = Object.values(BOSS_ARCHIVE_DATA);
  const filteredBosses = allBosses.filter((b) => {
    if (selectedCategory !== 'all' && b.category !== selectedCategory) return false;
    return true;
  });

  const selectedBoss: BossArchiveEntry = BOSS_ARCHIVE_DATA[selectedBossId] || allBosses[0];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 backdrop-blur-md p-4">
      <div className="relative w-full max-w-6xl h-[90vh] bg-slate-900/95 border-2 border-rose-500/50 rounded-2xl shadow-2xl flex flex-col overflow-hidden text-slate-100">
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 bg-slate-950/80 border-b border-rose-500/30">
          <div className="flex items-center gap-3">
            <span className="text-3xl">👑☠️</span>
            <div>
              <h2 className="text-2xl font-black tracking-wide text-transparent bg-clip-text bg-gradient-to-r from-rose-400 via-amber-300 to-red-500 font-serif">
                THE ETERNAL BOSS ARCHIVE
              </h2>
              <p className="text-xs text-slate-400">
                30 Primeval World Bosses, Secret Titans & Demonic Sovereigns • 4-Phase Authoritative Mechanics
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

        {/* Categories Bar */}
        <div className="px-6 py-3 bg-slate-950/50 border-b border-slate-800 flex items-center gap-2 text-xs">
          {[
            { id: 'all', label: 'All Bosses (30)' },
            { id: 'world_boss', label: 'World Bosses (10)' },
            { id: 'secret_boss', label: 'Secret Titans (10)' },
            { id: 'additional_boss', label: 'Additional Bosses (10)' },
          ].map((cat) => (
            <button
              key={cat.id}
              onClick={() => {
                sound.playClick();
                setSelectedCategory(cat.id);
              }}
              className={`px-3 py-1.5 rounded-lg font-bold transition-all ${
                selectedCategory === cat.id
                  ? 'bg-rose-600 text-white shadow-lg shadow-rose-600/30'
                  : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Content */}
        <div className="flex-1 flex overflow-hidden">
          {/* Left List */}
          <div className="w-1/2 p-4 overflow-y-auto border-r border-slate-800 grid grid-cols-2 gap-2.5 content-start">
            {filteredBosses.map((b) => {
              const isSelected = selectedBoss.id === b.id;
              const categoryColor =
                b.category === 'secret_boss'
                  ? 'bg-purple-950/80 text-purple-300 border-purple-500/40'
                  : b.category === 'world_boss'
                  ? 'bg-red-950/80 text-red-300 border-red-500/40'
                  : 'bg-amber-950/80 text-amber-300 border-amber-500/40';

              return (
                <div
                  key={b.id}
                  onClick={() => {
                    sound.playClick();
                    setSelectedBossId(b.id);
                  }}
                  className={`p-3 rounded-xl border transition-all cursor-pointer flex items-center gap-3 ${
                    isSelected
                      ? 'bg-rose-950/40 border-rose-400 shadow-lg shadow-rose-500/20'
                      : 'bg-slate-900/60 border-slate-800 hover:border-slate-700 hover:bg-slate-800/60'
                  }`}
                >
                  <div className="w-12 h-12 rounded-xl bg-slate-950 border border-slate-700 flex items-center justify-center text-2xl shadow-inner shrink-0">
                    {b.icon}
                  </div>
                  <div className="flex-1 min-w-0">
                    <h4 className="font-bold text-sm text-slate-100 truncate">{b.name}</h4>
                    <p className="text-[11px] text-slate-400 truncate">{b.title}</p>
                    <div className="flex items-center gap-1.5 mt-1">
                      <span className={`px-1.5 py-0.2 rounded text-[9px] font-bold border ${categoryColor}`}>
                        {b.category.replace('_', ' ').toUpperCase()}
                      </span>
                      <span className="text-[10px] text-slate-400 font-mono">
                        HP {b.maxHp.toLocaleString()}
                      </span>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Right Inspector */}
          {selectedBoss && (
            <div className="w-1/2 p-6 overflow-y-auto flex flex-col justify-between bg-slate-950/40">
              <div className="space-y-4">
                {/* Boss Hero Banner */}
                <div className="p-4 rounded-2xl bg-gradient-to-br from-rose-950/40 via-slate-900 to-slate-950 border border-rose-500/30">
                  <div className="flex items-start gap-4">
                    <div className="w-20 h-20 rounded-2xl bg-slate-950 border-2 border-rose-500 flex items-center justify-center text-4xl shadow-2xl">
                      {selectedBoss.icon}
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center gap-2">
                        <h3 className="text-xl font-black text-rose-300">{selectedBoss.name}</h3>
                        <span className="px-2 py-0.5 rounded text-xs font-bold uppercase bg-rose-500/20 text-rose-300 border border-rose-500/40">
                          {selectedBoss.category.replace('_', ' ')}
                        </span>
                      </div>
                      <p className="text-xs text-amber-400 font-semibold">{selectedBoss.title}</p>
                      <p className="text-xs text-slate-400 mt-2 italic leading-relaxed">
                        "{selectedBoss.introDialogue}"
                      </p>
                    </div>
                  </div>
                </div>

                {/* Combat Stats */}
                <div className="grid grid-cols-4 gap-2 text-center text-xs">
                  <div className="p-2.5 rounded-xl bg-slate-900/80 border border-slate-800">
                    <span className="text-slate-500 text-[10px] block uppercase font-bold">Max Health</span>
                    <span className="text-rose-400 font-mono font-bold text-sm">{selectedBoss.maxHp.toLocaleString()}</span>
                  </div>
                  <div className="p-2.5 rounded-xl bg-slate-900/80 border border-slate-800">
                    <span className="text-slate-500 text-[10px] block uppercase font-bold">Move Speed</span>
                    <span className="text-sky-400 font-mono font-bold text-sm">{selectedBoss.speed}</span>
                  </div>
                  <div className="p-2.5 rounded-xl bg-slate-900/80 border border-slate-800">
                    <span className="text-slate-500 text-[10px] block uppercase font-bold">Armor Plating</span>
                    <span className="text-amber-400 font-mono font-bold text-sm">{selectedBoss.armor}%</span>
                  </div>
                  <div className="p-2.5 rounded-xl bg-slate-900/80 border border-slate-800">
                    <span className="text-slate-500 text-[10px] block uppercase font-bold">Magic Shield</span>
                    <span className="text-purple-400 font-mono font-bold text-sm">{selectedBoss.magicShield}</span>
                  </div>
                </div>

                {/* 4-Phase Breakdown */}
                <div className="space-y-2">
                  <span className="text-xs uppercase font-bold text-rose-400 tracking-wider block">
                    Authoritative 4-Phase State Machine:
                  </span>
                  <div className="space-y-2">
                    {selectedBoss.phases.map((ph) => {
                      const hpPercent = Math.round(ph.hpThreshold * 100);
                      const phaseBadgeColor =
                        ph.phase === 4
                          ? 'bg-red-600 text-white'
                          : ph.phase === 3
                          ? 'bg-rose-600 text-white'
                          : ph.phase === 2
                          ? 'bg-amber-600 text-white'
                          : 'bg-emerald-600 text-white';

                      return (
                        <div key={ph.phase} className="p-3 rounded-xl bg-slate-900/70 border border-slate-800 text-xs">
                          <div className="flex items-center justify-between mb-1">
                            <div className="flex items-center gap-2">
                              <span className={`w-5 h-5 rounded-full flex items-center justify-center text-[10px] font-black ${phaseBadgeColor}`}>
                                {ph.phase}
                              </span>
                              <span className="font-bold text-slate-100">{ph.name}</span>
                            </div>
                            <span className="text-[11px] font-mono text-slate-400">
                              Trigger: ≤ {hpPercent}% HP
                            </span>
                          </div>
                          <p className="text-slate-300 text-[11px] leading-relaxed">{ph.description}</p>
                          {ph.summonCreeps && ph.summonCreeps.length > 0 && (
                            <div className="mt-1.5 flex items-center gap-2 text-[10px] text-amber-300">
                              <span className="font-bold">Summons:</span>
                              {ph.summonCreeps.map((sc, idx) => (
                                <span key={idx} className="px-1.5 py-0.5 rounded bg-slate-800 border border-slate-700">
                                  {sc.count}x {sc.enemyId}
                                </span>
                              ))}
                            </div>
                          )}
                        </div>
                      );
                    })}
                  </div>
                </div>

                {/* Drop Loot */}
                <div className="p-3 rounded-xl bg-slate-900/60 border border-slate-800 text-xs flex items-center justify-between">
                  <span className="text-slate-400 font-bold uppercase tracking-wider text-[10px]">
                    Bounty Loot Drops:
                  </span>
                  <div className="flex items-center gap-3 font-mono font-bold text-slate-200">
                    <span>🪙 {selectedBoss.dropLoot.silver} Silver</span>
                    <span>💎 {selectedBoss.dropLoot.gems} Gems</span>
                    <span>✨ {selectedBoss.dropLoot.tokens} Tokens</span>
                    {selectedBoss.dropLoot.relicId && (
                      <span className="text-amber-400">🏺 {selectedBoss.dropLoot.relicId}</span>
                    )}
                  </div>
                </div>
              </div>

              {/* Action Button */}
              <div className="mt-4 pt-3 border-t border-slate-800 flex items-center justify-between">
                <span className="text-xs text-slate-500 font-mono">
                  Theme: {selectedBoss.musicTrack}
                </span>
                <button
                  onClick={() => {
                    sound.playWaveHorn();
                    if (onLaunchBossRush) onLaunchBossRush(selectedBoss.id);
                  }}
                  className="px-6 py-2.5 rounded-xl font-black text-xs bg-gradient-to-r from-rose-600 to-red-600 hover:from-rose-500 hover:to-red-500 text-white shadow-xl shadow-rose-600/30 transition-all active:scale-95 flex items-center gap-2"
                >
                  <span>⚔️</span>
                  <span>CHALLENGE IN BOSS RUSH</span>
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
