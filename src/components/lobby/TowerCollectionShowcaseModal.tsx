import React, { useState } from 'react';
import { X, Sparkles, Shield, Palette, Eye, Award, CheckCircle2, Sliders, ChevronRight } from 'lucide-react';
import { PERMANENT_COLLECTIONS_VI, EVENT_EXCLUSIVE_COLLECTIONS_VI, COSMETIC_LOADOUT_PRESETS_VI } from '../../data/expansion6SkinCollections';
import { EXPANSION6_TOWERS } from '../../data/expansion6Towers';
import { CosmeticPresetTheme } from '../../types/game';

interface TowerCollectionShowcaseModalProps {
  onClose: () => void;
}

export const TowerCollectionShowcaseModal: React.FC<TowerCollectionShowcaseModalProps> = ({ onClose }) => {
  const [activeTab, setActiveTab] = useState<'permanent' | 'event' | 'presets' | 'showcase'>('permanent');
  const [selectedCollectionId, setSelectedCollectionId] = useState<string>(PERMANENT_COLLECTIONS_VI[0].id);
  const [selectedPreset, setSelectedPreset] = useState<CosmeticPresetTheme>('Royal Kingdom');
  const [previewTowerIndex, setPreviewTowerIndex] = useState<number>(0);

  const allCollections = [...PERMANENT_COLLECTIONS_VI, ...EVENT_EXCLUSIVE_COLLECTIONS_VI];
  const activeCol = allCollections.find(c => c.id === selectedCollectionId) || PERMANENT_COLLECTIONS_VI[0];
  const previewTower = EXPANSION6_TOWERS[previewTowerIndex % EXPANSION6_TOWERS.length];

  return (
    <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-4">
      <div className="bg-slate-900 border border-amber-500/30 rounded-2xl w-full max-w-5xl h-[88vh] flex flex-col shadow-2xl shadow-amber-950/40 overflow-hidden">
        {/* HEADER */}
        <div className="bg-slate-950/80 px-6 py-4 border-b border-slate-800 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-amber-500 to-amber-700 flex items-center justify-center text-slate-950 font-black shadow-lg shadow-amber-500/20">
              <Sparkles className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-xl font-black text-amber-100 flex items-center gap-2">
                TOWER COLLECTION SHOWCASE
                <span className="text-xs bg-amber-500/20 text-amber-300 px-2 py-0.5 rounded-full border border-amber-500/30 font-bold uppercase tracking-wider">
                  Expansion VI
                </span>
              </h2>
              <p className="text-xs text-slate-400">Inspect owned cosmetic skins, 8 loadout presets &amp; collection completion rewards</p>
            </div>
          </div>
          <button onClick={onClose} className="p-2 hover:bg-slate-800 rounded-lg text-slate-400 hover:text-white transition">
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* NAVIGATION TABS */}
        <div className="flex border-b border-slate-800 bg-slate-950/40 px-6 gap-2">
          <button
            onClick={() => setActiveTab('permanent')}
            className={`px-4 py-3 text-xs font-bold transition flex items-center gap-2 border-b-2 ${
              activeTab === 'permanent' ? 'border-amber-500 text-amber-300' : 'border-transparent text-slate-400 hover:text-slate-200'
            }`}
          >
            <Shield className="w-4 h-4" /> 12 Permanent Collections
          </button>
          <button
            onClick={() => setActiveTab('event')}
            className={`px-4 py-3 text-xs font-bold transition flex items-center gap-2 border-b-2 ${
              activeTab === 'event' ? 'border-purple-500 text-purple-300' : 'border-transparent text-slate-400 hover:text-slate-200'
            }`}
          >
            <Sparkles className="w-4 h-4" /> 14 Event Collections
          </button>
          <button
            onClick={() => setActiveTab('presets')}
            className={`px-4 py-3 text-xs font-bold transition flex items-center gap-2 border-b-2 ${
              activeTab === 'presets' ? 'border-cyan-500 text-cyan-300' : 'border-transparent text-slate-400 hover:text-slate-200'
            }`}
          >
            <Sliders className="w-4 h-4" /> 8 Cosmetic Presets
          </button>
          <button
            onClick={() => setActiveTab('showcase')}
            className={`px-4 py-3 text-xs font-bold transition flex items-center gap-2 border-b-2 ${
              activeTab === 'showcase' ? 'border-emerald-500 text-emerald-300' : 'border-transparent text-slate-400 hover:text-slate-200'
            }`}
          >
            <Eye className="w-4 h-4" /> 3D Tower Showcase Room
          </button>
        </div>

        {/* MAIN BODY */}
        <div className="flex-1 overflow-y-auto p-6">
          {activeTab === 'permanent' || activeTab === 'event' ? (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 h-full">
              {/* Collection List Sidebar */}
              <div className="space-y-2 overflow-y-auto max-h-[62vh] pr-2">
                <div className="text-xs uppercase font-extrabold text-slate-500 tracking-wider mb-2">
                  {activeTab === 'permanent' ? 'Select Permanent Collection' : 'Select Seasonal Collection'}
                </div>
                {(activeTab === 'permanent' ? PERMANENT_COLLECTIONS_VI : EVENT_EXCLUSIVE_COLLECTIONS_VI).map(col => (
                  <button
                    key={col.id}
                    onClick={() => setSelectedCollectionId(col.id)}
                    className={`w-full text-left p-3 rounded-xl border transition flex items-center justify-between ${
                      selectedCollectionId === col.id
                        ? 'bg-amber-500/10 border-amber-500/50 text-amber-200 shadow-lg shadow-amber-500/5'
                        : 'bg-slate-900/60 border-slate-800 text-slate-400 hover:bg-slate-800 hover:text-slate-200'
                    }`}
                  >
                    <div>
                      <div className="font-bold text-sm">{col.name}</div>
                      <div className="text-[11px] text-slate-500 truncate max-w-[200px]">{col.visualTheme}</div>
                    </div>
                    <ChevronRight className="w-4 h-4 text-slate-600" />
                  </button>
                ))}
              </div>

              {/* Collection Details & Showcase */}
              <div className="md:col-span-2 bg-slate-950/60 border border-slate-800 rounded-xl p-5 flex flex-col justify-between">
                <div>
                  <div className="flex items-start justify-between mb-4">
                    <div>
                      <span className="text-[10px] font-extrabold px-2 py-0.5 rounded bg-amber-500/20 text-amber-300 uppercase">
                        {activeCol.type === 'permanent' ? 'Permanent Arsenal Collection' : 'Limited Event Exclusive'}
                      </span>
                      <h3 className="text-xl font-black text-amber-100 mt-1">{activeCol.name}</h3>
                      <p className="text-xs text-slate-400 mt-0.5">{activeCol.description}</p>
                    </div>
                    <div className="text-right">
                      <div className="text-[11px] text-slate-400">Theme</div>
                      <div className="text-xs font-bold text-amber-300">{activeCol.visualTheme}</div>
                    </div>
                  </div>

                  {/* Completion Rewards Box */}
                  <div className="bg-amber-950/20 border border-amber-500/30 rounded-xl p-4 mb-5">
                    <div className="text-xs font-bold text-amber-300 flex items-center gap-2 mb-2">
                      <Award className="w-4 h-4" /> Collection Completion Perks
                    </div>
                    <div className="grid grid-cols-2 gap-3 text-xs">
                      <div className="bg-slate-900/80 p-2 rounded border border-slate-800">
                        <span className="text-slate-500 block text-[10px]">Title Awarded</span>
                        <span className="font-bold text-slate-200">{activeCol.completionTitle}</span>
                      </div>
                      <div className="bg-slate-900/80 p-2 rounded border border-slate-800">
                        <span className="text-slate-500 block text-[10px]">Showcase Frame</span>
                        <span className="font-bold text-slate-200">{activeCol.completionPortraitFrame}</span>
                      </div>
                    </div>
                  </div>

                  {/* Skins in Collection */}
                  <div className="text-xs font-bold text-slate-400 mb-2">Skins Included in this Set:</div>
                  <div className="space-y-2">
                    {activeCol.skins.length > 0 ? (
                      activeCol.skins.map(s => (
                        <div key={s.id} className="bg-slate-900/80 border border-slate-800 p-3 rounded-lg flex items-center justify-between">
                          <div>
                            <div className="font-bold text-sm text-slate-200">{s.name}</div>
                            <div className="text-[11px] text-slate-400 flex items-center gap-2 mt-0.5">
                              <span className="text-amber-400">✨ {s.rarity}</span>
                              <span>•</span>
                              <span>{s.visualEffect}</span>
                            </div>
                          </div>
                          <span className="text-xs px-2.5 py-1 rounded bg-slate-800 text-slate-300 border border-slate-700">
                            {s.isUnlocked ? '✓ Owned' : '🔒 In Shop'}
                          </span>
                        </div>
                      ))
                    ) : (
                      <div className="text-xs text-slate-500 italic p-4 text-center bg-slate-900/40 rounded-lg border border-dashed border-slate-800">
                        Seasonal skin set unlocks during annual event cycle.
                      </div>
                    )}
                  </div>
                </div>

                <div className="mt-4 pt-3 border-t border-slate-800 text-[11px] text-slate-500 flex justify-between items-center">
                  <span>Purely cosmetic — 0% combat power bonus strictly enforced.</span>
                  <button className="px-3 py-1.5 bg-amber-500 hover:bg-amber-400 text-slate-950 font-black rounded-lg transition text-xs">
                    Apply All Owned Skins
                  </button>
                </div>
              </div>
            </div>
          ) : activeTab === 'presets' ? (
            /* PRESETS TAB */
            <div className="space-y-4">
              <div className="text-xs text-slate-400">
                Cosmetic presets alter all tower appearances simultaneously without affecting gameplay balance or combat stats.
              </div>
              <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                {COSMETIC_LOADOUT_PRESETS_VI.map(p => (
                  <div
                    key={p.id}
                    onClick={() => setSelectedPreset(p.name)}
                    className={`p-4 rounded-xl border cursor-pointer transition flex flex-col justify-between ${
                      selectedPreset === p.name
                        ? 'bg-cyan-950/30 border-cyan-500 text-cyan-200 shadow-lg shadow-cyan-500/10'
                        : 'bg-slate-900/60 border-slate-800 text-slate-400 hover:bg-slate-800'
                    }`}
                  >
                    <div>
                      <div className="font-bold text-base text-white">{p.name}</div>
                      <div className="text-xs text-slate-400 mt-2">
                        <span className="text-slate-500 block text-[10px]">Projectile Theme</span>
                        {p.projectileEffectTheme}
                      </div>
                      <div className="text-xs text-slate-400 mt-2">
                        <span className="text-slate-500 block text-[10px]">Victory Emote</span>
                        {p.victoryAnimation}
                      </div>
                    </div>
                    <button
                      className={`mt-4 w-full py-1.5 rounded-lg text-xs font-bold transition ${
                        selectedPreset === p.name
                          ? 'bg-cyan-500 text-slate-950'
                          : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
                      }`}
                    >
                      {selectedPreset === p.name ? 'Active Preset' : 'Equip Preset'}
                    </button>
                  </div>
                ))}
              </div>
            </div>
          ) : (
            /* 3D TOWER SHOWCASE ROOM */
            <div className="flex flex-col items-center justify-center bg-slate-950/80 border border-slate-800 rounded-xl p-8 text-center h-[60vh]">
              <div className="w-36 h-36 rounded-full bg-gradient-to-tr from-amber-500/20 via-sky-500/20 to-purple-500/20 border-2 border-amber-500/40 flex items-center justify-center mb-4 relative shadow-2xl shadow-amber-500/10 animate-pulse">
                <div className="w-20 h-20 rounded-2xl bg-slate-900 border border-amber-400 flex items-center justify-center font-black text-2xl text-amber-300">
                  🏰
                </div>
              </div>
              <h3 className="text-xl font-black text-amber-200">{previewTower.name}</h3>
              <p className="text-xs text-slate-400 max-w-md mt-1">{previewTower.description}</p>
              <div className="flex gap-4 mt-4 text-xs">
                <span className="px-3 py-1 bg-slate-900 rounded-lg border border-slate-800 text-slate-300">
                  Damage: <strong className="text-amber-300">{previewTower.baseStats?.damage || (previewTower as any).damage}</strong>
                </span>
                <span className="px-3 py-1 bg-slate-900 rounded-lg border border-slate-800 text-slate-300">
                  Range: <strong className="text-sky-300">{previewTower.baseStats?.range || (previewTower as any).range}px</strong>
                </span>
                <span className="px-3 py-1 bg-slate-900 rounded-lg border border-slate-800 text-slate-300">
                  Type: <strong className="text-emerald-300 capitalize">{previewTower.class || (previewTower as any).type}</strong>
                </span>
              </div>
              <div className="flex gap-3 mt-6">
                <button
                  onClick={() => setPreviewTowerIndex(prev => Math.max(0, prev - 1))}
                  className="px-4 py-2 bg-slate-800 hover:bg-slate-700 rounded-lg text-xs font-bold text-slate-200"
                >
                  ← Previous Tower
                </button>
                <button
                  onClick={() => setPreviewTowerIndex(prev => prev + 1)}
                  className="px-4 py-2 bg-amber-500 hover:bg-amber-400 rounded-lg text-xs font-bold text-slate-950"
                >
                  Next Tower →
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
