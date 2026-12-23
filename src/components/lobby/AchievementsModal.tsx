import React, { useState } from 'react';
import { useGame } from '../../context/GameContext';
import { ACHIEVEMENTS_DATA } from '../../data/achievements';
import { Trophy, Check, Sparkles, Award } from 'lucide-react';

interface AchievementsModalProps {
  onClose: () => void;
}

export const AchievementsModal: React.FC<AchievementsModalProps> = ({ onClose }) => {
  const { profile, claimAchievement } = useGame();
  const [activeCategory, setActiveCategory] = useState<string>('all');

  const getProgress = (achId: string): number => {
    if (achId === 'ach_first_blood' || achId === 'ach_victor_10') return profile.stats.victories;
    if (achId === 'ach_monster_100' || achId === 'ach_monster_1000') return profile.stats.enemiesDefeated;
    if (achId === 'ach_shatter_25') return profile.stats.shattersTriggered;
    if (achId === 'ach_ability_50') return profile.stats.abilitiesCast;
    if (achId === 'ach_gold_10k' || achId === 'ach_gold_50k') return profile.stats.totalGoldEarned;
    if (achId === 'ach_summon_10' || achId === 'ach_summon_50') return profile.stats.totalSummonsDone;
    if (achId === 'ach_pvp_1' || achId === 'ach_pvp_10') return profile.stats.pvpVictories;
    if (achId === 'ach_level_10') return profile.level;
    return 0;
  };

  const filtered = ACHIEVEMENTS_DATA.filter((a) => {
    if (activeCategory === 'all') return true;
    return a.category === activeCategory;
  });

  return (
    <div className="fixed inset-0 z-50 bg-black/85 backdrop-blur-md flex items-center justify-center p-3 md:p-6 select-none">
      <div className="w-full max-w-4xl h-[85vh] bg-slate-900 border-2 border-amber-600/60 rounded-2xl shadow-2xl flex flex-col overflow-hidden">
        {/* Header */}
        <div className="bg-slate-950 px-6 py-4 border-b border-slate-800 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Trophy className="w-6 h-6 text-amber-400" />
            <div>
              <h2 className="text-xl font-black text-amber-300 font-fantasy tracking-wider">
                HALL OF DEEDS & ACHIEVEMENTS
              </h2>
              <span className="text-xs text-slate-400">Complete legendary milestones to earn Royal Rewards & Titles</span>
            </div>
          </div>
          <button onClick={onClose} className="text-slate-400 hover:text-white text-2xl font-bold">
            ✕
          </button>
        </div>

        {/* Category Filters */}
        <div className="flex gap-2 p-3 bg-slate-950/80 border-b border-slate-800">
          {['all', 'battle', 'tactics', 'economy', 'collection'].map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-4 py-1.5 rounded-xl text-xs font-bold uppercase transition-all ${
                activeCategory === cat
                  ? 'bg-amber-600 text-slate-950 shadow font-black'
                  : 'bg-slate-800 text-slate-400 hover:text-slate-200'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Achievement List */}
        <div className="flex-1 p-6 overflow-y-auto grid grid-cols-1 md:grid-cols-2 gap-3">
          {filtered.map((ach) => {
            const current = getProgress(ach.id);
            const isCompleted = current >= ach.targetCount;
            const isClaimed = profile.claimedAchievements.includes(ach.id);
            const progressRatio = Math.min(1, current / ach.targetCount);

            return (
              <div
                key={ach.id}
                className="bg-slate-950/80 p-4 rounded-xl border border-slate-800 flex flex-col justify-between gap-3 shadow"
              >
                <div className="flex items-start gap-3">
                  <div className="w-12 h-12 rounded-xl bg-slate-900 border border-slate-700 flex items-center justify-center text-2xl flex-shrink-0">
                    {ach.icon}
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center justify-between">
                      <h4 className="font-extrabold text-sm text-slate-100">{ach.title}</h4>
                      <span className="text-[10px] font-bold text-slate-400">
                        {current.toLocaleString()} / {ach.targetCount.toLocaleString()}
                      </span>
                    </div>
                    <p className="text-xs text-slate-400 mt-0.5 leading-snug">{ach.description}</p>

                    {/* Progress Bar */}
                    <div className="w-full bg-slate-800 h-1.5 rounded-full overflow-hidden mt-2 border border-slate-700">
                      <div
                        className="bg-amber-400 h-full rounded-full transition-all duration-300"
                        style={{ width: `${progressRatio * 100}%` }}
                      />
                    </div>
                  </div>
                </div>

                {/* Footer Rewards & Claim Button */}
                <div className="flex items-center justify-between pt-2 border-t border-slate-900 text-xs">
                  <div className="flex items-center gap-2">
                    {ach.reward.silver && <span className="text-amber-300 font-bold">🪙 +{ach.reward.silver}</span>}
                    {ach.reward.gems && <span className="text-purple-300 font-bold">💎 +{ach.reward.gems}</span>}
                    {ach.reward.scrolls && <span className="text-amber-400 font-bold">📜 +{ach.reward.scrolls}</span>}
                    {ach.reward.title && (
                      <span className="text-[10px] bg-amber-950 text-amber-300 px-2 py-0.5 rounded border border-amber-700/60 font-extrabold">
                        Title: {ach.reward.title}
                      </span>
                    )}
                  </div>

                  <div>
                    {isClaimed ? (
                      <span className="text-xs font-bold text-slate-500 flex items-center gap-1">
                        <Check className="w-3.5 h-3.5" /> CLAIMED
                      </span>
                    ) : isCompleted ? (
                      <button
                        onClick={() => claimAchievement(ach.id)}
                        className="px-4 py-1.5 rounded-xl bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 hover:to-amber-500 text-slate-950 font-black text-xs shadow animate-pulse"
                      >
                        CLAIM REWARD
                      </button>
                    ) : (
                      <span className="text-xs font-bold text-slate-600">IN PROGRESS</span>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
