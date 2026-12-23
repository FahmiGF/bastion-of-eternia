import React from 'react';
import { useGame } from '../../context/GameContext';
import { TECH_TREE_NODES } from '../../data/techTree';
import { BookOpen, Sparkles, Check } from 'lucide-react';
import { sound } from '../../audio/SoundEngine';

interface KingdomTechTreeModalProps {
  onClose: () => void;
}

export const KingdomTechTreeModal: React.FC<KingdomTechTreeModalProps> = ({ onClose }) => {
  const { profile, upgradeTechNode } = useGame();

  const handleUpgrade = (nodeId: string) => {
    if (upgradeTechNode(nodeId)) {
      sound.playUpgrade();
    }
  };

  const branches = [
    { id: 'defense', label: 'Citadel Defense', color: 'text-blue-400 border-blue-500/40' },
    { id: 'offense', label: 'Archery & Siege', color: 'text-green-400 border-green-500/40' },
    { id: 'magic', label: 'Arcane Leylines', color: 'text-purple-400 border-purple-500/40' },
    { id: 'economy', label: 'Royal Treasury', color: 'text-amber-400 border-amber-500/40' },
  ];

  return (
    <div className="fixed inset-0 z-50 bg-black/85 backdrop-blur-md flex items-center justify-center p-3 md:p-6 select-none">
      <div className="w-full max-w-4xl h-[85vh] bg-slate-900 border-2 border-amber-700/60 rounded-2xl shadow-2xl flex flex-col overflow-hidden">
        {/* Header */}
        <div className="bg-slate-950 px-6 py-4 border-b border-slate-800 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <BookOpen className="w-6 h-6 text-amber-400" />
            <div>
              <h2 className="text-xl font-black text-amber-300 font-fantasy tracking-wider">
                KINGDOM KNOWLEDGE TECH TREE
              </h2>
              <span className="text-xs text-slate-400">Permanent passive kingdom perks for your defensive forces</span>
            </div>
          </div>

          <div className="flex items-center gap-4">
            <div className="bg-slate-800 px-3 py-1.5 rounded-xl border border-slate-700 text-xs flex items-center gap-1.5 font-bold text-amber-200">
              <span>🪙</span>
              <span>{profile.currencies.silver.toLocaleString()} Silver</span>
            </div>
            <button onClick={onClose} className="text-slate-400 hover:text-white text-2xl font-bold">
              ✕
            </button>
          </div>
        </div>

        {/* Tree Content */}
        <div className="flex-1 p-6 overflow-y-auto flex flex-col gap-6">
          {branches.map((b) => {
            const nodes = TECH_TREE_NODES.filter((n) => n.branch === b.id);
            return (
              <div key={b.id} className="bg-slate-950/60 p-4 rounded-xl border border-slate-800 flex flex-col gap-3">
                <div className="flex items-center gap-2 border-b border-slate-800 pb-2">
                  <span className={`text-xs font-black uppercase tracking-wider ${b.color}`}>{b.label}</span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {nodes.map((node) => {
                    const currentRank = profile.techTree[node.id] || 0;
                    const isMax = currentRank >= node.maxRank;
                    const cost = !isMax ? node.costSilver[currentRank] : 0;
                    const canAfford = !isMax && profile.currencies.silver >= cost;

                    return (
                      <div
                        key={node.id}
                        className="bg-slate-900 p-3.5 rounded-xl border border-slate-800 flex items-center justify-between gap-3 shadow"
                      >
                        <div className="flex items-center gap-3">
                          <div className="w-12 h-12 rounded-xl bg-slate-800 border border-slate-700 flex items-center justify-center text-2xl">
                            {node.icon}
                          </div>
                          <div>
                            <div className="flex items-center gap-2">
                              <span className="font-extrabold text-xs text-slate-100">{node.name}</span>
                              <span className="text-[10px] font-bold text-amber-400 bg-amber-950/80 px-2 py-0.5 rounded border border-amber-600/40">
                                Rank {currentRank}/{node.maxRank}
                              </span>
                            </div>
                            <p className="text-[11px] text-slate-400 mt-0.5 leading-snug">{node.description}</p>
                          </div>
                        </div>

                        <div>
                          {isMax ? (
                            <span className="text-xs font-bold text-emerald-400 flex items-center gap-1 bg-emerald-950/60 px-3 py-1.5 rounded-lg border border-emerald-500/40">
                              <Check className="w-3.5 h-3.5" /> MASTERED
                            </span>
                          ) : (
                            <button
                              onClick={() => handleUpgrade(node.id)}
                              disabled={!canAfford}
                              className="px-3.5 py-1.5 rounded-xl bg-amber-500 hover:bg-amber-400 disabled:opacity-40 disabled:pointer-events-none text-slate-950 text-xs font-black shadow flex flex-col items-center"
                            >
                              <span>RESEARCH</span>
                              <span className="text-[10px] font-bold text-slate-900">🪙 {cost}</span>
                            </button>
                          )}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
