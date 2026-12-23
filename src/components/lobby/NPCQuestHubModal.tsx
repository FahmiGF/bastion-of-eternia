import React, { useState } from 'react';
import { useGame } from '../../context/GameContext';
import { NPCS_DATA } from '../../data/npcs';
import { QUESTS_DATA } from '../../data/quests';
import { NPCDefinition, QuestDefinition } from '../../types/game';
import {
  X,
  MessageSquare,
  Award,
  Coins,
  Gem,
  Scroll,
  CheckCircle,
  Clock,
  Sparkles,
  ChevronRight,
} from 'lucide-react';
import { sound } from '../../audio/SoundEngine';
import confetti from 'canvas-confetti';

interface NPCQuestHubModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const NPCQuestHubModal: React.FC<NPCQuestHubModalProps> = ({ isOpen, onClose }) => {
  const { profile, addSilver, addGems, addScrolls } = useGame();
  const [selectedNpcId, setSelectedNpcId] = useState<string>('eldric_smith');
  const [dialogueIndex, setDialogueIndex] = useState<number>(0);
  const [completedQuestIds, setCompletedQuestIds] = useState<string[]>(profile.completedQuests || []);

  if (!isOpen) return null;

  const npcs = Object.values(NPCS_DATA);
  const activeNpc: NPCDefinition = NPCS_DATA[selectedNpcId] || npcs[0];
  const npcQuests = QUESTS_DATA.filter((q) => q.npcId === activeNpc.id);

  const getQuestProgress = (quest: QuestDefinition): number => {
    switch (quest.progressType) {
      case 'waves_cleared':
        return profile.stats.wavesCleared || 0;
      case 'bosses_slain':
        return Math.floor((profile.stats.enemiesDefeated || 0) / 20);
      case 'consumables_used':
        return profile.stats.abilitiesCast || 0;
      case 'shatters_triggered':
        return profile.stats.shattersTriggered || 0;
      case 'secrets_found':
        return (profile.discoveredSecrets || []).length;
      case 'towers_evolved':
        return Object.keys(profile.inventory || {}).length;
      default:
        return 0;
    }
  };

  const handleClaimReward = (quest: QuestDefinition) => {
    sound.playCoin();
    confetti({ particleCount: 40, spread: 60, origin: { y: 0.6 } });

    if (quest.rewards.silver) addSilver(quest.rewards.silver);
    if (quest.rewards.gems) addGems(quest.rewards.gems);
    if (quest.rewards.scrolls) addScrolls(quest.rewards.scrolls);

    const updated = [...completedQuestIds, quest.id];
    setCompletedQuestIds(updated);
    profile.completedQuests = updated;
  };

  const cycleDialogue = () => {
    sound.playMagic();
    setDialogueIndex((prev) => (prev + 1) % activeNpc.dialogues.length);
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/85 backdrop-blur-md flex items-center justify-center p-4">
      <div className="w-full max-w-5xl bg-slate-900 border-2 border-amber-600/70 rounded-3xl p-6 shadow-2xl flex flex-col gap-4 max-h-[90vh] overflow-hidden text-slate-100 animate-fadeIn">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-slate-800 pb-3">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-2xl bg-amber-950 border border-amber-500 flex items-center justify-center text-2xl shadow-lg">
              🏰
            </div>
            <div>
              <h2 className="text-xl font-black font-fantasy text-amber-400 flex items-center gap-2">
                ROYAL CITADEL NPC & QUEST HUB
              </h2>
              <p className="text-xs text-slate-400">
                Converse with Sovereign citizens, fulfill orders, and claim bounties
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-400 hover:text-white transition cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content Layout */}
        <div className="flex-1 flex flex-col md:flex-row gap-4 overflow-hidden">
          {/* Left Column: NPC Selector */}
          <div className="w-full md:w-64 bg-slate-950/80 border border-slate-800 rounded-2xl p-2.5 flex flex-col gap-1.5 overflow-y-auto">
            <span className="text-[10px] font-black uppercase text-slate-400 px-2 py-1">
              Citizens of Eternia ({npcs.length})
            </span>

            {npcs.map((npc) => {
              const isSelected = npc.id === activeNpc.id;
              const quests = QUESTS_DATA.filter((q) => q.npcId === npc.id);
              const hasClaimable = quests.some(
                (q) => !completedQuestIds.includes(q.id) && getQuestProgress(q) >= q.targetCount
              );

              return (
                <button
                  key={npc.id}
                  onClick={() => {
                    setSelectedNpcId(npc.id);
                    setDialogueIndex(0);
                    sound.playCoin();
                  }}
                  className={`w-full p-2.5 rounded-xl border flex items-center justify-between text-left transition-all cursor-pointer ${
                    isSelected
                      ? 'bg-amber-500/20 border-amber-500/80 text-amber-200 shadow'
                      : 'bg-slate-900/60 border-slate-800/80 text-slate-300 hover:bg-slate-800'
                  }`}
                >
                  <div className="flex items-center gap-2.5 min-w-0">
                    <span className="text-2xl">{npc.avatar}</span>
                    <div className="truncate">
                      <span className="text-xs font-black block truncate">{npc.name}</span>
                      <span className="text-[10px] text-slate-400 uppercase font-bold block truncate">
                        {npc.role}
                      </span>
                    </div>
                  </div>

                  {hasClaimable && (
                    <span className="w-2.5 h-2.5 rounded-full bg-amber-400 animate-pulse flex-shrink-0" />
                  )}
                </button>
              );
            })}
          </div>

          {/* Right Area: NPC Profile & Quests */}
          <div className="flex-1 flex flex-col gap-3 overflow-y-auto pr-1">
            {/* NPC Header & Dialogue Box */}
            <div className="bg-slate-950 border border-slate-800 rounded-2xl p-4 flex flex-col gap-3 shadow-lg">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <span className="text-4xl p-2 bg-slate-900 rounded-2xl border border-slate-800">
                    {activeNpc.avatar}
                  </span>
                  <div>
                    <h3 className="text-base font-black text-amber-300 font-fantasy">{activeNpc.name}</h3>
                    <span className="text-xs text-slate-400 font-bold block">{activeNpc.title}</span>
                  </div>
                </div>

                <span className="px-3 py-1 rounded-full text-xs font-black uppercase tracking-wider bg-amber-950 text-amber-300 border border-amber-800">
                  {activeNpc.role}
                </span>
              </div>

              {/* Greeting */}
              <div className="p-3 rounded-xl bg-slate-900/90 border border-slate-800 text-xs text-slate-300 italic flex items-start gap-2.5">
                <MessageSquare className="w-4 h-4 text-amber-400 flex-shrink-0 mt-0.5" />
                <div className="flex-1">
                  <p className="font-medium text-slate-200">{activeNpc.greeting}</p>
                  <p className="text-amber-400 mt-1.5 font-sans not-italic text-[11px]">
                    "{activeNpc.dialogues[dialogueIndex % activeNpc.dialogues.length]}"
                  </p>
                </div>
                <button
                  onClick={cycleDialogue}
                  className="px-2.5 py-1 bg-slate-800 hover:bg-slate-700 text-slate-300 text-[10px] font-bold rounded-lg border border-slate-700 flex-shrink-0 cursor-pointer"
                >
                  Next Lore
                </button>
              </div>
            </div>

            {/* Quests Offered by this NPC */}
            <div className="flex flex-col gap-2.5">
              <span className="text-xs font-black uppercase text-slate-300 tracking-wider flex items-center gap-1.5 px-1">
                <Award className="w-4 h-4 text-amber-400" /> Quests & Contracts ({npcQuests.length})
              </span>

              {npcQuests.length === 0 ? (
                <div className="p-6 bg-slate-950 rounded-2xl border border-slate-800 text-center text-xs text-slate-500">
                  This citizen currently has no available tasks. Check back after further campaign progress!
                </div>
              ) : (
                npcQuests.map((quest) => {
                  const isCompleted = completedQuestIds.includes(quest.id);
                  const progress = getQuestProgress(quest);
                  const progressRatio = Math.min(1, progress / quest.targetCount);
                  const isReadyToClaim = !isCompleted && progress >= quest.targetCount;

                  return (
                    <div
                      key={quest.id}
                      className={`p-4 rounded-2xl border flex flex-col gap-3 transition-all ${
                        isCompleted
                          ? 'bg-slate-950/40 border-slate-800/60 opacity-60'
                          : isReadyToClaim
                          ? 'bg-amber-950/30 border-amber-500/80 shadow-lg'
                          : 'bg-slate-950/80 border-slate-800'
                      }`}
                    >
                      <div className="flex items-start justify-between gap-3">
                        <div className="flex flex-col gap-0.5">
                          <div className="flex items-center gap-2">
                            <span className="text-xs font-black text-amber-300">{quest.title}</span>
                            <span className="text-[10px] uppercase font-bold px-2 py-0.5 rounded bg-slate-900 border border-slate-800 text-slate-400">
                              {quest.type}
                            </span>
                          </div>
                          <p className="text-xs text-slate-400 mt-0.5">{quest.description}</p>
                        </div>

                        {/* Status / Claim Button */}
                        {isCompleted ? (
                          <span className="px-3 py-1.5 rounded-xl bg-slate-900 text-emerald-400 text-xs font-black flex items-center gap-1.5 border border-slate-800 flex-shrink-0">
                            <CheckCircle className="w-3.5 h-3.5" /> Claimed
                          </span>
                        ) : isReadyToClaim ? (
                          <button
                            onClick={() => handleClaimReward(quest)}
                            className="px-4 py-2 rounded-xl bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 hover:to-amber-500 text-slate-950 text-xs font-black shadow-lg animate-bounce flex items-center gap-1.5 flex-shrink-0 cursor-pointer"
                          >
                            <Sparkles className="w-3.5 h-3.5" /> Claim Reward
                          </button>
                        ) : (
                          <span className="text-xs font-mono text-slate-400 bg-slate-900 px-3 py-1.5 rounded-xl border border-slate-800 flex-shrink-0">
                            {progress} / {quest.targetCount}
                          </span>
                        )}
                      </div>

                      {/* Progress Bar */}
                      {!isCompleted && (
                        <div className="w-full bg-slate-900 h-2 rounded-full overflow-hidden border border-slate-800">
                          <div
                            className="bg-gradient-to-r from-amber-500 to-emerald-400 h-full rounded-full transition-all"
                            style={{ width: `${progressRatio * 100}%` }}
                          />
                        </div>
                      )}

                      {/* Rewards Pill Row */}
                      <div className="flex items-center gap-2 pt-1 border-t border-slate-900">
                        <span className="text-[10px] text-slate-500 font-bold uppercase">Bounty:</span>
                        {quest.rewards.silver && (
                          <span className="text-[11px] font-bold text-slate-300 flex items-center gap-1 bg-slate-900 px-2 py-0.5 rounded border border-slate-800">
                            <Coins className="w-3 h-3 text-slate-400" /> {quest.rewards.silver} Silver
                          </span>
                        )}
                        {quest.rewards.gems && (
                          <span className="text-[11px] font-bold text-cyan-300 flex items-center gap-1 bg-cyan-950/50 px-2 py-0.5 rounded border border-cyan-800">
                            <Gem className="w-3 h-3 text-cyan-400" /> {quest.rewards.gems} Gems
                          </span>
                        )}
                        {quest.rewards.scrolls && (
                          <span className="text-[11px] font-bold text-amber-300 flex items-center gap-1 bg-amber-950/50 px-2 py-0.5 rounded border border-amber-800">
                            <Scroll className="w-3 h-3 text-amber-400" /> {quest.rewards.scrolls} Scrolls
                          </span>
                        )}
                      </div>
                    </div>
                  );
                })
              )}
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="flex items-center justify-between border-t border-slate-800 pt-3">
          <span className="text-xs text-slate-500">
            Total Quests Completed: {completedQuestIds.length} / {QUESTS_DATA.length}
          </span>
          <button
            onClick={onClose}
            className="px-5 py-2 bg-slate-800 hover:bg-slate-700 text-slate-200 rounded-xl text-xs font-bold transition cursor-pointer"
          >
            Leave Citadel
          </button>
        </div>
      </div>
    </div>
  );
};
