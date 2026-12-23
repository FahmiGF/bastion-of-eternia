import React, { useState } from 'react';
import { useGame } from '../../context/GameContext';
import { SECRET_RELICS_DATA, SECRET_BOSSES_DATA } from '../../data/secrets';
import { SecretRelic, SecretBossDefinition } from '../../types/game';
import {
  X,
  BookOpen,
  Sparkles,
  Skull,
  Eye,
  Key,
  Flame,
  Clock,
  Compass,
  CheckCircle,
} from 'lucide-react';
import { sound } from '../../audio/SoundEngine';
import confetti from 'canvas-confetti';

interface ForgottenArchivesModalProps {
  isOpen: boolean;
  onClose: () => void;
  onLaunchSecretBoss?: (bossId: string) => void;
}

export const ForgottenArchivesModal: React.FC<ForgottenArchivesModalProps> = ({
  isOpen,
  onClose,
  onLaunchSecretBoss,
}) => {
  const { profile } = useGame();
  const [activeTab, setActiveTab] = useState<'relics' | 'bosses'>('relics');
  const [discoveredRelics, setDiscoveredRelics] = useState<string[]>(
    profile.discoveredSecrets || ['eye_of_eternia', 'aegis_of_the_dawn']
  );
  const [selectedRelic, setSelectedRelic] = useState<SecretRelic>(
    SECRET_RELICS_DATA['eye_of_eternia'] || Object.values(SECRET_RELICS_DATA)[0]
  );
  const [selectedBoss, setSelectedBoss] = useState<SecretBossDefinition>(
    SECRET_BOSSES_DATA['the_nameless_king'] || Object.values(SECRET_BOSSES_DATA)[0]
  );

  if (!isOpen) return null;

  const relicsList = Object.values(SECRET_RELICS_DATA);
  const bossesList = Object.values(SECRET_BOSSES_DATA);

  const handleDiscoverRelic = (relicId: string) => {
    if (!discoveredRelics.includes(relicId)) {
      sound.playMagic();
      confetti({ particleCount: 45, spread: 60, origin: { y: 0.6 } });
      const updated = [...discoveredRelics, relicId];
      setDiscoveredRelics(updated);
      profile.discoveredSecrets = updated;
    }
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/85 backdrop-blur-md flex items-center justify-center p-4">
      <div className="w-full max-w-5xl bg-slate-900 border-2 border-purple-600/70 rounded-3xl p-6 shadow-2xl flex flex-col gap-4 max-h-[90vh] overflow-hidden text-slate-100 animate-fadeIn">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-slate-800 pb-3">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-2xl bg-purple-950 border border-purple-500 flex items-center justify-center text-2xl shadow-lg">
              📜
            </div>
            <div>
              <h2 className="text-xl font-black font-fantasy text-purple-400 flex items-center gap-2">
                FORGOTTEN ARCHIVES OF ETERNIA
              </h2>
              <p className="text-xs text-slate-400">
                Ancient Relics of the First Epoch & Secret Leviathan Encounters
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

        {/* Navigation Tabs */}
        <div className="flex items-center gap-3 border-b border-slate-800 pb-2">
          <button
            onClick={() => {
              setActiveTab('relics');
              sound.playCoin();
            }}
            className={`px-4 py-2 rounded-xl text-xs font-black flex items-center gap-2 transition-all cursor-pointer ${
              activeTab === 'relics'
                ? 'bg-purple-600 text-white shadow-lg scale-105'
                : 'bg-slate-800/80 hover:bg-slate-700 text-slate-300'
            }`}
          >
            <Sparkles className="w-3.5 h-3.5" />
            <span>Secret Relics ({discoveredRelics.length}/{relicsList.length})</span>
          </button>

          <button
            onClick={() => {
              setActiveTab('bosses');
              sound.playWaveHorn();
            }}
            className={`px-4 py-2 rounded-xl text-xs font-black flex items-center gap-2 transition-all cursor-pointer ${
              activeTab === 'bosses'
                ? 'bg-red-600 text-white shadow-lg scale-105'
                : 'bg-slate-800/80 hover:bg-slate-700 text-slate-300'
            }`}
          >
            <Skull className="w-3.5 h-3.5" />
            <span>Secret Boss Arena ({bossesList.length})</span>
          </button>
        </div>

        {/* Tab 1: Secret Relics */}
        {activeTab === 'relics' && (
          <div className="flex-1 flex flex-col md:flex-row gap-4 overflow-hidden">
            {/* Relics List */}
            <div className="w-full md:w-80 bg-slate-950/80 border border-slate-800 rounded-2xl p-2.5 flex flex-col gap-1.5 overflow-y-auto">
              <span className="text-[10px] font-black uppercase text-slate-400 px-2 py-1">
                Relics of Sovereign Power
              </span>

              {relicsList.map((relic) => {
                const isDiscovered = discoveredRelics.includes(relic.id);
                const isSelected = selectedRelic.id === relic.id;

                return (
                  <button
                    key={relic.id}
                    onClick={() => {
                      setSelectedRelic(relic);
                      sound.playCoin();
                    }}
                    className={`w-full p-2.5 rounded-xl border flex items-center justify-between text-left transition-all cursor-pointer ${
                      isSelected
                        ? 'bg-purple-500/20 border-purple-500/80 text-purple-200 shadow'
                        : 'bg-slate-900/60 border-slate-800/80 text-slate-300 hover:bg-slate-800'
                    }`}
                  >
                    <div className="flex items-center gap-2.5 min-w-0">
                      <span className="text-2xl">{relic.icon}</span>
                      <div className="truncate">
                        <span className="text-xs font-black block truncate">{relic.name}</span>
                        <span className="text-[10px] text-slate-400 font-bold block truncate">
                          {isDiscovered ? 'Discovered' : 'Hidden Lore'}
                        </span>
                      </div>
                    </div>

                    {isDiscovered ? (
                      <CheckCircle className="w-4 h-4 text-emerald-400 flex-shrink-0" />
                    ) : (
                      <span className="text-[10px] uppercase font-bold text-slate-500 bg-slate-900 px-2 py-0.5 rounded border border-slate-800">
                        Undiscovered
                      </span>
                    )}
                  </button>
                );
              })}
            </div>

            {/* Selected Relic Details */}
            <div className="flex-1 bg-slate-950 border border-slate-800 rounded-2xl p-5 flex flex-col gap-4 overflow-y-auto">
              <div className="flex items-center justify-between border-b border-slate-800 pb-3">
                <div className="flex items-center gap-3">
                  <span className="text-4xl p-2.5 bg-slate-900 rounded-2xl border border-slate-800">
                    {selectedRelic.icon}
                  </span>
                  <div>
                    <h3 className="text-lg font-black text-purple-300 font-fantasy">{selectedRelic.name}</h3>
                    <span className="text-xs text-slate-400 font-bold block">
                      Status: {discoveredRelics.includes(selectedRelic.id) ? 'Active Blessing' : 'Locked in Ancient Stone'}
                    </span>
                  </div>
                </div>

                {!discoveredRelics.includes(selectedRelic.id) && (
                  <button
                    onClick={() => handleDiscoverRelic(selectedRelic.id)}
                    className="px-4 py-2 bg-gradient-to-r from-purple-500 to-indigo-600 hover:from-purple-400 hover:to-indigo-500 text-white font-black text-xs rounded-xl shadow cursor-pointer transition active:scale-95"
                  >
                    Unlock Secret
                  </button>
                )}
              </div>

              {/* Discovery Clue */}
              <div className="bg-slate-900/90 border border-slate-800 p-3.5 rounded-xl flex flex-col gap-1">
                <span className="text-[10px] font-black uppercase text-amber-400">Discovery Location:</span>
                <p className="text-xs text-slate-200">{selectedRelic.discoveryMethod}</p>
              </div>

              {/* Lore text */}
              <div className="bg-slate-900/60 border border-slate-800 p-3.5 rounded-xl flex flex-col gap-1">
                <span className="text-[10px] font-black uppercase text-purple-400">Ancient Lore:</span>
                <p className="text-xs text-slate-300 italic">"{selectedRelic.lore}"</p>
              </div>

              {/* Passive Gameplay Effect */}
              <div className="bg-gradient-to-r from-emerald-950/40 to-teal-950/40 border border-emerald-500/50 p-4 rounded-xl flex flex-col gap-1 shadow-inner">
                <span className="text-[10px] font-black uppercase text-emerald-300 flex items-center gap-1.5">
                  <Sparkles className="w-3.5 h-3.5 text-emerald-400" /> Passive Battlefield Blessing
                </span>
                <p className="text-xs font-bold text-emerald-200 mt-0.5">{selectedRelic.effectDescription}</p>
              </div>
            </div>
          </div>
        )}

        {/* Tab 2: Secret Boss Arena */}
        {activeTab === 'bosses' && (
          <div className="flex-1 flex flex-col md:flex-row gap-4 overflow-hidden">
            {/* Bosses List */}
            <div className="w-full md:w-80 bg-slate-950/80 border border-slate-800 rounded-2xl p-2.5 flex flex-col gap-1.5 overflow-y-auto">
              <span className="text-[10px] font-black uppercase text-slate-400 px-2 py-1">
                Primordial Calamities
              </span>

              {bossesList.map((boss) => {
                const isSelected = selectedBoss.id === boss.id;

                return (
                  <button
                    key={boss.id}
                    onClick={() => {
                      setSelectedBoss(boss);
                      sound.playWaveHorn();
                    }}
                    className={`w-full p-2.5 rounded-xl border flex items-center justify-between text-left transition-all cursor-pointer ${
                      isSelected
                        ? 'bg-red-500/20 border-red-500/80 text-red-200 shadow'
                        : 'bg-slate-900/60 border-slate-800/80 text-slate-300 hover:bg-slate-800'
                    }`}
                  >
                    <div className="flex items-center gap-2.5 min-w-0">
                      <span className="text-2xl">{boss.icon}</span>
                      <div className="truncate">
                        <span className="text-xs font-black block truncate">{boss.name}</span>
                        <span className="text-[10px] text-slate-400 font-bold block truncate">{boss.title}</span>
                      </div>
                    </div>

                    <Skull className="w-4 h-4 text-red-500 flex-shrink-0" />
                  </button>
                );
              })}
            </div>

            {/* Selected Boss Encounter Details */}
            <div className="flex-1 bg-slate-950 border border-slate-800 rounded-2xl p-5 flex flex-col gap-4 overflow-y-auto">
              <div className="flex items-center justify-between border-b border-slate-800 pb-3">
                <div className="flex items-center gap-3">
                  <span className="text-4xl p-2.5 bg-red-950 rounded-2xl border border-red-800 text-red-500">
                    {selectedBoss.icon}
                  </span>
                  <div>
                    <h3 className="text-lg font-black text-red-400 font-fantasy">{selectedBoss.name}</h3>
                    <span className="text-xs text-slate-400 font-bold block">{selectedBoss.title}</span>
                  </div>
                </div>

                <button
                  onClick={() => {
                    sound.playWaveHorn();
                    if (onLaunchSecretBoss) {
                      onLaunchSecretBoss(selectedBoss.id);
                    }
                  }}
                  className="px-5 py-2.5 bg-gradient-to-r from-red-600 via-rose-600 to-red-600 hover:from-red-500 hover:to-rose-500 text-white font-black text-xs rounded-xl shadow-lg flex items-center gap-2 transition-transform active:scale-95 cursor-pointer"
                >
                  <Skull className="w-4 h-4" />
                  <span>Challenge Boss</span>
                </button>
              </div>

              <div className="bg-slate-900/90 border border-slate-800 p-3.5 rounded-xl flex flex-col gap-1">
                <span className="text-[10px] font-black uppercase text-amber-400">Summoning Requirement:</span>
                <p className="text-xs text-slate-200">{selectedBoss.unlockRequirement}</p>
              </div>

              <div className="bg-slate-900/60 border border-slate-800 p-3.5 rounded-xl flex flex-col gap-1">
                <span className="text-[10px] font-black uppercase text-red-400">Ancient Chronicle:</span>
                <p className="text-xs text-slate-300 italic leading-relaxed">"{selectedBoss.lore}"</p>
              </div>

              <div className="bg-slate-900/80 border border-slate-800 p-3.5 rounded-xl flex items-center justify-between">
                <div>
                  <span className="text-[10px] font-black uppercase text-amber-400 block">Victory Relic Bounty:</span>
                  <span className="text-xs font-black text-slate-100">
                    {SECRET_RELICS_DATA[selectedBoss.rewardRelicId]?.name || selectedBoss.rewardRelicId}
                  </span>
                </div>
                <span className="text-2xl">
                  {SECRET_RELICS_DATA[selectedBoss.rewardRelicId]?.icon || '👑'}
                </span>
              </div>
            </div>
          </div>
        )}

        {/* Footer */}
        <div className="flex items-center justify-between border-t border-slate-800 pt-3">
          <span className="text-xs text-slate-500">
            Discovered Secrets: {discoveredRelics.length} / {relicsList.length}
          </span>
          <button
            onClick={onClose}
            className="px-5 py-2 bg-slate-800 hover:bg-slate-700 text-slate-200 rounded-xl text-xs font-bold transition cursor-pointer"
          >
            Leave Archives
          </button>
        </div>
      </div>
    </div>
  );
};
