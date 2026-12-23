import React, { useState } from 'react';
import { useGame } from '../../context/GameContext';
import { TOWERS_DATA } from '../../data/towers';
import { HEROES_DATA } from '../../data/heroes';
import { TowerClass, TowerDefinition, FormationType } from '../../types/game';
import { FORMATIONS_DATA } from '../../data/formations';
import { Shield, Sparkles, Star, ArrowUpCircle, Check, Compass } from 'lucide-react';
import { sound } from '../../audio/SoundEngine';

interface CollectionModalProps {
  onClose: () => void;
}

export const CollectionModal: React.FC<CollectionModalProps> = ({ onClose }) => {
  const { profile, levelUpTower, ascendStar, setLoadoutTower, setHero, setFormation } = useGame();
  const [selectedTowerId, setSelectedTowerId] = useState<string>('squire');
  const [activeTab, setActiveTab] = useState<'roster' | 'loadout'>('roster');
  const [filterClass, setFilterClass] = useState<string>('all');

  const selectedTower = TOWERS_DATA[selectedTowerId] || TOWERS_DATA['squire'];
  const userTower = profile.inventory[selectedTowerId];

  const handleLevelUp = () => {
    if (levelUpTower(selectedTowerId)) {
      sound.playUpgrade();
    }
  };

  const handleAscend = () => {
    if (ascendStar(selectedTowerId)) {
      sound.playVictory();
    }
  };

  const filteredTowers = Object.values(TOWERS_DATA).filter((t) => {
    if (filterClass === 'all') return true;
    return t.class === filterClass;
  });

  const levelUpCost = userTower ? 100 + userTower.level * 60 : 0;
  const shardsReq = userTower ? userTower.star * 25 : 25;
  const currentShards = profile.currencies.shards[selectedTowerId] || 0;

  return (
    <div className="fixed inset-0 z-50 bg-black/85 backdrop-blur-md flex items-center justify-center p-3 md:p-6">
      <div className="w-full max-w-5xl h-[85vh] bg-slate-900 border-2 border-slate-700 rounded-2xl shadow-2xl flex flex-col overflow-hidden">
        {/* Header */}
        <div className="bg-slate-950 px-6 py-4 border-b border-slate-800 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Shield className="w-6 h-6 text-amber-400" />
            <h2 className="text-xl font-black text-amber-300 font-fantasy tracking-wider">
              BARRACKS & ROYAL ROSTER
            </h2>
          </div>

          <div className="flex items-center gap-2">
            <div className="flex bg-slate-900 p-1 rounded-xl border border-slate-800">
              <button
                onClick={() => setActiveTab('roster')}
                className={`px-4 py-1.5 rounded-lg text-xs font-bold transition-all ${
                  activeTab === 'roster' ? 'bg-amber-600 text-slate-950 shadow' : 'text-slate-400 hover:text-slate-200'
                }`}
              >
                Tower Armory
              </button>
              <button
                onClick={() => setActiveTab('loadout')}
                className={`px-4 py-1.5 rounded-lg text-xs font-bold transition-all ${
                  activeTab === 'loadout' ? 'bg-amber-600 text-slate-950 shadow' : 'text-slate-400 hover:text-slate-200'
                }`}
              >
                Battle Deck
              </button>
            </div>
            <button onClick={onClose} className="text-slate-400 hover:text-white text-2xl font-bold ml-4">
              ✕
            </button>
          </div>
        </div>

        {activeTab === 'roster' ? (
          <div className="flex-1 flex flex-col md:flex-row overflow-hidden">
            {/* Left: Towers Grid */}
            <div className="w-full md:w-3/5 p-4 flex flex-col border-r border-slate-800 overflow-y-auto">
              {/* Class & Faction Filters */}
              <div className="flex gap-1.5 pb-3 overflow-x-auto">
                {['all', 'barracks', 'ranged', 'arcane', 'infernal', 'siege', 'support'].map((cls) => (
                  <button
                    key={cls}
                    onClick={() => setFilterClass(cls)}
                    className={`px-3 py-1 rounded-lg text-xs font-bold uppercase transition-all whitespace-nowrap ${
                      filterClass === cls
                        ? 'bg-amber-500/20 text-amber-300 border border-amber-500/50 font-black'
                        : 'bg-slate-800/80 text-slate-400 hover:bg-slate-700/80'
                    }`}
                  >
                    {cls}
                  </button>
                ))}
              </div>

              {/* Grid */}
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3 mt-2">
                {filteredTowers.map((tower) => {
                  const state = profile.inventory[tower.id];
                  const isUnlocked = !!state?.unlocked;
                  const isSel = selectedTowerId === tower.id;

                  return (
                    <div
                      key={tower.id}
                      onClick={() => {
                        sound.playCoin();
                        setSelectedTowerId(tower.id);
                      }}
                      className={`relative p-3 rounded-xl border cursor-pointer flex flex-col items-center justify-center transition-all ${
                        isSel
                          ? 'bg-amber-950/40 border-amber-400 shadow-md ring-1 ring-amber-400'
                          : 'bg-slate-800/60 border-slate-700/80 hover:border-slate-500'
                      } ${!isUnlocked ? 'opacity-40 grayscale' : ''}`}
                    >
                      <div className="text-3xl mb-1">{tower.icon}</div>
                      <span className="font-extrabold text-xs text-slate-100 text-center">{tower.name}</span>
                      <span className="text-[10px] uppercase font-bold text-slate-400">{tower.rarity}</span>

                      {/* Level and Stars */}
                      {isUnlocked && (
                        <div className="flex items-center gap-1 mt-1">
                          <span className="text-[10px] font-bold text-amber-300">Lv.{state.level}</span>
                          <span className="text-[10px] text-amber-400">{'⭐'.repeat(state.star)}</span>
                        </div>
                      )}

                      {!isUnlocked && (
                        <div className="absolute inset-0 bg-black/60 rounded-xl flex items-center justify-center">
                          <span className="text-xs font-bold text-slate-400">Locked 🔒</span>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Right: Selected Tower Details & Upgrade Tree */}
            <div className="w-full md:w-2/5 p-5 flex flex-col bg-slate-950/50 overflow-y-auto">
              <div className="flex items-center gap-3 border-b border-slate-800 pb-3">
                <div className="w-16 h-16 rounded-xl bg-slate-800 border-2 border-amber-500/50 flex items-center justify-center text-3xl shadow">
                  {selectedTower.icon}
                </div>
                <div>
                  <h3 className="font-black text-lg text-slate-100 font-fantasy">{selectedTower.name}</h3>
                  <span className="text-xs text-amber-400 font-bold uppercase">{selectedTower.title}</span>
                  <div className="text-[11px] text-slate-400 mt-0.5">
                    Class: <span className="text-slate-200 capitalize">{selectedTower.class}</span> | Rarity:{' '}
                    <span className="text-amber-300 capitalize">{selectedTower.rarity}</span> | Faction:{' '}
                    <span className="text-purple-300 capitalize">{selectedTower.faction}</span>
                  </div>
                </div>
              </div>

              {/* Stats Summary */}
              <div className="grid grid-cols-2 gap-2 my-4 bg-slate-900 p-3 rounded-xl border border-slate-800 text-xs">
                <div>⚔️ Base Damage: <b className="text-amber-300">{selectedTower.baseStats.damage}</b></div>
                <div>🏹 Range: <b className="text-amber-300">{selectedTower.baseStats.range}</b></div>
                <div>⚡ Attack Speed: <b className="text-amber-300">{selectedTower.baseStats.attackSpeed}/s</b></div>
                <div>🎯 Pierce: <b className="text-amber-300">{selectedTower.baseStats.pierce} targets</b></div>
                <div>💥 Damage Type: <b className="text-purple-300 capitalize">{selectedTower.baseStats.damageType}</b></div>
                <div>💰 Base Match Cost: <b className="text-amber-200">{selectedTower.baseCost} Gold</b></div>
              </div>

              {/* Upgrade Buttons */}
              {userTower?.unlocked ? (
                <div className="flex gap-2 mb-4">
                  <button
                    onClick={handleLevelUp}
                    disabled={profile.currencies.silver < levelUpCost || userTower.level >= 30}
                    className="flex-1 py-2.5 px-3 rounded-xl bg-gradient-to-r from-amber-600 to-amber-700 hover:from-amber-500 hover:to-amber-600 disabled:opacity-40 disabled:pointer-events-none text-slate-950 font-black text-xs shadow flex flex-col items-center justify-center"
                  >
                    <span>LEVEL UP (Lv.{userTower.level} → {userTower.level + 1})</span>
                    <span className="text-[10px] font-bold text-amber-200 mt-0.5">🪙 {levelUpCost} Silver</span>
                  </button>

                  <button
                    onClick={handleAscend}
                    disabled={currentShards < shardsReq || userTower.star >= 5}
                    className="flex-1 py-2.5 px-3 rounded-xl bg-gradient-to-r from-purple-700 to-indigo-800 hover:from-purple-600 hover:to-indigo-700 disabled:opacity-40 disabled:pointer-events-none text-white font-black text-xs shadow flex flex-col items-center justify-center"
                  >
                    <span>ASCEND STAR ({'⭐'.repeat(userTower.star)})</span>
                    <span className="text-[10px] font-bold text-purple-200 mt-0.5">
                      🔮 {currentShards}/{shardsReq} Shards
                    </span>
                  </button>
                </div>
              ) : (
                <div className="bg-amber-950/20 border border-amber-800/40 p-3 rounded-xl text-center text-xs text-amber-300 mb-4 font-bold">
                  Tower not yet unlocked. Summon it from the Gacha Portal!
                </div>
              )}

              {/* 3-Path Upgrades Preview (BTD Style) */}
              <div className="flex-1">
                <h4 className="text-xs font-bold text-slate-300 uppercase tracking-wider mb-2">
                  3-Path Upgrade Trees (5-2-0 Rule)
                </h4>
                <div className="flex flex-col gap-2">
                  {selectedTower.upgradePaths.map((path, pIdx) => (
                    <div key={pIdx} className="bg-slate-900/80 p-2.5 rounded-xl border border-slate-800">
                      <span className="text-[11px] font-extrabold text-amber-400">
                        Path {pIdx + 1}: {path[0]?.name}
                      </span>
                      <div className="flex items-center gap-1 mt-1.5 overflow-x-auto pb-1">
                        {path.map((node, tIdx) => (
                          <div
                            key={node.id}
                            title={`${node.name} (Tier ${node.tier}) - Cost: ${node.cost}\n${node.description}`}
                            className="flex-shrink-0 w-8 h-8 rounded-lg bg-slate-800 border border-slate-700 flex items-center justify-center text-xs font-bold text-slate-200 hover:border-amber-400 cursor-help"
                          >
                            T{node.tier}
                          </div>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        ) : (
          /* Loadout Tab */
          <div className="flex-1 p-6 overflow-y-auto flex flex-col gap-6">
            <div>
              <h3 className="text-sm font-bold text-slate-200 uppercase tracking-wider mb-2">Active Hero</h3>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                {Object.values(HEROES_DATA).map((h) => {
                  const isSel = profile.loadout.hero === h.id;
                  return (
                    <div
                      key={h.id}
                      onClick={() => {
                        sound.playCoin();
                        setHero(h.id);
                      }}
                      className={`p-3 rounded-xl border cursor-pointer flex items-center gap-3 transition-all ${
                        isSel
                          ? 'bg-amber-950/40 border-amber-400 shadow-md ring-1 ring-amber-400'
                          : 'bg-slate-800/60 border-slate-700'
                      }`}
                    >
                      <div className="text-3xl">{h.icon}</div>
                      <div>
                        <div className="font-extrabold text-xs text-slate-100">{h.name}</div>
                        <div className="text-[10px] text-amber-400">{h.title}</div>
                      </div>
                      {isSel && <Check className="w-4 h-4 text-amber-400 ml-auto" />}
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Tactical Battle Formation */}
            <div>
              <div className="flex items-center gap-2 mb-2">
                <Compass className="w-4 h-4 text-amber-400" />
                <h3 className="text-sm font-bold text-slate-200 uppercase tracking-wider">
                  Tactical Battle Formation
                </h3>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                {Object.values(FORMATIONS_DATA).map((f) => {
                  const isSel = (profile.loadout.formation || 'standard') === f.id;
                  return (
                    <div
                      key={f.id}
                      onClick={() => {
                        sound.playCoin();
                        setFormation(f.id as FormationType);
                      }}
                      className={`p-3 rounded-xl border cursor-pointer flex flex-col justify-between transition-all ${
                        isSel
                          ? 'bg-amber-950/40 border-amber-400 shadow-md ring-1 ring-amber-400'
                          : 'bg-slate-800/60 border-slate-700 hover:border-slate-500'
                      }`}
                    >
                      <div className="flex items-center justify-between mb-1">
                        <div className="flex items-center gap-2">
                          <span className="text-2xl">{f.icon}</span>
                          <div>
                            <div className="font-extrabold text-xs text-slate-100">{f.name}</div>
                            <div className="text-[10px] text-amber-400">{f.title}</div>
                          </div>
                        </div>
                        {isSel && <Check className="w-4 h-4 text-amber-400 flex-shrink-0" />}
                      </div>
                      <p className="text-[10px] text-slate-300 mt-1 line-clamp-2">{f.description}</p>
                      <div className="mt-2 text-[9px] font-bold text-amber-300 bg-slate-900/80 px-2 py-1 rounded">
                        {f.buffs.specialDescription}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Campaign / PvE Deck (8 Slots) */}
            <div>
              <h3 className="text-sm font-bold text-slate-200 uppercase tracking-wider mb-2">
                PvE Campaign Deck (Up to 8 Towers)
              </h3>
              <div className="grid grid-cols-4 sm:grid-cols-8 gap-2">
                {Array.from({ length: 8 }).map((_, idx) => {
                  const towerId = profile.loadout.pve[idx];
                  const tower = towerId ? TOWERS_DATA[towerId] : null;

                  return (
                    <div
                      key={idx}
                      className="aspect-square rounded-xl bg-slate-800/80 border-2 border-dashed border-slate-700 flex flex-col items-center justify-center p-2 text-center"
                    >
                      {tower ? (
                        <>
                          <span className="text-2xl">{tower.icon}</span>
                          <span className="text-[10px] font-bold text-slate-200 mt-1 truncate w-full">
                            {tower.name}
                          </span>
                        </>
                      ) : (
                        <span className="text-slate-500 text-xs font-bold">Slot {idx + 1}</span>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Quick Swap helper */}
            <div className="bg-slate-950 p-4 rounded-xl border border-slate-800">
              <span className="text-xs text-slate-400 font-bold block mb-2">Available Unlocked Towers to Equip:</span>
              <div className="flex flex-wrap gap-2">
                {Object.values(TOWERS_DATA)
                  .filter((t) => profile.inventory[t.id]?.unlocked)
                  .map((t) => {
                    const isEquipped = profile.loadout.pve.includes(t.id);
                    return (
                      <button
                        key={t.id}
                        onClick={() => {
                          if (isEquipped) {
                            const idx = profile.loadout.pve.indexOf(t.id);
                            // toggle
                          } else {
                            const emptyIdx = profile.loadout.pve.length < 8 ? profile.loadout.pve.length : 0;
                            setLoadoutTower('pve', emptyIdx, t.id);
                          }
                        }}
                        className={`px-3 py-1.5 rounded-lg text-xs font-bold flex items-center gap-1.5 transition-all ${
                          isEquipped
                            ? 'bg-amber-600 text-slate-950 font-black'
                            : 'bg-slate-800 text-slate-300 border border-slate-700 hover:border-slate-500'
                        }`}
                      >
                        <span>{t.icon}</span>
                        <span>{t.name}</span>
                        {isEquipped && <Check className="w-3.5 h-3.5" />}
                      </button>
                    );
                  })}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
