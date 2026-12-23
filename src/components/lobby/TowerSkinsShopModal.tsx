import React, { useState } from 'react';
import { THEMED_COLLECTIONS, TOWER_SKINS_DATA } from '../../data/towerSkins';
import { TowerSkinItem, UserProfile } from '../../types/game';
import { sound } from '../../audio/SoundEngine';

interface TowerSkinsShopModalProps {
  isOpen: boolean;
  onClose: () => void;
  userProfile: UserProfile;
  onUpdateProfile: (profile: UserProfile) => void;
}

export const TowerSkinsShopModal: React.FC<TowerSkinsShopModalProps> = ({
  isOpen,
  onClose,
  userProfile,
  onUpdateProfile,
}) => {
  const [selectedTheme, setSelectedTheme] = useState<string>('all');
  const [selectedSkinId, setSelectedSkinId] = useState<string>('skin_dfb_dragon_emperor');
  const [unlockedSkins, setUnlockedSkins] = useState<Record<string, boolean>>({
    skin_squire_solar_templar: true,
  });
  const [equippedSkins, setEquippedSkins] = useState<Record<string, string>>({
    squire: 'skin_squire_solar_templar',
  });

  if (!isOpen) return null;

  const allSkins = Object.values(TOWER_SKINS_DATA);
  const filteredSkins = allSkins.filter((s) => {
    if (selectedTheme !== 'all' && s.theme !== selectedTheme) return false;
    return true;
  });

  const selectedSkin: TowerSkinItem = TOWER_SKINS_DATA[selectedSkinId] || allSkins[0];
  const isUnlocked = unlockedSkins[selectedSkin.id];
  const isEquipped = equippedSkins[selectedSkin.towerId] === selectedSkin.id;
  const userTokens = userProfile.currencies.tokens || 1500;

  const handleBuySkin = (skin: TowerSkinItem) => {
    if (userTokens < skin.costTokens) {
      sound.playDefeat();
      return;
    }

    sound.playCoin();
    const updated = {
      ...userProfile,
      currencies: {
        ...userProfile.currencies,
        tokens: userTokens - skin.costTokens,
      },
    };
    onUpdateProfile(updated);
    setUnlockedSkins((prev) => ({ ...prev, [skin.id]: true }));
  };

  const handleEquipSkin = (skin: TowerSkinItem) => {
    sound.playClick();
    setEquippedSkins((prev) => ({ ...prev, [skin.towerId]: skin.id }));
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 backdrop-blur-md p-4">
      <div className="relative w-full max-w-6xl h-[90vh] bg-slate-900/95 border-2 border-amber-500/50 rounded-2xl shadow-2xl flex flex-col overflow-hidden text-slate-100">
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 bg-slate-950/80 border-b border-amber-500/30">
          <div className="flex items-center gap-3">
            <span className="text-3xl">🎨✨</span>
            <div>
              <h2 className="text-2xl font-black tracking-wide text-transparent bg-clip-text bg-gradient-to-r from-amber-400 via-rose-300 to-yellow-400 font-serif">
                COSMETIC WARDROBE & SKINS SHOP
              </h2>
              <p className="text-xs text-slate-400">
                15 Themed Collections Across 6 Rarities • Strictly Cosmetic (Zero Stat Advantage)
              </p>
            </div>
          </div>
          <div className="flex items-center gap-4">
            <div className="px-3 py-1.5 rounded-xl bg-slate-900 border border-amber-500/40 flex items-center gap-2">
              <span className="text-sm">✨</span>
              <span className="text-xs font-mono font-bold text-amber-300">{userTokens.toLocaleString()} Tokens</span>
            </div>
            <button
              onClick={() => {
                sound.playClick();
                onClose();
              }}
              className="w-10 h-10 rounded-xl bg-slate-800 hover:bg-rose-900/60 text-slate-300 hover:text-rose-200 border border-slate-700 hover:border-rose-500 transition-all flex items-center justify-center font-bold"
            >
              ✕
            </button>
          </div>
        </div>

        {/* Collections filter */}
        <div className="px-6 py-2.5 bg-slate-950/50 border-b border-slate-800 flex items-center gap-2 overflow-x-auto text-xs scrollbar-none">
          <button
            onClick={() => {
              sound.playClick();
              setSelectedTheme('all');
            }}
            className={`px-3 py-1 rounded-lg font-bold shrink-0 transition-all ${
              selectedTheme === 'all'
                ? 'bg-amber-600 text-white shadow-md'
                : 'text-slate-400 hover:text-slate-200 bg-slate-900'
            }`}
          >
            All Collections
          </button>
          {THEMED_COLLECTIONS.map((c) => (
            <button
              key={c.id}
              onClick={() => {
                sound.playClick();
                setSelectedTheme(c.name);
              }}
              className={`px-3 py-1 rounded-lg font-bold shrink-0 flex items-center gap-1.5 transition-all ${
                selectedTheme === c.name
                  ? 'bg-amber-600 text-white shadow-md'
                  : 'text-slate-400 hover:text-slate-200 bg-slate-900'
              }`}
            >
              <span>{c.icon}</span>
              <span>{c.name}</span>
            </button>
          ))}
        </div>

        {/* Content */}
        <div className="flex-1 flex overflow-hidden">
          {/* Left: Skins grid */}
          <div className="w-1/2 p-4 overflow-y-auto border-r border-slate-800 grid grid-cols-2 gap-2.5 content-start">
            {filteredSkins.map((skin) => {
              const isSelected = selectedSkin.id === skin.id;
              const unlocked = unlockedSkins[skin.id];
              const equipped = equippedSkins[skin.towerId] === skin.id;

              return (
                <div
                  key={skin.id}
                  onClick={() => {
                    sound.playClick();
                    setSelectedSkinId(skin.id);
                  }}
                  className={`p-3 rounded-xl border transition-all cursor-pointer flex items-center gap-3 ${
                    isSelected
                      ? 'bg-amber-950/40 border-amber-400 shadow-lg shadow-amber-500/20'
                      : 'bg-slate-900/60 border-slate-800 hover:border-slate-700 hover:bg-slate-800/60'
                  }`}
                >
                  <div
                    className="w-12 h-12 rounded-xl flex items-center justify-center text-2xl border-2 shadow-inner shrink-0"
                    style={{ backgroundColor: skin.colorOverride, borderColor: skin.accentColorOverride }}
                  >
                    {skin.icon}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between">
                      <h4 className="font-bold text-xs text-slate-100 truncate">{skin.name}</h4>
                      {equipped && (
                        <span className="text-[9px] px-1 py-0.2 rounded bg-emerald-950 text-emerald-300 border border-emerald-500 font-bold">
                          EQUIPPED
                        </span>
                      )}
                    </div>
                    <p className="text-[10px] text-slate-400 truncate">{skin.theme}</p>
                    <div className="flex items-center justify-between mt-1">
                      <span className="text-[9px] px-1.5 py-0.2 rounded bg-slate-800 font-bold uppercase text-amber-300">
                        {skin.rarity}
                      </span>
                      <span className="text-[10px] text-amber-400 font-mono font-bold">
                        {unlocked ? 'OWNED' : `${skin.costTokens} Tokens`}
                      </span>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Right: Skin Preview Inspector */}
          {selectedSkin && (
            <div className="w-1/2 p-6 overflow-y-auto flex flex-col justify-between bg-slate-950/40">
              <div className="space-y-5">
                {/* Visual Preview Box */}
                <div
                  className="w-full h-52 rounded-2xl border-2 flex flex-col items-center justify-center relative overflow-hidden shadow-2xl"
                  style={{
                    backgroundColor: selectedSkin.colorOverride + '33',
                    borderColor: selectedSkin.accentColorOverride,
                  }}
                >
                  <div className="absolute inset-0 bg-radial-gradient from-white/10 to-transparent pointer-events-none" />
                  <div
                    className="w-24 h-24 rounded-2xl flex items-center justify-center text-5xl shadow-2xl border-4 mb-2 animate-bounce"
                    style={{
                      backgroundColor: selectedSkin.colorOverride,
                      borderColor: selectedSkin.accentColorOverride,
                    }}
                  >
                    {selectedSkin.icon}
                  </div>
                  <span className="text-lg font-black tracking-wide text-slate-100">
                    {selectedSkin.name}
                  </span>
                  <span className="text-xs font-mono uppercase tracking-wider text-amber-300">
                    {selectedSkin.rarity} • {selectedSkin.theme}
                  </span>
                </div>

                {/* Lore & Details */}
                <div className="p-4 rounded-xl bg-slate-900/70 border border-slate-800 space-y-2 text-xs">
                  <div className="flex items-center justify-between">
                    <span className="text-slate-400 font-bold uppercase text-[10px]">Applies To:</span>
                    <span className="font-bold text-amber-400 font-mono">{selectedSkin.towerId}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-slate-400 font-bold uppercase text-[10px]">Color Palette:</span>
                    <div className="flex items-center gap-2">
                      <div className="w-4 h-4 rounded-full border border-white/20" style={{ backgroundColor: selectedSkin.colorOverride }} />
                      <div className="w-4 h-4 rounded-full border border-white/20" style={{ backgroundColor: selectedSkin.accentColorOverride }} />
                    </div>
                  </div>
                  <div>
                    <span className="text-slate-400 font-bold uppercase text-[10px] block mb-1">Cosmetic Lore:</span>
                    <p className="text-slate-300 italic leading-relaxed">
                      "{selectedSkin.loreDescription}"
                    </p>
                  </div>
                </div>

                <div className="p-3 rounded-xl bg-amber-950/30 border border-amber-500/20 text-[11px] text-amber-300 flex items-center gap-2">
                  <span>ℹ️</span>
                  <span>Tower skins are purely cosmetic and do not affect tower damage, range, or speed.</span>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="mt-4 pt-3 border-t border-slate-800 flex items-center justify-between">
                <div>
                  <span className="text-xs text-slate-400 block font-bold">Skin Price</span>
                  <span className="text-amber-400 font-mono font-bold text-sm">
                    {isUnlocked ? 'Purchased' : `✨ ${selectedSkin.costTokens} Eternia Tokens`}
                  </span>
                </div>
                {isUnlocked ? (
                  <button
                    onClick={() => handleEquipSkin(selectedSkin)}
                    className={`px-6 py-2.5 rounded-xl font-black text-xs transition-all ${
                      isEquipped
                        ? 'bg-slate-800 text-slate-400 border border-slate-700'
                        : 'bg-emerald-600 hover:bg-emerald-500 text-white shadow-lg active:scale-95'
                    }`}
                  >
                    {isEquipped ? '✓ EQUIPPED' : 'EQUIP SKIN'}
                  </button>
                ) : (
                  <button
                    onClick={() => handleBuySkin(selectedSkin)}
                    disabled={userTokens < selectedSkin.costTokens}
                    className={`px-6 py-2.5 rounded-xl font-black text-xs transition-all ${
                      userTokens < selectedSkin.costTokens
                        ? 'bg-slate-800 text-slate-500 cursor-not-allowed border border-slate-700'
                        : 'bg-amber-600 hover:bg-amber-500 text-white shadow-lg shadow-amber-600/30 active:scale-95'
                    }`}
                  >
                    {userTokens < selectedSkin.costTokens ? 'INSUFFICIENT TOKENS' : 'UNLOCK SKIN'}
                  </button>
                )}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
