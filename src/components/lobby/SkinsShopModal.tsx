import React, { useState } from 'react';
import { useGame } from '../../context/GameContext';
import { SKINS_CATALOG } from '../../data/skins';
import { SkinItem, Rarity } from '../../types/game';
import { X, Sparkles, Shield, Check, Crown, Lock } from 'lucide-react';
import { sound } from '../../audio/SoundEngine';

interface SkinsShopModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const RARITY_STYLES: Record<Rarity, { border: string; bg: string; text: string }> = {
  common: { border: 'border-stone-600', bg: 'bg-stone-800/40', text: 'text-stone-300' },
  uncommon: { border: 'border-emerald-600', bg: 'bg-emerald-950/40', text: 'text-emerald-300' },
  rare: { border: 'border-blue-500/70', bg: 'bg-blue-950/30', text: 'text-blue-300' },
  epic: { border: 'border-purple-500/70', bg: 'bg-purple-950/30', text: 'text-purple-300' },
  legendary: { border: 'border-amber-500/80', bg: 'bg-amber-950/40', text: 'text-amber-300' },
  mythic: { border: 'border-red-500/80', bg: 'bg-red-950/40', text: 'text-red-300' },
};

export const SkinsShopModal: React.FC<SkinsShopModalProps> = ({ isOpen, onClose }) => {
  const { profile, unlockSkin, equipSkin } = useGame();
  const [activeTab, setActiveTab] = useState<'all' | 'hero' | 'tower' | 'crest'>('all');

  if (!isOpen) return null;

  const filteredSkins = SKINS_CATALOG.filter((skin) => {
    if (activeTab === 'all') return true;
    if (activeTab === 'hero') return skin.type === 'hero_skin';
    if (activeTab === 'tower') return skin.type === 'tower_skin';
    if (activeTab === 'crest') return skin.type === 'castle_crest';
    return true;
  });

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-md p-4 animate-fadeIn">
      <div className="relative w-full max-w-5xl h-[88vh] bg-stone-950 border border-stone-800 rounded-2xl shadow-2xl flex flex-col overflow-hidden">
        {/* Header */}
        <div className="p-5 border-b border-stone-800 flex items-center justify-between bg-stone-900/60">
          <div className="flex items-center gap-3">
            <div className="p-2.5 bg-amber-500/10 border border-amber-500/30 rounded-xl">
              <Sparkles className="w-6 h-6 text-amber-400" />
            </div>
            <div>
              <h2 className="text-xl font-black text-amber-100 tracking-wide flex items-center gap-2">
                <span>The Royal Wardrobe & Armory</span>
                <span className="text-xs px-2.5 py-0.5 rounded-full bg-amber-500/20 text-amber-300 font-bold border border-amber-500/30">
                  {profile.unlockedSkins?.length || 0} / {SKINS_CATALOG.length} Collected
                </span>
              </h2>
              <p className="text-xs text-stone-400">
                Customize heroes, towers, and castle heraldry with glorious skins, custom VFX, and auras.
              </p>
            </div>
          </div>

          {/* Currencies & Close */}
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-3 px-3 py-1.5 rounded-xl bg-stone-900 border border-stone-800">
              <span className="text-xs text-stone-300 flex items-center gap-1 font-bold">
                💎 <strong className="text-amber-300">{profile.currencies.gems.toLocaleString()}</strong>
              </span>
              <span className="text-stone-700">|</span>
              <span className="text-xs text-stone-300 flex items-center gap-1 font-bold">
                ⚔️ <strong className="text-red-300">{profile.currencies.honor.toLocaleString()}</strong> Honor
              </span>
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
        </div>

        {/* Category Tabs */}
        <div className="flex border-b border-stone-800 bg-stone-900/30 px-5 gap-2">
          {[
            { id: 'all', label: 'All Items' },
            { id: 'hero', label: 'Hero Outfits' },
            { id: 'tower', label: 'Tower Skins' },
            { id: 'crest', label: 'Castle Crests' },
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => {
                sound.playCoin();
                setActiveTab(tab.id as any);
              }}
              className={`px-4 py-3 text-xs font-bold transition-all border-b-2 cursor-pointer ${
                activeTab === tab.id
                  ? 'border-amber-400 text-amber-300 bg-amber-500/10'
                  : 'border-transparent text-stone-400 hover:text-stone-200'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Skins Grid */}
        <div className="flex-1 overflow-y-auto p-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-5">
            {filteredSkins.map((skin) => {
              const isUnlocked = profile.unlockedSkins?.includes(skin.id);
              const isEquipped = profile.equippedSkins?.[skin.targetId] === skin.id;
              const rarityStyle = RARITY_STYLES[skin.rarity] || RARITY_STYLES.common;

              const canAffordGems = skin.costGems ? profile.currencies.gems >= skin.costGems : true;
              const canAffordHonor = skin.costHonor ? profile.currencies.honor >= skin.costHonor : true;
              const canAfford = canAffordGems && canAffordHonor;

              return (
                <div
                  key={skin.id}
                  className={`relative p-5 rounded-xl border flex flex-col justify-between transition-all ${
                    rarityStyle.border
                  } ${rarityStyle.bg} ${isEquipped ? 'ring-2 ring-amber-400/80' : ''}`}
                >
                  <div>
                    {/* Top Rarity Badge */}
                    <div className="flex items-center justify-between mb-3">
                      <span
                        className={`text-[10px] font-black uppercase tracking-wider px-2 py-0.5 rounded border ${rarityStyle.border} ${rarityStyle.text}`}
                      >
                        {skin.rarity}
                      </span>
                      {isEquipped && (
                        <span className="flex items-center gap-1 text-[11px] font-extrabold text-amber-400 bg-amber-500/20 px-2 py-0.5 rounded border border-amber-500/30">
                          <Crown className="w-3 h-3" />
                          <span>EQUIPPED</span>
                        </span>
                      )}
                    </div>

                    {/* Preview Orb */}
                    <div className="flex items-center justify-center py-4">
                      <div
                        className="w-20 h-20 rounded-2xl flex items-center justify-center text-4xl shadow-xl border-2 transition-transform hover:scale-110"
                        style={{
                          backgroundColor: `${skin.previewColor}25`,
                          borderColor: skin.previewColor,
                        }}
                      >
                        {skin.icon}
                      </div>
                    </div>

                    <h3 className="text-base font-bold text-white text-center mb-1">
                      {skin.name}
                    </h3>
                    <p className="text-xs text-stone-400 text-center leading-relaxed mb-4">
                      {skin.description}
                    </p>
                  </div>

                  {/* Actions */}
                  <div className="pt-3 border-t border-stone-800/80">
                    {isUnlocked ? (
                      isEquipped ? (
                        <button
                          disabled
                          className="w-full py-2.5 rounded-lg bg-amber-500/20 text-amber-300 border border-amber-500/40 text-xs font-bold flex items-center justify-center gap-1.5"
                        >
                          <Check className="w-4 h-4" />
                          <span>Active in Loadout</span>
                        </button>
                      ) : (
                        <button
                          onClick={() => equipSkin(skin.targetId, skin.id)}
                          className="w-full py-2.5 rounded-lg bg-amber-500 hover:bg-amber-400 text-stone-950 font-bold text-xs transition-colors cursor-pointer"
                        >
                          Equip Skin
                        </button>
                      )
                    ) : (
                      <button
                        onClick={() => unlockSkin(skin.id)}
                        disabled={!canAfford}
                        className={`w-full py-2.5 rounded-lg font-bold text-xs flex items-center justify-center gap-1.5 transition-colors cursor-pointer ${
                          canAfford
                            ? 'bg-gradient-to-r from-amber-600 to-amber-500 hover:from-amber-500 hover:to-amber-400 text-stone-950 shadow-md'
                            : 'bg-stone-800 text-stone-500 cursor-not-allowed border border-stone-700'
                        }`}
                      >
                        {skin.costGems ? (
                          <>
                            <span>Unlock for {skin.costGems}</span>
                            <span>💎</span>
                          </>
                        ) : (
                          <>
                            <span>Unlock for {skin.costHonor}</span>
                            <span>⚔️ Honor</span>
                          </>
                        )}
                      </button>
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
