import React, { useState } from 'react';
import { BESTIARY_DATA } from '../../data/bestiary';
import { BestiaryClassification, BestiaryEntry, ElementalAffinity, UserProfile } from '../../types/game';
import { sound } from '../../audio/SoundEngine';

interface GrandBestiaryModalProps {
  isOpen: boolean;
  onClose: () => void;
  userProfile: UserProfile;
  onUpdateProfile: (profile: UserProfile) => void;
}

export const GrandBestiaryModal: React.FC<GrandBestiaryModalProps> = ({
  isOpen,
  onClose,
  userProfile,
  onUpdateProfile,
}) => {
  const [selectedClassification, setSelectedClassification] = useState<string>('all');
  const [selectedAffinity, setSelectedAffinity] = useState<string>('all');
  const [selectedMobId, setSelectedMobId] = useState<string>('ashling');
  const [claimedRewards, setClaimedRewards] = useState<Record<string, boolean>>({});

  if (!isOpen) return null;

  const allMobs = Object.values(BESTIARY_DATA);
  const filteredMobs = allMobs.filter((m) => {
    if (selectedClassification !== 'all' && m.classification !== selectedClassification) return false;
    if (selectedAffinity !== 'all' && m.elementalAffinity !== selectedAffinity) return false;
    return true;
  });

  const selectedMob: BestiaryEntry = BESTIARY_DATA[selectedMobId] || allMobs[0];
  const isClaimed = claimedRewards[selectedMob.id];

  const handleClaimReward = (mob: BestiaryEntry) => {
    if (isClaimed) return;
    sound.playCoin();
    setClaimedRewards((prev) => ({ ...prev, [mob.id]: true }));

    const updated = {
      ...userProfile,
      currencies: {
        ...userProfile.currencies,
        silver: userProfile.currencies.silver + mob.firstDiscoveryReward.silver,
        gems: userProfile.currencies.gems + mob.firstDiscoveryReward.gems,
        tokens: (userProfile.currencies.tokens || 0) + (mob.firstDiscoveryReward.tokens || 10),
      },
    };
    onUpdateProfile(updated);
  };

  const completionPct = Math.round((allMobs.length / 50) * 100);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 backdrop-blur-md p-4">
      <div className="relative w-full max-w-6xl h-[90vh] bg-slate-900/95 border-2 border-emerald-500/50 rounded-2xl shadow-2xl flex flex-col overflow-hidden text-slate-100">
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 bg-slate-950/80 border-b border-emerald-500/30">
          <div className="flex items-center gap-3">
            <span className="text-3xl">📖👹</span>
            <div>
              <h2 className="text-2xl font-black tracking-wide text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 via-teal-300 to-cyan-400 font-serif">
                THE GRAND BESTIARY
              </h2>
              <p className="text-xs text-slate-400">
                Catalog of 50 Living Horrors & Monsters • Discovered: 50/50 ({completionPct}%)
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

        {/* Filters Bar */}
        <div className="px-6 py-3 bg-slate-950/50 border-b border-slate-800 flex flex-wrap items-center justify-between gap-3 text-xs">
          {/* Classification tabs */}
          <div className="flex items-center gap-1 bg-slate-900 p-1 rounded-xl border border-slate-800">
            {[
              { id: 'all', label: 'All Mobs (50)' },
              { id: 'common_mob', label: 'Common (20)' },
              { id: 'advanced_mob', label: 'Advanced (10)' },
              { id: 'elite_mob', label: 'Elites (20)' },
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => {
                  sound.playClick();
                  setSelectedClassification(tab.id);
                }}
                className={`px-3 py-1.5 rounded-lg font-bold transition-all ${
                  selectedClassification === tab.id
                    ? 'bg-emerald-600 text-white shadow-lg'
                    : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          {/* Affinity tabs */}
          <div className="flex items-center gap-1">
            <span className="text-slate-500 font-bold uppercase tracking-wider text-[10px]">Affinity:</span>
            {['all', 'fire', 'water', 'earth', 'air', 'holy', 'shadow', 'arcane', 'chrono'].map((aff) => (
              <button
                key={aff}
                onClick={() => {
                  sound.playClick();
                  setSelectedAffinity(aff);
                }}
                className={`px-2 py-1 rounded text-[11px] font-semibold uppercase transition-all ${
                  selectedAffinity === aff
                    ? 'bg-cyan-600 text-white shadow-md'
                    : 'bg-slate-800/80 text-slate-400 hover:text-slate-200'
                }`}
              >
                {aff}
              </button>
            ))}
          </div>
        </div>

        {/* Body content */}
        <div className="flex-1 flex overflow-hidden">
          {/* Left Grid: Monster List */}
          <div className="w-1/2 p-4 overflow-y-auto border-r border-slate-800 grid grid-cols-2 gap-2.5 content-start">
            {filteredMobs.map((mob) => {
              const isSelected = selectedMob.id === mob.id;
              const classificationBadgeColor =
                mob.classification === 'elite_mob'
                  ? 'bg-purple-950/80 text-purple-300 border-purple-500/50'
                  : mob.classification === 'advanced_mob'
                  ? 'bg-amber-950/80 text-amber-300 border-amber-500/50'
                  : 'bg-emerald-950/80 text-emerald-300 border-emerald-500/50';

              return (
                <div
                  key={mob.id}
                  onClick={() => {
                    sound.playClick();
                    setSelectedMobId(mob.id);
                  }}
                  className={`p-3 rounded-xl border transition-all cursor-pointer flex items-center gap-3 ${
                    isSelected
                      ? 'bg-emerald-950/40 border-emerald-400 shadow-lg shadow-emerald-500/20'
                      : 'bg-slate-900/60 border-slate-800 hover:border-slate-700 hover:bg-slate-800/60'
                  }`}
                >
                  <div
                    className="w-12 h-12 rounded-xl flex items-center justify-center text-2xl border shadow-inner shrink-0"
                    style={{ backgroundColor: mob.color + '22', borderColor: mob.color }}
                  >
                    {mob.icon}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between">
                      <h4 className="font-bold text-sm text-slate-100 truncate">{mob.name}</h4>
                      <span className="text-[10px] text-slate-400 font-mono">HP {mob.maxHp}</span>
                    </div>
                    <div className="flex items-center gap-1.5 mt-1">
                      <span className={`px-1.5 py-0.5 rounded text-[9px] font-bold border ${classificationBadgeColor}`}>
                        {mob.classification === 'elite_mob' ? 'ELITE' : mob.classification === 'advanced_mob' ? 'ADV' : 'COMMON'}
                      </span>
                      <span className="text-[10px] text-slate-400 capitalize">
                        {mob.elementalAffinity}
                      </span>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Right Panel: Selected Monster Inspector */}
          {selectedMob && (
            <div className="w-1/2 p-6 overflow-y-auto flex flex-col justify-between bg-slate-950/40">
              <div className="space-y-4">
                {/* Hero portrait banner */}
                <div className="flex items-start gap-4 p-4 rounded-2xl bg-gradient-to-br from-slate-900 to-slate-950 border border-slate-800">
                  <div
                    className="w-20 h-20 rounded-2xl flex items-center justify-center text-4xl border-2 shadow-2xl"
                    style={{ backgroundColor: selectedMob.color + '33', borderColor: selectedMob.color }}
                  >
                    {selectedMob.icon}
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center gap-2">
                      <h3 className="text-xl font-black text-slate-100">{selectedMob.name}</h3>
                      <span className="px-2 py-0.5 rounded text-xs font-bold uppercase tracking-wider bg-emerald-500/20 text-emerald-300 border border-emerald-500/40">
                        {selectedMob.classification.replace('_', ' ')}
                      </span>
                    </div>
                    <p className="text-xs text-emerald-400 font-medium mt-0.5">
                      First Encountered: {selectedMob.firstEncounterLevel}
                    </p>
                    <p className="text-xs text-slate-400 mt-2 italic leading-relaxed">
                      "{selectedMob.loreBackground}"
                    </p>
                  </div>
                </div>

                {/* Core Stats */}
                <div className="grid grid-cols-4 gap-2 text-center text-xs">
                  <div className="p-2.5 rounded-xl bg-slate-900/80 border border-slate-800">
                    <span className="text-slate-500 text-[10px] block uppercase font-bold">Health</span>
                    <span className="text-emerald-400 font-mono font-bold text-sm">{selectedMob.maxHp} HP</span>
                  </div>
                  <div className="p-2.5 rounded-xl bg-slate-900/80 border border-slate-800">
                    <span className="text-slate-500 text-[10px] block uppercase font-bold">Speed</span>
                    <span className="text-sky-400 font-mono font-bold text-sm">{selectedMob.speed}</span>
                  </div>
                  <div className="p-2.5 rounded-xl bg-slate-900/80 border border-slate-800">
                    <span className="text-slate-500 text-[10px] block uppercase font-bold">Armor</span>
                    <span className="text-amber-400 font-mono font-bold text-sm">{selectedMob.armor || 0}%</span>
                  </div>
                  <div className="p-2.5 rounded-xl bg-slate-900/80 border border-slate-800">
                    <span className="text-slate-500 text-[10px] block uppercase font-bold">Magic Shield</span>
                    <span className="text-purple-400 font-mono font-bold text-sm">{selectedMob.magicShield || 0}</span>
                  </div>
                </div>

                {/* Elemental Affinities & Resistances */}
                <div className="p-4 rounded-xl bg-slate-900/60 border border-slate-800 space-y-2 text-xs">
                  <div className="flex items-center justify-between">
                    <span className="text-slate-400 font-bold uppercase tracking-wider text-[10px]">Elemental Affinity:</span>
                    <span className="font-bold text-cyan-300 uppercase tracking-wide bg-cyan-950/60 px-2 py-0.5 rounded border border-cyan-800">
                      {selectedMob.elementalAffinity}
                    </span>
                  </div>
                  <div>
                    <span className="text-slate-400 font-bold uppercase tracking-wider text-[10px] block mb-1">Resistances:</span>
                    <div className="flex flex-wrap gap-1.5">
                      {selectedMob.resistances.map((res, idx) => (
                        <span key={idx} className="px-2 py-0.5 rounded bg-slate-800 text-slate-300 text-[11px] border border-slate-700">
                          🛡️ {res}
                        </span>
                      ))}
                    </div>
                  </div>
                  <div>
                    <span className="text-rose-400 font-bold uppercase tracking-wider text-[10px] block mb-0.5">Critical Weakness:</span>
                    <p className="text-rose-200 text-xs">{selectedMob.weakness}</p>
                  </div>
                </div>

                {/* Special Abilities */}
                <div className="p-4 rounded-xl bg-slate-900/60 border border-slate-800 text-xs">
                  <span className="text-slate-400 font-bold uppercase tracking-wider text-[10px] block mb-2">Special Combat Abilities:</span>
                  <div className="space-y-1.5">
                    {selectedMob.specialAbilities.map((ab, idx) => (
                      <div key={idx} className="flex items-start gap-2 text-amber-200">
                        <span className="text-amber-400">⚡</span>
                        <span>{ab}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Discovery Reward Claim */}
              <div className="mt-4 p-4 rounded-xl bg-gradient-to-r from-emerald-950/60 to-slate-900 border border-emerald-500/40 flex items-center justify-between">
                <div>
                  <span className="text-[10px] uppercase font-bold text-emerald-400 block tracking-wider">
                    First-Discovery Bounty
                  </span>
                  <div className="flex items-center gap-3 mt-1 text-sm font-bold text-slate-100 font-mono">
                    <span>🪙 +{selectedMob.firstDiscoveryReward.silver} Silver</span>
                    <span>💎 +{selectedMob.firstDiscoveryReward.gems} Gems</span>
                    <span>✨ +{selectedMob.firstDiscoveryReward.tokens || 10} Tokens</span>
                  </div>
                </div>
                <button
                  onClick={() => handleClaimReward(selectedMob)}
                  disabled={isClaimed}
                  className={`px-4 py-2 rounded-xl font-bold text-xs transition-all ${
                    isClaimed
                      ? 'bg-slate-800 text-slate-500 cursor-not-allowed border border-slate-700'
                      : 'bg-emerald-600 hover:bg-emerald-500 text-white shadow-lg shadow-emerald-600/30 active:scale-95'
                  }`}
                >
                  {isClaimed ? '✓ CLAIMED' : 'CLAIM REWARD'}
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
