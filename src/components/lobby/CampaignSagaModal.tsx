import React, { useState } from 'react';
import { CampaignChapter } from '../../types/game';
import { CAMPAIGN_CHAPTERS } from '../../data/campaign';
import { X, Star, Swords, Award, Skull, ChevronRight, Lock, BookOpen } from 'lucide-react';
import { sound } from '../../audio/SoundEngine';

interface CampaignSagaModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSelectChapter: (chapter: CampaignChapter) => void;
  campaignProgress: Record<string, { stars: number; cleared: boolean }>;
}

export const CampaignSagaModal: React.FC<CampaignSagaModalProps> = ({
  isOpen,
  onClose,
  onSelectChapter,
  campaignProgress,
}) => {
  const [selectedAct, setSelectedAct] = useState<string>('Act I: The Gathering Shadows');

  if (!isOpen) return null;

  // Extract unique acts
  const acts = Array.from(new Set(CAMPAIGN_CHAPTERS.map((c) => c.actName)));
  const chaptersInAct = CAMPAIGN_CHAPTERS.filter((c) => c.actName === selectedAct);

  // Count cleared
  const totalCleared = Object.values(campaignProgress).filter((p) => p.cleared).length;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-md p-4 animate-fadeIn">
      <div className="relative w-full max-w-5xl h-[88vh] bg-stone-950 border border-stone-800 rounded-2xl shadow-2xl flex flex-col overflow-hidden">
        {/* Header */}
        <div className="p-5 border-b border-stone-800 flex items-center justify-between bg-stone-900/60">
          <div className="flex items-center gap-3">
            <div className="p-2.5 bg-amber-500/10 border border-amber-500/30 rounded-xl">
              <BookOpen className="w-6 h-6 text-amber-400" />
            </div>
            <div>
              <h2 className="text-xl font-black text-amber-100 tracking-wide flex items-center gap-2">
                <span>The Chronicles of Eternia</span>
                <span className="text-xs px-2.5 py-0.5 rounded-full bg-amber-500/20 text-amber-300 font-bold border border-amber-500/30">
                  {totalCleared} / {CAMPAIGN_CHAPTERS.length} Cleared
                </span>
              </h2>
              <p className="text-xs text-stone-400">
                Experience 40 story chapters across 8 epic Acts, featuring cinematic boss encounters and rich rewards.
              </p>
            </div>
          </div>
          <button
            onClick={() => {
              sound.playCoin();
              onClose();
            }}
            className="p-2 rounded-lg bg-stone-800/80 hover:bg-stone-700 text-stone-300 hover:text-white transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Act Selector Tabs */}
        <div className="flex border-b border-stone-800 bg-stone-900/30 overflow-x-auto scrollbar-none">
          {acts.map((act) => (
            <button
              key={act}
              onClick={() => {
                sound.playCoin();
                setSelectedAct(act);
              }}
              className={`px-5 py-3 text-xs font-bold whitespace-nowrap transition-all border-b-2 cursor-pointer ${
                selectedAct === act
                  ? 'border-amber-400 text-amber-300 bg-amber-500/10'
                  : 'border-transparent text-stone-400 hover:text-stone-200 hover:bg-stone-800/40'
              }`}
            >
              {act}
            </button>
          ))}
        </div>

        {/* Chapters List */}
        <div className="flex-1 overflow-y-auto p-6 space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {chaptersInAct.map((ch, idx) => {
              const progress = campaignProgress[ch.id];
              const isCleared = progress?.cleared;
              const stars = progress?.stars || 0;
              const isBoss = !!ch.bossInfo;

              // Unlock logic: chapter 1 is always unlocked, otherwise unlocked if previous is cleared
              const prevCh = CAMPAIGN_CHAPTERS[ch.chapterNumber - 2];
              const isUnlocked = ch.chapterNumber === 1 || (prevCh && campaignProgress[prevCh.id]?.cleared);

              return (
                <div
                  key={ch.id}
                  className={`relative p-5 rounded-xl border transition-all ${
                    isBoss
                      ? 'bg-gradient-to-br from-red-950/40 via-stone-900/90 to-stone-950 border-red-700/60 shadow-[0_0_20px_rgba(220,38,38,0.2)]'
                      : 'bg-stone-900/70 border-stone-800 hover:border-amber-500/50'
                  } ${!isUnlocked ? 'opacity-55' : ''}`}
                >
                  {/* Boss / Story Tag */}
                  <div className="flex items-center justify-between mb-3">
                    <div className="flex items-center gap-2">
                      <span className="text-xs font-extrabold px-2 py-0.5 rounded bg-stone-800 text-stone-300 border border-stone-700">
                        Ch. {ch.chapterNumber}
                      </span>
                      {isBoss ? (
                        <span className="flex items-center gap-1 text-[11px] font-black px-2 py-0.5 rounded bg-red-900/70 text-red-300 border border-red-600/50">
                          <Skull className="w-3 h-3 text-red-400" />
                          <span>BOSS ENCOUNTER</span>
                        </span>
                      ) : (
                        <span className="text-[11px] font-bold text-stone-400">
                          {ch.totalWaves} Waves
                        </span>
                      )}
                    </div>

                    {/* Stars */}
                    <div className="flex items-center gap-1">
                      {[1, 2, 3].map((s) => (
                        <Star
                          key={s}
                          className={`w-3.5 h-3.5 ${
                            s <= stars ? 'text-amber-400 fill-amber-400' : 'text-stone-700'
                          }`}
                        />
                      ))}
                    </div>
                  </div>

                  {/* Title & Description */}
                  <h3 className="text-lg font-bold text-white mb-1.5 flex items-center gap-2">
                    {ch.title}
                  </h3>
                  <p className="text-xs text-stone-400 mb-4 line-clamp-2">
                    {ch.description}
                  </p>

                  {/* Rewards preview */}
                  <div className="flex items-center justify-between pt-3 border-t border-stone-800/80">
                    <div className="flex items-center gap-3 text-xs">
                      <span className="text-stone-300 flex items-center gap-1">
                        🪙 <strong className="text-white">{ch.reward.silver}</strong>
                      </span>
                      <span className="text-stone-300 flex items-center gap-1">
                        💎 <strong className="text-amber-300">{ch.reward.gems}</strong>
                      </span>
                      {ch.reward.scrolls && (
                        <span className="text-stone-300 flex items-center gap-1">
                          📜 <strong className="text-purple-300">{ch.reward.scrolls}</strong>
                        </span>
                      )}
                    </div>

                    {/* Play button */}
                    {isUnlocked ? (
                      <button
                        onClick={() => {
                          sound.playSword();
                          onSelectChapter(ch);
                          onClose();
                        }}
                        className={`flex items-center gap-1.5 px-4 py-1.5 rounded-lg font-bold text-xs shadow-md transition-all cursor-pointer ${
                          isBoss
                            ? 'bg-gradient-to-r from-red-600 to-amber-600 hover:from-red-500 hover:to-amber-500 text-white'
                            : 'bg-amber-500 hover:bg-amber-400 text-stone-950'
                        }`}
                      >
                        <Swords className="w-3.5 h-3.5" />
                        <span>{isCleared ? 'Replay' : 'Launch'}</span>
                      </button>
                    ) : (
                      <div className="flex items-center gap-1 text-xs text-stone-500 font-semibold">
                        <Lock className="w-3.5 h-3.5" />
                        <span>Locked</span>
                      </div>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
};
