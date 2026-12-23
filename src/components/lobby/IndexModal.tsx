import React, { useState } from 'react';
import { ENEMIES_DATA } from '../../data/enemies';
import { TOWERS_DATA } from '../../data/towers';
import { FACTIONS_DATA } from '../../data/factions';
import { BookOpen, Shield, Flame, Sparkles, Skull, Info } from 'lucide-react';
import { sound } from '../../audio/SoundEngine';

interface IndexModalProps {
  onClose: () => void;
}

export const IndexModal: React.FC<IndexModalProps> = ({ onClose }) => {
  const [activeTab, setActiveTab] = useState<'bestiary' | 'towers' | 'factions'>('bestiary');
  const [selectedMonsterId, setSelectedMonsterId] = useState<string>('goblin');
  const [selectedTowerId, setSelectedTowerId] = useState<string>('squire');

  const selectedMonster = ENEMIES_DATA[selectedMonsterId] || ENEMIES_DATA['goblin'];
  const selectedTower = TOWERS_DATA[selectedTowerId] || TOWERS_DATA['squire'];

  return (
    <div className="fixed inset-0 z-50 bg-black/85 backdrop-blur-md flex items-center justify-center p-3 md:p-6 select-none">
      <div className="w-full max-w-5xl h-[88vh] bg-slate-900 border-2 border-slate-700 rounded-2xl shadow-2xl flex flex-col overflow-hidden">
        {/* Header */}
        <div className="bg-slate-950 px-6 py-4 border-b border-slate-800 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <BookOpen className="w-6 h-6 text-amber-400" />
            <div>
              <h2 className="text-xl font-black text-amber-300 font-fantasy tracking-wider">
                ARCHIVES OF ETERNIA (CODEX & BESTIARY)
              </h2>
              <span className="text-xs text-slate-400">Tactical intelligence on monsters, towers, and faction synergies</span>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <div className="flex bg-slate-900 p-1 rounded-xl border border-slate-800">
              <button
                onClick={() => setActiveTab('bestiary')}
                className={`px-4 py-1.5 rounded-lg text-xs font-bold transition-all ${
                  activeTab === 'bestiary' ? 'bg-amber-600 text-slate-950 shadow font-black' : 'text-slate-400'
                }`}
              >
                Monster Bestiary
              </button>
              <button
                onClick={() => setActiveTab('towers')}
                className={`px-4 py-1.5 rounded-lg text-xs font-bold transition-all ${
                  activeTab === 'towers' ? 'bg-amber-600 text-slate-950 shadow font-black' : 'text-slate-400'
                }`}
              >
                Tower Armory
              </button>
              <button
                onClick={() => setActiveTab('factions')}
                className={`px-4 py-1.5 rounded-lg text-xs font-bold transition-all ${
                  activeTab === 'factions' ? 'bg-amber-600 text-slate-950 shadow font-black' : 'text-slate-400'
                }`}
              >
                Factions & Roles
              </button>
            </div>
            <button onClick={onClose} className="text-slate-400 hover:text-white text-2xl font-bold ml-4">
              ✕
            </button>
          </div>
        </div>

        {/* Tab 1: Monster Bestiary */}
        {activeTab === 'bestiary' && (
          <div className="flex-1 flex flex-col md:flex-row overflow-hidden">
            {/* Monster List */}
            <div className="w-full md:w-2/5 p-4 border-r border-slate-800 overflow-y-auto flex flex-col gap-2">
              {Object.values(ENEMIES_DATA).map((mob) => {
                const isSel = selectedMonsterId === mob.id;
                return (
                  <div
                    key={mob.id}
                    onClick={() => {
                      sound.playCoin();
                      setSelectedMonsterId(mob.id);
                    }}
                    className={`p-3 rounded-xl border cursor-pointer flex items-center justify-between transition-all ${
                      isSel
                        ? 'bg-amber-950/40 border-amber-400 shadow-md ring-1 ring-amber-400'
                        : 'bg-slate-800/60 border-slate-700/80 hover:border-slate-500'
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <div className="text-3xl">{mob.icon}</div>
                      <div>
                        <h4 className="font-extrabold text-xs text-slate-100">{mob.name}</h4>
                        <span className="text-[10px] text-slate-400">Tier {mob.tier} {mob.isBoss ? '• Boss' : ''}</span>
                      </div>
                    </div>

                    <div className="flex gap-1">
                      {mob.isStealth && <span title="Camo Stealth" className="text-xs">🥷</span>}
                      {mob.isFlying && <span title="Flying" className="text-xs">🐉</span>}
                      {mob.physicalImmune && <span title="Physical Immune" className="text-xs">👻</span>}
                      {mob.armor && <span title="Armored" className="text-xs">🛡️</span>}
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Monster Inspector */}
            <div className="w-full md:w-3/5 p-6 bg-slate-950/50 overflow-y-auto flex flex-col gap-4">
              <div className="flex items-center gap-4 border-b border-slate-800 pb-4">
                <div className="w-20 h-20 rounded-2xl bg-slate-800 border-2 border-amber-500/50 flex items-center justify-center text-4xl shadow-xl">
                  {selectedMonster.icon}
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <h3 className="text-xl font-black text-slate-100 font-fantasy">{selectedMonster.name}</h3>
                    {selectedMonster.isBoss && (
                      <span className="text-[10px] font-black bg-red-950 text-red-300 border border-red-500/50 px-2 py-0.5 rounded-full">
                        BOSS
                      </span>
                    )}
                  </div>
                  <span className="text-xs text-amber-400 font-bold uppercase">
                    Tier {selectedMonster.tier} Invasive Force
                  </span>
                </div>
              </div>

              {/* Stats Grid */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 bg-slate-900 p-3 rounded-xl border border-slate-800 text-xs">
                <div>❤️ Max HP: <b className="text-red-400">{selectedMonster.maxHp}</b></div>
                <div>⚡ Speed: <b className="text-blue-300">{selectedMonster.speed}</b></div>
                <div>💰 Kill Bounty: <b className="text-amber-300">{selectedMonster.rewardGold} Gold</b></div>
                <div>💔 Lives Lost: <b className="text-red-300">{selectedMonster.livesCost}</b></div>
              </div>

              {/* Special Traits */}
              <div className="flex flex-wrap gap-2">
                {selectedMonster.physicalImmune && (
                  <span className="text-xs bg-purple-950 text-purple-300 border border-purple-700 px-2.5 py-1 rounded-lg font-bold">
                    👻 Physical Immune (Only damaged by Magic/Holy/True)
                  </span>
                )}
                {selectedMonster.isStealth && (
                  <span className="text-xs bg-indigo-950 text-indigo-300 border border-indigo-700 px-2.5 py-1 rounded-lg font-bold">
                    🥷 Camo / Stealth (Requires Camo Detection to target)
                  </span>
                )}
                {selectedMonster.isFlying && (
                  <span className="text-xs bg-sky-950 text-sky-300 border border-sky-700 px-2.5 py-1 rounded-lg font-bold">
                    🐉 Flying (Flies over Barracks melee blockers)
                  </span>
                )}
                {selectedMonster.armor && (
                  <span className="text-xs bg-slate-800 text-slate-200 border border-slate-600 px-2.5 py-1 rounded-lg font-bold">
                    🛡️ {selectedMonster.armor}% Physical Armor Reduction
                  </span>
                )}
              </div>

              {/* Bloon Popping Split Diagram */}
              {selectedMonster.splitsInto && (
                <div className="bg-slate-900/80 p-3.5 rounded-xl border border-slate-800">
                  <span className="text-xs font-bold text-amber-400 uppercase tracking-wider block mb-1">
                    Layered Split Mechanic (When Destroyed)
                  </span>
                  <div className="flex items-center gap-3 text-xs text-slate-200 mt-2">
                    <span>{selectedMonster.icon} {selectedMonster.name}</span>
                    <span>➔</span>
                    <span className="font-bold text-amber-300">
                      Pops into {selectedMonster.splitsInto.count}x {ENEMIES_DATA[selectedMonster.splitsInto.enemyId]?.icon}{' '}
                      {ENEMIES_DATA[selectedMonster.splitsInto.enemyId]?.name}
                    </span>
                  </div>
                </div>
              )}

              {/* Tactical Advice & Weakness */}
              <div className="bg-slate-900/80 p-3.5 rounded-xl border border-slate-800">
                <span className="text-xs font-bold text-emerald-400 uppercase tracking-wider block mb-1">
                  Tactical Weakness & Counter
                </span>
                <p className="text-xs text-slate-300 leading-relaxed">{selectedMonster.weakness}</p>
              </div>

              {/* Lore */}
              <div className="bg-slate-900/80 p-3.5 rounded-xl border border-slate-800">
                <span className="text-xs font-bold text-slate-400 uppercase tracking-wider block mb-1">
                  Kingdom Bestiary Lore
                </span>
                <p className="text-xs text-slate-400 italic leading-relaxed">{selectedMonster.lore}</p>
              </div>
            </div>
          </div>
        )}

        {/* Tab 2: Tower Armory Codex */}
        {activeTab === 'towers' && (
          <div className="flex-1 flex flex-col md:flex-row overflow-hidden">
            <div className="w-full md:w-2/5 p-4 border-r border-slate-800 overflow-y-auto flex flex-col gap-2">
              {Object.values(TOWERS_DATA).map((t) => {
                const isSel = selectedTowerId === t.id;
                return (
                  <div
                    key={t.id}
                    onClick={() => {
                      sound.playCoin();
                      setSelectedTowerId(t.id);
                    }}
                    className={`p-3 rounded-xl border cursor-pointer flex items-center justify-between transition-all ${
                      isSel
                        ? 'bg-amber-950/40 border-amber-400 shadow-md ring-1 ring-amber-400'
                        : 'bg-slate-800/60 border-slate-700/80 hover:border-slate-500'
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <div className="text-3xl">{t.icon}</div>
                      <div>
                        <h4 className="font-extrabold text-xs text-slate-100">{t.name}</h4>
                        <span className="text-[10px] text-slate-400 capitalize">{t.class} • {t.rarity}</span>
                      </div>
                    </div>
                    <span className="text-xs text-amber-300 font-bold">🪙 {t.baseCost}</span>
                  </div>
                );
              })}
            </div>

            <div className="w-full md:w-3/5 p-6 bg-slate-950/50 overflow-y-auto flex flex-col gap-4">
              <div className="flex items-center gap-4 border-b border-slate-800 pb-4">
                <div className="w-16 h-16 rounded-xl bg-slate-800 border-2 border-amber-500/50 flex items-center justify-center text-3xl shadow">
                  {selectedTower.icon}
                </div>
                <div>
                  <h3 className="text-xl font-black text-slate-100 font-fantasy">{selectedTower.name}</h3>
                  <span className="text-xs text-amber-400 font-bold uppercase">{selectedTower.title}</span>
                  <p className="text-xs text-slate-300 mt-1">{selectedTower.description}</p>
                </div>
              </div>

              {/* 3 Paths */}
              <div className="flex flex-col gap-3">
                <span className="text-xs font-bold text-slate-300 uppercase tracking-wider">
                  Full 3-Path Upgrades (15 Nodes)
                </span>
                {selectedTower.upgradePaths.map((path, pIdx) => (
                  <div key={pIdx} className="bg-slate-900 p-3 rounded-xl border border-slate-800">
                    <span className="text-xs font-bold text-amber-400">Path {pIdx + 1}</span>
                    <div className="flex flex-col gap-1.5 mt-2">
                      {path.map((node) => (
                        <div key={node.id} className="text-xs flex items-center justify-between border-b border-slate-800/50 pb-1">
                          <div>
                            <span className="font-bold text-slate-200">Tier {node.tier}: {node.name}</span>
                            <span className="text-[11px] text-slate-400 block">{node.description}</span>
                          </div>
                          <span className="text-[11px] font-bold text-amber-300">🪙 {node.cost}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Tab 3: Factions & Roles */}
        {activeTab === 'factions' && (
          <div className="flex-1 p-6 overflow-y-auto flex flex-col gap-4">
            {Object.values(FACTIONS_DATA).map((fac) => (
              <div key={fac.id} className="bg-slate-950 p-5 rounded-2xl border border-slate-800 flex flex-col gap-3 shadow">
                <div className="flex items-center gap-3 border-b border-slate-800 pb-3">
                  <div className="text-4xl">{fac.icon}</div>
                  <div>
                    <h3 className="text-lg font-black text-slate-100 font-fantasy">{fac.name}</h3>
                    <span className="text-xs font-bold uppercase" style={{ color: fac.color }}>{fac.title}</span>
                  </div>
                </div>

                <p className="text-xs text-slate-300 leading-relaxed">{fac.description}</p>

                <div>
                  <span className="text-xs font-bold text-amber-400 uppercase tracking-wider block mb-2">
                    Deck Synergy Bonuses (Equip Matching Units)
                  </span>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    {fac.synergies.map((syn, idx) => (
                      <div key={idx} className="bg-slate-900 p-3 rounded-xl border border-slate-800 text-xs">
                        <span className="font-extrabold text-slate-100 block mb-0.5">
                          {syn.requiredCount} Units: {syn.name}
                        </span>
                        <span className="text-slate-400 text-[11px]">{syn.description}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};
