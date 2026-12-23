import React, { useState } from 'react';
import { UserProfile } from '../../types/game';
import {
  ACCOUNT_LEVEL_MILESTONES,
  calculateAccountLevelFromExp,
  getExpForLevel,
  getUnlockedHeroSlotsForLevel,
  getUnlockedFormationSlotsForLevel,
} from '../../data/accountProgression';
import { sound } from '../../audio/SoundEngine';

interface AccountProgressionModalProps {
  isOpen: boolean;
  onClose: () => void;
  userProfile: UserProfile;
}

export const AccountProgressionModal: React.FC<AccountProgressionModalProps> = ({
  isOpen,
  onClose,
  userProfile,
}) => {
  const [filterMilestones, setFilterMilestones] = useState<'all' | 'major'>('major');

  if (!isOpen) return null;

  const totalExp = userProfile.accountExp || 0;
  const progress = calculateAccountLevelFromExp(totalExp);
  const heroSlots = getUnlockedHeroSlotsForLevel(progress.level);
  const formationSlots = getUnlockedFormationSlotsForLevel(progress.level);

  const displayedMilestones = ACCOUNT_LEVEL_MILESTONES.filter((m) => {
    if (filterMilestones === 'major') {
      return (
        m.level === 1 ||
        m.level % 5 === 0 ||
        m.level === 10 ||
        m.level === 20 ||
        m.level === 35 ||
        m.level === 50 ||
        m.level === 75 ||
        m.level === 100
      );
    }
    return true;
  });

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 backdrop-blur-md p-4 overflow-y-auto">
      <div className="relative w-full max-w-4xl rounded-2xl border border-amber-500/50 bg-gradient-to-b from-stone-900 via-neutral-900 to-black p-6 shadow-2xl text-stone-100 flex flex-col max-h-[90vh] space-y-4">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-amber-500/30 pb-3">
          <div className="flex items-center gap-3">
            <span className="text-3xl">👑</span>
            <div>
              <h2 className="text-xl font-bold tracking-wide text-amber-400 font-serif">
                COMMANDER ACCOUNT PROGRESSION (LEVELS 1-100)
              </h2>
              <p className="text-xs text-stone-400">
                Formula: EXP = 100 + 50L + 5L² • Unlock Hero Slots, Formations & Tower Spells
              </p>
            </div>
          </div>
          <button
            onClick={() => {
              sound.playClick();
              onClose();
            }}
            className="rounded-lg bg-stone-800 px-3 py-1.5 text-sm text-stone-400 hover:text-white"
          >
            ✕ Close
          </button>
        </div>

        {/* Current Account Level Hero Card */}
        <div className="rounded-xl border border-amber-500/40 bg-gradient-to-r from-amber-950/40 via-stone-900 to-amber-950/20 p-4 space-y-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-14 h-14 rounded-xl bg-amber-500/20 border-2 border-amber-500 flex items-center justify-center text-2xl font-black text-amber-300 font-serif">
                {progress.level}
              </div>
              <div>
                <h3 className="text-base font-bold text-amber-300 font-serif">
                  Level {progress.level} Commander
                </h3>
                <p className="text-xs text-stone-400">
                  Total EXP Earned: <strong className="text-amber-400">{totalExp.toLocaleString()}</strong>
                </p>
              </div>
            </div>

            <div className="text-right text-xs">
              <div className="text-stone-400">Hero Slots: <strong className="text-sky-300">{heroSlots} / 10</strong></div>
              <div className="text-stone-400">Formation Presets: <strong className="text-purple-300">{formationSlots} / 10</strong></div>
            </div>
          </div>

          {/* Progress Bar to Next Level */}
          <div className="space-y-1">
            <div className="flex justify-between text-[11px] text-stone-400 font-mono">
              <span>Next Level Progress</span>
              <span>
                {progress.currentExp.toLocaleString()} / {progress.expToNext.toLocaleString()} EXP (
                {progress.progressPercent}%)
              </span>
            </div>
            <div className="h-3 w-full rounded-full bg-stone-800 overflow-hidden border border-stone-700">
              <div
                className="h-full bg-gradient-to-r from-amber-500 to-yellow-400 transition-all duration-300"
                style={{ width: `${progress.progressPercent}%` }}
              />
            </div>
          </div>
        </div>

        {/* Milestone List Controls */}
        <div className="flex items-center justify-between pt-1">
          <h4 className="text-xs font-bold text-amber-300 uppercase tracking-wider">
            Level Roadmap & Milestone Unlocks
          </h4>
          <div className="flex gap-1.5 text-xs">
            <button
              onClick={() => {
                sound.playClick();
                setFilterMilestones('major');
              }}
              className={`px-3 py-1 rounded-md font-medium transition border ${
                filterMilestones === 'major'
                  ? 'bg-amber-500/20 border-amber-500 text-amber-300 font-bold'
                  : 'bg-stone-900 border-stone-800 text-stone-400'
              }`}
            >
              Major Milestones (5, 10, 20...)
            </button>
            <button
              onClick={() => {
                sound.playClick();
                setFilterMilestones('all');
              }}
              className={`px-3 py-1 rounded-md font-medium transition border ${
                filterMilestones === 'all'
                  ? 'bg-amber-500/20 border-amber-500 text-amber-300 font-bold'
                  : 'bg-stone-900 border-stone-800 text-stone-400'
              }`}
            >
              All 100 Levels
            </button>
          </div>
        </div>

        {/* Milestones Scroll View */}
        <div className="flex-1 overflow-y-auto space-y-2 pr-1">
          {displayedMilestones.map((m) => {
            const isCompleted = progress.level >= m.level;
            const isCurrent = progress.level === m.level;
            return (
              <div
                key={m.level}
                className={`rounded-xl border p-3 flex items-center justify-between transition ${
                  isCurrent
                    ? 'border-amber-400 bg-amber-950/30'
                    : isCompleted
                    ? 'border-emerald-500/40 bg-emerald-950/10 opacity-80'
                    : 'border-stone-800 bg-stone-900/60'
                }`}
              >
                <div className="flex items-center gap-3">
                  <div
                    className={`w-10 h-10 rounded-lg flex items-center justify-center font-bold text-sm font-serif border ${
                      isCurrent
                        ? 'border-amber-400 bg-amber-500 text-stone-950 font-black'
                        : isCompleted
                        ? 'border-emerald-500 text-emerald-400 bg-emerald-950/40'
                        : 'border-stone-700 text-stone-500 bg-stone-950'
                    }`}
                  >
                    {m.level}
                  </div>

                  <div>
                    <div className="text-xs font-bold text-stone-200 flex items-center gap-2">
                      <span>{m.title}</span>
                      {isCurrent && (
                        <span className="text-[10px] bg-amber-500 text-stone-950 px-1.5 py-0.2 rounded font-black">
                          CURRENT
                        </span>
                      )}
                      {isCompleted && !isCurrent && (
                        <span className="text-[10px] text-emerald-400 font-bold">✓ UNLOCKED</span>
                      )}
                    </div>
                    <p className="text-[11px] text-stone-400">{m.description}</p>
                  </div>
                </div>

                <div className="flex items-center gap-3 text-xs text-right">
                  {m.reward.gold && (
                    <span className="text-amber-300 font-mono">+{m.reward.gold} Gold</span>
                  )}
                  {m.reward.arcaneDust && (
                    <span className="text-indigo-300 font-mono">+{m.reward.arcaneDust} Dust</span>
                  )}
                  {m.reward.gems && (
                    <span className="text-emerald-300 font-mono">+{m.reward.gems} Gems</span>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
