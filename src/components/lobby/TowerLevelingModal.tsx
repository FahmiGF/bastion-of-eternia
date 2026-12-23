import React, { useState } from 'react';
import { useGame } from '../../context/GameContext';
import { TOWERS_DATA } from '../../data/towers';
import {
  MAX_TOWER_LEVEL,
  MAX_TOWER_MASTERY_LEVEL,
  TOWER_STAT_POINT_BENEFITS,
  TOWER_AWAKENING_REGISTRY,
  TOWER_EQUIPMENT_CATALOG,
  TOWER_SPECIALIZATION_BRANCHES,
  calculateEffectiveTowerStats,
  createDefaultTowerProgression
} from '../../data/expansion7Progression';
import { TowerStatCategory, TowerStatAllocation, TowerProgressionRecord, TowerSpecializationBranch } from '../../types/game';
import { sound } from '../../audio/SoundEngine';

interface TowerLevelingModalProps {
  isOpen: boolean;
  onClose: () => void;
  initialTowerId?: string;
}

export const TowerLevelingModal: React.FC<TowerLevelingModalProps> = ({
  isOpen,
  onClose,
  initialTowerId = 'elderwood_guardian'
}) => {
  const { profile, updateProfile, addCurrencies } = useGame();

  const [selectedTowerId, setSelectedTowerId] = useState<string>(initialTowerId);
  const [activeTab, setActiveTab] = useState<'stats' | 'awakening' | 'equipment' | 'specialization' | 'builds'>('stats');
  const [savedBuildName, setSavedBuildName] = useState<string>('');
  const [feedbackMsg, setFeedbackMsg] = useState<string>('');

  if (!isOpen) return null;

  const tower = TOWERS_DATA[selectedTowerId] || Object.values(TOWERS_DATA)[0];

  // Retrieve or initialize progression record from profile
  const progressionRecords = profile.towerProgressionRecords || {};
  const currentRecord: TowerProgressionRecord = progressionRecords[selectedTowerId] || createDefaultTowerProgression(selectedTowerId);

  const stats = currentRecord.allocatedStats;
  const unspentPoints = currentRecord.unspentStatPoints;

  // Calculate live preview stats
  const previewStats = calculateEffectiveTowerStats(tower.baseStats, currentRecord, currentRecord.equippedTowerEquipment);

  const handleAllocateStat = (cat: TowerStatCategory, delta: number) => {
    sound.playClick();
    if (delta > 0 && unspentPoints < delta) return;
    if (delta < 0 && (stats[cat] || 0) < Math.abs(delta)) return;

    const maxLimit = TOWER_STAT_POINT_BENEFITS[cat].maxAllocatable;
    if (delta > 0 && (stats[cat] || 0) + delta > maxLimit) {
      setFeedbackMsg(`Maximum allocatable points reached for ${cat} (${maxLimit}).`);
      return;
    }

    const updatedAlloc: TowerStatAllocation = {
      ...stats,
      [cat]: Math.max(0, (stats[cat] || 0) + delta)
    };

    const updatedRecord: TowerProgressionRecord = {
      ...currentRecord,
      unspentStatPoints: unspentPoints - delta,
      allocatedStats: updatedAlloc
    };

    const updatedRecords = {
      ...progressionRecords,
      [selectedTowerId]: updatedRecord
    };

    updateProfile({ towerProgressionRecords: updatedRecords });
    setFeedbackMsg(`Allocated ${delta > 0 ? '+' : ''}${delta} to ${TOWER_STAT_POINT_BENEFITS[cat].label}.`);
  };

  const handleResetAllocation = () => {
    sound.playClick();
    let totalSpent = 0;
    (Object.keys(stats) as TowerStatCategory[]).forEach(k => {
      totalSpent += stats[k] || 0;
    });

    const resetAlloc: TowerStatAllocation = {
      power: 0,
      precision: 0,
      attackSpeed: 0,
      range: 0,
      splashRadius: 0,
      critChance: 0,
      critPower: 0,
      efficiency: 0
    };

    const updatedRecord: TowerProgressionRecord = {
      ...currentRecord,
      unspentStatPoints: unspentPoints + totalSpent,
      allocatedStats: resetAlloc
    };

    const updatedRecords = {
      ...progressionRecords,
      [selectedTowerId]: updatedRecord
    };

    updateProfile({ towerProgressionRecords: updatedRecords });
    setFeedbackMsg(`Reset all stat points. Refunded ${totalSpent} points.`);
  };

  const handleLevelUp = (levelsToAdd: number) => {
    sound.playUpgrade();
    const newLevel = Math.min(MAX_TOWER_LEVEL, currentRecord.level + levelsToAdd);
    const addedPoints = (newLevel - currentRecord.level) * 2;

    const updatedRecord: TowerProgressionRecord = {
      ...currentRecord,
      level: newLevel,
      unspentStatPoints: unspentPoints + addedPoints
    };

    const updatedRecords = {
      ...progressionRecords,
      [selectedTowerId]: updatedRecord
    };

    updateProfile({ towerProgressionRecords: updatedRecords });
    setFeedbackMsg(`Leveled up to Level ${newLevel}! Gained +${addedPoints} stat points.`);
  };

  const handleApplyPreset = (presetType: 'destruction' | 'precision' | 'balanced') => {
    sound.playClick();
    let totalPoints = unspentPoints;
    (Object.keys(stats) as TowerStatCategory[]).forEach(k => {
      totalPoints += stats[k] || 0;
    });

    let newAlloc: TowerStatAllocation;
    if (presetType === 'destruction') {
      newAlloc = {
        power: Math.min(50, Math.floor(totalPoints * 0.5)),
        precision: Math.min(40, Math.floor(totalPoints * 0.2)),
        attackSpeed: Math.min(40, Math.floor(totalPoints * 0.15)),
        range: 0,
        splashRadius: Math.min(35, Math.floor(totalPoints * 0.1)),
        critChance: 0,
        critPower: Math.min(40, Math.floor(totalPoints * 0.05)),
        efficiency: 0
      };
    } else if (presetType === 'precision') {
      newAlloc = {
        power: Math.min(50, Math.floor(totalPoints * 0.2)),
        precision: Math.min(40, Math.floor(totalPoints * 0.4)),
        attackSpeed: Math.min(40, Math.floor(totalPoints * 0.1)),
        range: Math.min(50, Math.floor(totalPoints * 0.3)),
        splashRadius: 0,
        critChance: 0,
        critPower: 0,
        efficiency: 0
      };
    } else {
      // Balanced
      const portion = Math.floor(totalPoints / 8);
      newAlloc = {
        power: portion,
        precision: portion,
        attackSpeed: portion,
        range: portion,
        splashRadius: portion,
        critChance: portion,
        critPower: portion,
        efficiency: portion
      };
    }

    let spent = 0;
    (Object.keys(newAlloc) as TowerStatCategory[]).forEach(k => {
      spent += newAlloc[k] || 0;
    });

    const updatedRecord: TowerProgressionRecord = {
      ...currentRecord,
      unspentStatPoints: Math.max(0, totalPoints - spent),
      allocatedStats: newAlloc
    };

    const updatedRecords = {
      ...progressionRecords,
      [selectedTowerId]: updatedRecord
    };

    updateProfile({ towerProgressionRecords: updatedRecords });
    setFeedbackMsg(`Applied ${presetType.toUpperCase()} recommended build preset.`);
  };

  const handleEvolve = () => {
    const awakening = TOWER_AWAKENING_REGISTRY[selectedTowerId];
    if (!awakening) {
      setFeedbackMsg('This tower has reached maximum awakening line.');
      return;
    }

    const nextStage = Math.min(5, (currentRecord.evolutionStage || 1) + 1);
    const req = awakening.evolutionRequirements[nextStage - 1];

    if (currentRecord.level < req.minTowerLevel) {
      setFeedbackMsg(`Requires Tower Level ${req.minTowerLevel} (Current: ${currentRecord.level}).`);
      return;
    }

    const userMasterySeals = profile.currencies?.masterySeals ?? profile.masterySeals ?? 0;
    const userSilver = profile.currencies?.silver ?? profile.silver ?? 0;

    if (userMasterySeals < req.requiredSeals) {
      setFeedbackMsg(`Requires ${req.requiredSeals} Mastery Seals (Have: ${userMasterySeals}).`);
      return;
    }

    if (userSilver < req.requiredSilver) {
      setFeedbackMsg(`Requires ${req.requiredSilver} Silver (Have: ${userSilver}).`);
      return;
    }

    addCurrencies({ silver: -req.requiredSilver, masterySeals: -req.requiredSeals });

    const updatedRecord: TowerProgressionRecord = {
      ...currentRecord,
      evolutionStage: nextStage as any
    };

    const updatedRecords = {
      ...progressionRecords,
      [selectedTowerId]: updatedRecord
    };

    updateProfile({ towerProgressionRecords: updatedRecords });
    setFeedbackMsg(`Awakened to ${awakening.stageNames[nextStage - 1]} (Stage ${nextStage})!`);
  };

  const awakening = TOWER_AWAKENING_REGISTRY[selectedTowerId];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-md p-4">
      <div className="relative flex flex-col w-full max-w-5xl h-[88vh] bg-slate-900 border border-slate-700/80 rounded-2xl shadow-2xl overflow-hidden text-slate-100">
        
        {/* Header Bar */}
        <div className="flex items-center justify-between px-6 py-4 bg-slate-950/70 border-b border-slate-800">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-indigo-600/20 border border-indigo-500/40 flex items-center justify-center text-2xl">
              {tower.icon || '🏰'}
            </div>
            <div>
              <h2 className="text-lg font-black text-amber-300 flex items-center gap-2">
                {tower.name}
                <span className="text-xs px-2 py-0.5 rounded bg-indigo-950/80 border border-indigo-500/40 text-indigo-300 font-mono">
                  Lvl {currentRecord.level}/{MAX_TOWER_LEVEL}
                </span>
                <span className="text-xs px-2 py-0.5 rounded bg-purple-950/80 border border-purple-500/40 text-purple-300 font-mono">
                  Mastery {currentRecord.masteryLevel}/{MAX_TOWER_MASTERY_LEVEL}
                </span>
                <span className="text-xs px-2 py-0.5 rounded bg-amber-950/80 border border-amber-500/40 text-amber-300 font-mono">
                  Evo {currentRecord.evolutionStage}/5
                </span>
              </h2>
              <p className="text-xs text-slate-400">
                {tower.faction} • {tower.class} • {tower.description}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            {/* Quick Tower Selector */}
            <select
              value={selectedTowerId}
              onChange={(e) => setSelectedTowerId(e.target.value)}
              className="px-3 py-1.5 bg-slate-800 border border-slate-700 rounded-lg text-xs font-bold text-slate-200 focus:outline-none focus:border-amber-400"
            >
              {Object.values(TOWERS_DATA).slice(0, 30).map((t) => (
                <option key={t.id} value={t.id}>
                  {t.name}
                </option>
              ))}
            </select>

            <button
              onClick={onClose}
              className="p-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-400 hover:text-white transition"
            >
              ✕
            </button>
          </div>
        </div>

        {/* Tab Navigation */}
        <div className="flex items-center gap-2 px-6 py-2 bg-slate-950/40 border-b border-slate-800/80 text-xs font-bold">
          <button
            onClick={() => setActiveTab('stats')}
            className={`px-4 py-2 rounded-lg transition ${activeTab === 'stats' ? 'bg-amber-500 text-slate-950 shadow-md' : 'text-slate-400 hover:bg-slate-800/50'}`}
          >
            Stat Allocation ({unspentPoints} Pts Available)
          </button>
          <button
            onClick={() => setActiveTab('awakening')}
            className={`px-4 py-2 rounded-lg transition ${activeTab === 'awakening' ? 'bg-amber-500 text-slate-950 shadow-md' : 'text-slate-400 hover:bg-slate-800/50'}`}
          >
            Tower Awakening & Evolution (Stage {currentRecord.evolutionStage})
          </button>
          <button
            onClick={() => setActiveTab('equipment')}
            className={`px-4 py-2 rounded-lg transition ${activeTab === 'equipment' ? 'bg-amber-500 text-slate-950 shadow-md' : 'text-slate-400 hover:bg-slate-800/50'}`}
          >
            Tower Equipment (10 Types)
          </button>
          <button
            onClick={() => setActiveTab('specialization')}
            className={`px-4 py-2 rounded-lg transition ${activeTab === 'specialization' ? 'bg-amber-500 text-slate-950 shadow-md' : 'text-slate-400 hover:bg-slate-800/50'}`}
          >
            Specialization ({currentRecord.activeSpecialization ? currentRecord.activeSpecialization.toUpperCase() : 'DESTRUCTION'})
          </button>
          <button
            onClick={() => setActiveTab('builds')}
            className={`px-4 py-2 rounded-lg transition ${activeTab === 'builds' ? 'bg-amber-500 text-slate-950 shadow-md' : 'text-slate-400 hover:bg-slate-800/50'}`}
          >
            Build Presets & Export
          </button>
        </div>

        {/* Main Body */}
        <div className="flex-1 overflow-y-auto p-6 space-y-6">
          {feedbackMsg && (
            <div className="px-4 py-2 rounded-xl bg-amber-500/10 border border-amber-500/30 text-xs text-amber-300 flex justify-between items-center">
              <span>{feedbackMsg}</span>
              <button onClick={() => setFeedbackMsg('')} className="text-amber-400 hover:text-white font-bold ml-2">✕</button>
            </div>
          )}

          {/* TAB 1: STAT ALLOCATION */}
          {activeTab === 'stats' && (
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              
              {/* Left Column: 8 Stat Categories */}
              <div className="lg:col-span-2 space-y-4">
                <div className="flex items-center justify-between pb-2 border-b border-slate-800">
                  <h3 className="text-sm font-black text-slate-200 uppercase tracking-wider">
                    8 Individual Stat Categories
                  </h3>
                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => handleLevelUp(1)}
                      className="px-3 py-1 bg-indigo-600 hover:bg-indigo-500 rounded-lg text-xs font-bold text-white transition shadow-sm"
                    >
                      +1 Lvl (+2 Pts)
                    </button>
                    <button
                      onClick={() => handleLevelUp(10)}
                      className="px-3 py-1 bg-purple-600 hover:bg-purple-500 rounded-lg text-xs font-bold text-white transition shadow-sm"
                    >
                      +10 Lvl (+20 Pts)
                    </button>
                    <button
                      onClick={handleResetAllocation}
                      className="px-3 py-1 bg-rose-600/30 hover:bg-rose-600/50 border border-rose-500/40 rounded-lg text-xs font-bold text-rose-300 transition"
                    >
                      Reset Points
                    </button>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  {(Object.keys(TOWER_STAT_POINT_BENEFITS) as TowerStatCategory[]).map((cat) => {
                    const benefit = TOWER_STAT_POINT_BENEFITS[cat];
                    const allocated = stats[cat] || 0;
                    const maxLimit = benefit.maxAllocatable;

                    return (
                      <div
                        key={cat}
                        className="flex flex-col justify-between p-3.5 bg-slate-950/60 border border-slate-800/80 rounded-xl hover:border-slate-700 transition"
                      >
                        <div>
                          <div className="flex items-center justify-between">
                            <span className="text-xs font-black text-amber-300">{benefit.label}</span>
                            <span className="text-xs font-mono font-bold text-slate-300">
                              {allocated} / {maxLimit}
                            </span>
                          </div>
                          <p className="text-[11px] text-slate-400 mt-0.5">{benefit.description}</p>
                          <div className="w-full bg-slate-800 rounded-full h-1.5 mt-2 overflow-hidden">
                            <div
                              className="bg-amber-400 h-full rounded-full transition-all"
                              style={{ width: `${(allocated / maxLimit) * 100}%` }}
                            />
                          </div>
                        </div>

                        <div className="flex items-center justify-end gap-1.5 mt-3 pt-2 border-t border-slate-900">
                          <button
                            onClick={() => handleAllocateStat(cat, -1)}
                            disabled={allocated <= 0}
                            className="w-7 h-7 bg-slate-800 hover:bg-slate-700 disabled:opacity-30 rounded-lg text-xs font-bold text-slate-200 transition"
                          >
                            -1
                          </button>
                          <button
                            onClick={() => handleAllocateStat(cat, 1)}
                            disabled={unspentPoints <= 0 || allocated >= maxLimit}
                            className="w-7 h-7 bg-amber-500 hover:bg-amber-400 disabled:opacity-30 rounded-lg text-xs font-bold text-slate-950 transition"
                          >
                            +1
                          </button>
                          <button
                            onClick={() => handleAllocateStat(cat, 5)}
                            disabled={unspentPoints < 5 || allocated + 5 > maxLimit}
                            className="px-2 h-7 bg-amber-600 hover:bg-amber-500 disabled:opacity-30 rounded-lg text-[10px] font-bold text-white transition"
                          >
                            +5
                          </button>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Right Column: Live Combat Stat Preview */}
              <div className="space-y-4">
                <div className="p-4 bg-slate-950/70 border border-slate-800 rounded-xl space-y-3">
                  <h4 className="text-xs font-black text-sky-300 uppercase tracking-wider">
                    Effective Battlefield Stats
                  </h4>
                  <div className="space-y-2 text-xs">
                    <div className="flex justify-between py-1 border-b border-slate-800/60">
                      <span className="text-slate-400">Total Damage:</span>
                      <strong className="text-amber-300 font-mono text-sm">{previewStats.damage}</strong>
                    </div>
                    <div className="flex justify-between py-1 border-b border-slate-800/60">
                      <span className="text-slate-400">Attack Cadence:</span>
                      <strong className="text-emerald-300 font-mono text-sm">{previewStats.attackSpeed}/s</strong>
                    </div>
                    <div className="flex justify-between py-1 border-b border-slate-800/60">
                      <span className="text-slate-400">Effective Range:</span>
                      <strong className="text-sky-300 font-mono text-sm">{previewStats.range}px</strong>
                    </div>
                    <div className="flex justify-between py-1 border-b border-slate-800/60">
                      <span className="text-slate-400">Armor Penetration:</span>
                      <strong className="text-purple-300 font-mono text-sm">{Math.round((previewStats.armorPenetration || 0) * 100)}%</strong>
                    </div>
                    <div className="flex justify-between py-1 border-b border-slate-800/60">
                      <span className="text-slate-400">Critical Strike:</span>
                      <strong className="text-rose-300 font-mono text-sm">
                        {Math.round(previewStats.critChance * 100)}% ({previewStats.critMultiplier}x)
                      </strong>
                    </div>
                    <div className="flex justify-between py-1 border-b border-slate-800/60">
                      <span className="text-slate-400">Efficiency Bonus:</span>
                      <strong className="text-indigo-300 font-mono text-sm">+{Math.round((previewStats.efficiency - 1) * 100)}%</strong>
                    </div>
                  </div>
                </div>

                {/* Recommended Build Presets */}
                <div className="p-4 bg-slate-950/70 border border-slate-800 rounded-xl space-y-2.5">
                  <h4 className="text-xs font-black text-amber-300 uppercase tracking-wider">
                    Recommended Build Presets
                  </h4>
                  <div className="grid grid-cols-3 gap-2">
                    <button
                      onClick={() => handleApplyPreset('destruction')}
                      className="px-2 py-2 bg-rose-950/60 hover:bg-rose-900/60 border border-rose-500/40 rounded-lg text-[10px] font-bold text-rose-200 transition text-center"
                    >
                      💥 Destruction
                    </button>
                    <button
                      onClick={() => handleApplyPreset('precision')}
                      className="px-2 py-2 bg-sky-950/60 hover:bg-sky-900/60 border border-sky-500/40 rounded-lg text-[10px] font-bold text-sky-200 transition text-center"
                    >
                      🎯 Precision
                    </button>
                    <button
                      onClick={() => handleApplyPreset('balanced')}
                      className="px-2 py-2 bg-emerald-950/60 hover:bg-emerald-900/60 border border-emerald-500/40 rounded-lg text-[10px] font-bold text-emerald-200 transition text-center"
                    >
                      ⚖️ Balanced
                    </button>
                  </div>
                </div>
              </div>

            </div>
          )}

          {/* TAB 2: TOWER AWAKENING & EVOLUTION */}
          {activeTab === 'awakening' && (
            <div className="space-y-6">
              <div className="p-5 bg-gradient-to-r from-amber-950/40 via-purple-950/40 to-slate-900 border border-amber-500/30 rounded-2xl flex items-center justify-between">
                <div>
                  <h3 className="text-base font-black text-amber-300">
                    5-Stage Tower Awakening System
                  </h3>
                  <p className="text-xs text-slate-300 mt-1 max-w-xl">
                    Evolution grants new sprite aesthetics, enhanced projectile animations, permanent stat multipliers, and apex ability unlocks.
                  </p>
                </div>
                <button
                  onClick={handleEvolve}
                  disabled={!awakening || (currentRecord.evolutionStage || 1) >= 5}
                  className="px-5 py-2.5 bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 hover:to-amber-500 disabled:opacity-40 rounded-xl text-xs font-black text-slate-950 shadow-lg shadow-amber-500/20 transition"
                >
                  {((currentRecord.evolutionStage || 1) >= 5) ? '✓ Max Evolution' : `Evolve to Stage ${(currentRecord.evolutionStage || 1) + 1}`}
                </button>
              </div>

              {awakening ? (
                <div className="grid grid-cols-1 md:grid-cols-5 gap-3">
                  {awakening.stageNames.map((name, idx) => {
                    const stageNum = idx + 1;
                    const isReached = (currentRecord.evolutionStage || 1) >= stageNum;
                    const req = awakening.evolutionRequirements[idx];

                    return (
                      <div
                        key={stageNum}
                        className={`p-4 rounded-xl border transition flex flex-col justify-between ${
                          isReached
                            ? 'bg-amber-950/30 border-amber-500/60 shadow-lg shadow-amber-500/5'
                            : 'bg-slate-950/40 border-slate-800 opacity-60'
                        }`}
                      >
                        <div>
                          <div className="flex items-center justify-between mb-2">
                            <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-slate-800 text-amber-300 font-bold">
                              Stage {stageNum}
                            </span>
                            {isReached && <span className="text-emerald-400 text-xs">✓ Active</span>}
                          </div>
                          <h4 className="text-xs font-black text-slate-200">{name}</h4>
                          <p className="text-[11px] text-slate-400 mt-1">{awakening.stageDescriptions[idx]}</p>
                        </div>

                        <div className="mt-4 pt-2 border-t border-slate-800 text-[10px] text-slate-400 space-y-0.5">
                          <div>Req Lvl: <strong className="text-slate-200">{req.minTowerLevel}</strong></div>
                          <div>Seals: <strong className="text-amber-300">{req.requiredSeals}</strong></div>
                          <div>Silver: <strong className="text-slate-200">{req.requiredSilver}</strong></div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              ) : (
                <div className="p-8 text-center bg-slate-950/40 rounded-xl border border-slate-800 text-xs text-slate-400">
                  Universal awakening available. Level up tower to 20, 40, 70, and 95 to trigger legendary evolution milestones.
                </div>
              )}
            </div>
          )}

          {/* TAB 3: TOWER EQUIPMENT */}
          {activeTab === 'equipment' && (
            <div className="space-y-4">
              <h3 className="text-sm font-black text-slate-200 uppercase tracking-wider pb-2 border-b border-slate-800">
                10 Compatible Tower Equipment Pieces
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
                {TOWER_EQUIPMENT_CATALOG.map((eq) => {
                  const isEquipped = (currentRecord.equippedTowerEquipment || []).includes(eq.id);

                  return (
                    <div
                      key={eq.id}
                      className="p-4 bg-slate-950/60 border border-slate-800 rounded-xl flex flex-col justify-between"
                    >
                      <div>
                        <div className="flex items-center gap-2 mb-1.5">
                          <span className="text-xl">{eq.icon}</span>
                          <div>
                            <h4 className="text-xs font-black text-amber-200">{eq.name}</h4>
                            <span className="text-[10px] uppercase font-bold text-purple-400">{eq.rarity}</span>
                          </div>
                        </div>
                        <p className="text-xs text-slate-400">{eq.description}</p>
                      </div>

                      <div className="mt-3 pt-2 border-t border-slate-800/80 flex items-center justify-between">
                        <span className="text-[10px] text-slate-400">Max Tier {eq.maxTier}</span>
                        <button
                          onClick={() => {
                            sound.playClick();
                            const currentEq = currentRecord.equippedTowerEquipment || [];
                            const updated = isEquipped
                              ? currentEq.filter(id => id !== eq.id)
                              : [...currentEq, eq.id].slice(0, 3); // Max 3 items

                            const updatedRecord: TowerProgressionRecord = {
                              ...currentRecord,
                              equippedTowerEquipment: updated
                            };
                            updateProfile({
                              towerProgressionRecords: {
                                ...progressionRecords,
                                [selectedTowerId]: updatedRecord
                              }
                            });
                          }}
                          className={`px-3 py-1 rounded-lg text-xs font-bold transition ${
                            isEquipped
                              ? 'bg-rose-900/60 text-rose-200 border border-rose-500/40'
                              : 'bg-indigo-600 hover:bg-indigo-500 text-white'
                          }`}
                        >
                          {isEquipped ? 'Unequip' : 'Equip (3 Max)'}
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {/* TAB 4: BUILDS PRESETS */}
          {activeTab === 'builds' && (
            <div className="space-y-4 max-w-xl">
              <h3 className="text-sm font-black text-slate-200 uppercase tracking-wider pb-2 border-b border-slate-800">
                Save & Export Tower Build
              </h3>
              <div className="flex gap-2">
                <input
                  type="text"
                  placeholder="Enter build name (e.g. Boss Melter)"
                  value={savedBuildName}
                  onChange={(e) => setSavedBuildName(e.target.value)}
                  className="flex-1 px-3 py-2 bg-slate-800 border border-slate-700 rounded-lg text-xs text-white focus:outline-none focus:border-amber-400"
                />
                <button
                  onClick={() => {
                    if (!savedBuildName.trim()) return;
                    sound.playClick();
                    const updatedBuilds = {
                      ...(currentRecord.savedBuilds || {}),
                      [savedBuildName.trim()]: { ...stats }
                    };
                    const updatedRecord: TowerProgressionRecord = {
                      ...currentRecord,
                      savedBuilds: updatedBuilds
                    };
                    updateProfile({
                      towerProgressionRecords: {
                        ...progressionRecords,
                        [selectedTowerId]: updatedRecord
                      }
                    });
                    setFeedbackMsg(`Saved custom build "${savedBuildName.trim()}".`);
                    setSavedBuildName('');
                  }}
                  className="px-4 py-2 bg-amber-500 hover:bg-amber-400 rounded-lg text-xs font-bold text-slate-950 transition"
                >
                  Save Current Build
                </button>
              </div>

              <div className="space-y-2 mt-4">
                <h4 className="text-xs font-bold text-slate-400">Saved Custom Builds for {tower.name}:</h4>
                {Object.keys(currentRecord.savedBuilds || {}).length === 0 ? (
                  <p className="text-xs text-slate-500">No custom builds saved yet.</p>
                ) : (
                  Object.entries(currentRecord.savedBuilds || {}).map(([bName, bAlloc]) => (
                    <div key={bName} className="flex items-center justify-between p-3 bg-slate-950/60 border border-slate-800 rounded-xl">
                      <div>
                        <strong className="text-xs text-amber-200">{bName}</strong>
                        <div className="text-[10px] text-slate-400 mt-0.5">
                          Pow: {bAlloc.power} • Prec: {bAlloc.precision} • Spd: {bAlloc.attackSpeed} • Rng: {bAlloc.range}
                        </div>
                      </div>
                      <button
                        onClick={() => {
                          sound.playClick();
                          const updatedRecord: TowerProgressionRecord = {
                            ...currentRecord,
                            allocatedStats: { ...bAlloc }
                          };
                          updateProfile({
                            towerProgressionRecords: {
                              ...progressionRecords,
                              [selectedTowerId]: updatedRecord
                            }
                          });
                          setFeedbackMsg(`Loaded build "${bName}".`);
                        }}
                        className="px-3 py-1 bg-slate-800 hover:bg-slate-700 text-xs font-bold text-slate-200 rounded-lg"
                      >
                        Load
                      </button>
                    </div>
                  ))
                )}
              </div>
            </div>
          )}

          {/* TAB 5: SPECIALIZATION BRANCHES */}
          {activeTab === 'specialization' && (
            <div className="space-y-6">
              <div>
                <h3 className="text-sm font-black text-amber-400 uppercase tracking-wider">
                  Specialization Branches for {tower.name}
                </h3>
                <p className="text-xs text-slate-400 mt-1">
                  Choose a specialized tactical branch that reconfigures the tower's combat identity and unlocks exclusive tactical perks.
                </p>
              </div>

              <div className="grid grid-cols-3 gap-4">
                {(['destruction', 'precision', 'utility'] as TowerSpecializationBranch[]).map((branchKey) => {
                  const branchDef = TOWER_SPECIALIZATION_BRANCHES[branchKey];
                  const isActive = currentRecord.activeSpecialization === branchKey;

                  return (
                    <div
                      key={branchKey}
                      className={`p-5 rounded-2xl border transition flex flex-col justify-between ${
                        isActive
                          ? 'border-amber-400 bg-amber-500/10 shadow-lg shadow-amber-500/10'
                          : 'border-slate-800 bg-slate-950/60 hover:border-slate-700'
                      }`}
                    >
                      <div>
                        <div className="flex items-center justify-between">
                          <span className="text-3xl">{branchDef.icon}</span>
                          {isActive && (
                            <span className="px-2 py-0.5 rounded text-[10px] font-black uppercase bg-amber-500 text-slate-950">
                              Active Branch
                            </span>
                          )}
                        </div>

                        <h4 className="text-sm font-black text-slate-100 mt-3">{branchDef.name}</h4>
                        <p className="text-xs text-slate-400 mt-1">{branchDef.description}</p>

                        <div className="mt-4 space-y-1.5 pt-3 border-t border-slate-800/80">
                          <div className="text-[10px] font-bold uppercase text-slate-500">Perk Modifications:</div>
                          {branchDef.perks.map((perk, pIdx) => (
                            <div key={pIdx} className="text-xs text-slate-300 flex items-start gap-1.5">
                              <span className="text-amber-400">✦</span>
                              <span>{perk}</span>
                            </div>
                          ))}
                        </div>
                      </div>

                      <div className="mt-6 pt-3 border-t border-slate-800/80 flex items-center justify-between">
                        <button
                          onClick={() => {
                            sound.playUpgrade();
                            const updatedRecord: TowerProgressionRecord = {
                              ...currentRecord,
                              activeSpecialization: branchKey
                            };
                            updateProfile({
                              towerProgressionRecords: {
                                ...progressionRecords,
                                [selectedTowerId]: updatedRecord
                              }
                            });
                            setFeedbackMsg(`Activated ${branchDef.name} for ${tower.name}!`);
                          }}
                          disabled={isActive}
                          className={`w-full py-2.5 rounded-xl text-xs font-black transition ${
                            isActive
                              ? 'bg-amber-500/20 text-amber-300 border border-amber-500/40 cursor-default'
                              : 'bg-amber-500 hover:bg-amber-400 text-slate-950 shadow-md'
                          }`}
                        >
                          {isActive ? 'Currently Active' : `Activate ${branchDef.name}`}
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="px-6 py-3 bg-slate-950/80 border-t border-slate-800 flex items-center justify-between text-xs text-slate-400">
          <div>
            Silver: <strong className="text-slate-200">{(profile.currencies?.silver ?? profile.silver ?? 0).toLocaleString()}</strong> • Mastery Seals: <strong className="text-amber-300">{profile.currencies?.masterySeals ?? profile.masterySeals ?? 0}</strong>
          </div>
          <button
            onClick={onClose}
            className="px-5 py-2 bg-slate-800 hover:bg-slate-700 text-slate-200 font-bold rounded-lg transition"
          >
            Done
          </button>
        </div>

      </div>
    </div>
  );
};
