import React, { useState } from 'react';
import { UserProfile, HeroCosmeticSlot, EquipmentSlot } from '../../types/game';
import { HEROES_DATA } from '../../data/heroes';
import { HERO_COSMETICS_CATALOG, EXPANDED_HERO_EQUIPMENT } from '../../data/heroCosmetics';
import { sound } from '../../audio/SoundEngine';

interface HeroCustomizationModalProps {
  isOpen: boolean;
  onClose: () => void;
  userProfile: UserProfile;
  onUpdateCosmetics: (heroId: string, cosmetics: Record<string, string>) => void;
  onEquipItem: (heroId: string, slot: string, itemId: string) => void;
}

export const HeroCustomizationModal: React.FC<HeroCustomizationModalProps> = ({
  isOpen,
  onClose,
  userProfile,
  onUpdateCosmetics,
  onEquipItem,
}) => {
  const [activeTab, setActiveTab] = useState<'cosmetics' | 'equipment'>('cosmetics');
  const [selectedHeroId, setSelectedHeroId] = useState<string>('valtherion');
  const [selectedCosmeticSlot, setSelectedCosmeticSlot] = useState<HeroCosmeticSlot>('outfit');

  if (!isOpen) return null;

  const heroesList = Object.values(HEROES_DATA);
  const hero = HEROES_DATA[selectedHeroId] || heroesList[0];
  const heroProg = userProfile.heroesProgression?.[hero.id] || {
    heroId: hero.id,
    level: 1,
    exp: 0,
    unlocked: true,
    equipment: {},
    cosmetics: {},
    aiStance: 'aggressive',
    autoCast: true,
  };

  const cosmeticSlots: { slot: HeroCosmeticSlot; label: string; icon: string }[] = [
    { slot: 'outfit', label: 'Outfit', icon: '👘' },
    { slot: 'headgear', label: 'Headgear', icon: '👑' },
    { slot: 'weaponSkin', label: 'Weapon Skin', icon: '⚔️' },
    { slot: 'cape', label: 'Cape', icon: '🧣' },
    { slot: 'armorColor', label: 'Armor Color', icon: '🎨' },
    { slot: 'hairStyle', label: 'Hair Style', icon: '💇' },
    { slot: 'accessories', label: 'Accessory', icon: '🏅' },
    { slot: 'auraEffect', label: 'Aura VFX', icon: '✨' },
    { slot: 'victoryPose', label: 'Victory Pose', icon: '🤺' },
    { slot: 'idleAnim', label: 'Idle Animation', icon: '🧘' },
    { slot: 'portraitIcon', label: 'Portrait Icon', icon: '🖼️' },
    { slot: 'voicePack', label: 'Voice Pack', icon: '🎙️' },
  ];

  const equipmentSlots: { slot: EquipmentSlot; label: string; icon: string }[] = [
    { slot: 'weapon', label: 'Weapon', icon: '⚔️' },
    { slot: 'armor', label: 'Armor', icon: '🥋' },
    { slot: 'helmet', label: 'Helmet', icon: '🪖' },
    { slot: 'gloves', label: 'Gloves', icon: '🧤' },
    { slot: 'boots', label: 'Boots', icon: '👢' },
    { slot: 'amulet', label: 'Amulet', icon: '📿' },
    { slot: 'ring', label: 'Ring', icon: '💍' },
    { slot: 'relic', label: 'Relic', icon: '🔥' },
    { slot: 'artifact', label: 'Artifact', icon: '🧭' },
    { slot: 'accessory', label: 'Standard', icon: '🚩' },
  ];

  const currentCosmetics = heroProg.cosmetics || {};
  const currentEquipment = heroProg.equipment || {};

  const handleEquipCosmetic = (slot: HeroCosmeticSlot, itemId: string) => {
    sound.playClick();
    onUpdateCosmetics(hero.id, { ...currentCosmetics, [slot]: itemId });
  };

  const handleEquipGear = (slot: string, itemId: string) => {
    sound.playCoin();
    onEquipItem(hero.id, slot, itemId);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 backdrop-blur-md p-4 overflow-y-auto">
      <div className="relative w-full max-w-5xl rounded-2xl border border-amber-500/50 bg-gradient-to-b from-stone-900 via-neutral-900 to-black p-6 shadow-2xl text-stone-100 flex flex-col max-h-[90vh]">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-amber-500/30 pb-3 mb-4">
          <div className="flex items-center gap-3">
            <span className="text-3xl">🪞</span>
            <div>
              <h2 className="text-2xl font-bold tracking-wide text-amber-400 font-serif">
                HERO ARMORY & WARDROBE
              </h2>
              <p className="text-xs text-stone-400">
                12 Cosmetic Slots (Zero Stat Impact) & 10 Battle Equipment Slots
              </p>
            </div>
          </div>
          <button
            onClick={() => {
              sound.playClick();
              onClose();
            }}
            className="rounded-lg bg-stone-800 px-3 py-1.5 text-sm text-stone-400 hover:text-white"
          >
            ✕ Close
          </button>
        </div>

        {/* Tab Selector & Hero Strip */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-3 mb-4 border-b border-stone-800 pb-3">
          {/* Hero Picker Dropdown */}
          <div className="flex items-center gap-2 w-full sm:w-auto">
            <span className="text-xs text-stone-400 font-medium">Hero:</span>
            <select
              value={selectedHeroId}
              onChange={(e) => {
                sound.playClick();
                setSelectedHeroId(e.target.value);
              }}
              className="rounded-lg bg-stone-900 border border-stone-700 px-3 py-1.5 text-sm text-amber-200 font-semibold focus:outline-none"
            >
              {heroesList.map((h) => (
                <option key={h.id} value={h.id}>
                  {h.icon} {h.name} ({h.rarity.toUpperCase()})
                </option>
              ))}
            </select>
          </div>

          {/* Mode Tabs */}
          <div className="flex gap-2">
            <button
              onClick={() => {
                sound.playClick();
                setActiveTab('cosmetics');
              }}
              className={`px-4 py-1.5 rounded-lg text-xs font-bold transition border ${
                activeTab === 'cosmetics'
                  ? 'bg-amber-500/20 border-amber-500 text-amber-300'
                  : 'bg-stone-900 border-stone-800 text-stone-400'
              }`}
            >
              ✨ Cosmetics & Wardrobe (12 Slots)
            </button>
            <button
              onClick={() => {
                sound.playClick();
                setActiveTab('equipment');
              }}
              className={`px-4 py-1.5 rounded-lg text-xs font-bold transition border ${
                activeTab === 'equipment'
                  ? 'bg-amber-500/20 border-amber-500 text-amber-300'
                  : 'bg-stone-900 border-stone-800 text-stone-400'
              }`}
            >
              ⚔️ Combat Equipment (10 Slots)
            </button>
          </div>
        </div>

        {/* Body Content */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 flex-1 overflow-y-auto pr-1">
          {/* Left Column: Hero Showcase Card */}
          <div className="rounded-xl border border-stone-800 bg-stone-950/70 p-4 space-y-4 flex flex-col items-center text-center">
            <div
              className="relative w-28 h-28 rounded-2xl flex items-center justify-center text-6xl shadow-xl border-2"
              style={{ borderColor: hero.color, backgroundColor: `${hero.color}20` }}
            >
              <span>{hero.icon}</span>
              {currentCosmetics.auraEffect && (
                <div className="absolute inset-0 rounded-2xl ring-4 ring-amber-400/50 animate-pulse pointer-events-none" />
              )}
            </div>

            <div>
              <h3 className="text-lg font-bold font-serif" style={{ color: hero.color }}>
                {hero.name}
              </h3>
              <p className="text-xs text-stone-400">{hero.title}</p>
              <div className="flex items-center justify-center gap-2 mt-1">
                <span className="text-[10px] px-2 py-0.5 rounded bg-stone-800 text-amber-400 uppercase font-mono">
                  {hero.faction}
                </span>
                <span className="text-[10px] px-2 py-0.5 rounded bg-stone-800 text-sky-400 uppercase font-mono">
                  {hero.race}
                </span>
                <span className="text-[10px] px-2 py-0.5 rounded bg-stone-800 text-purple-400 uppercase font-mono">
                  {hero.rarity}
                </span>
              </div>
            </div>

            {/* Synergies */}
            <div className="w-full text-left rounded-lg bg-stone-900/90 border border-stone-800 p-2.5 space-y-1">
              <div className="text-[10px] uppercase font-bold text-amber-400">
                ✨ Synergy: {hero.synergyTag || 'Faction Harmony'}
              </div>
              <p className="text-xs text-stone-300">
                {hero.synergyDescription || hero.auraDescription}
              </p>
            </div>

            {/* Base Stats Overview */}
            <div className="w-full grid grid-cols-2 gap-2 text-xs">
              <div className="rounded-md bg-stone-900 p-2 text-stone-300 border border-stone-800">
                <span className="text-stone-400">Damage:</span>{' '}
                <span className="font-bold text-amber-300">{hero.baseStats.damage}</span>
              </div>
              <div className="rounded-md bg-stone-900 p-2 text-stone-300 border border-stone-800">
                <span className="text-stone-400">Range:</span>{' '}
                <span className="font-bold text-sky-300">{hero.baseStats.range}px</span>
              </div>
              <div className="rounded-md bg-stone-900 p-2 text-stone-300 border border-stone-800">
                <span className="text-stone-400">Speed:</span>{' '}
                <span className="font-bold text-emerald-300">{hero.baseStats.attackSpeed}/s</span>
              </div>
              <div className="rounded-md bg-stone-900 p-2 text-stone-300 border border-stone-800">
                <span className="text-stone-400">Pierce:</span>{' '}
                <span className="font-bold text-indigo-300">{hero.baseStats.pierce}</span>
              </div>
            </div>
          </div>

          {/* Middle & Right: Configuration depending on Active Tab */}
          {activeTab === 'cosmetics' ? (
            <div className="lg:col-span-2 space-y-4">
              {/* 12 Slot Buttons Grid */}
              <div className="grid grid-cols-3 sm:grid-cols-4 gap-2">
                {cosmeticSlots.map(({ slot, label, icon }) => {
                  const isSelected = selectedCosmeticSlot === slot;
                  const equippedId = currentCosmetics[slot];
                  const equippedItem = HERO_COSMETICS_CATALOG.find((c) => c.id === equippedId);
                  return (
                    <button
                      key={slot}
                      onClick={() => {
                        sound.playClick();
                        setSelectedCosmeticSlot(slot);
                      }}
                      className={`flex flex-col text-left p-2 rounded-xl border transition ${
                        isSelected
                          ? 'border-amber-500 bg-amber-950/30'
                          : 'border-stone-800 bg-stone-900/60 hover:border-stone-700'
                      }`}
                    >
                      <div className="flex items-center justify-between text-xs font-semibold">
                        <span>
                          {icon} {label}
                        </span>
                      </div>
                      <span className="text-[10px] text-stone-400 truncate mt-1">
                        {equippedItem ? equippedItem.name : 'Default'}
                      </span>
                    </button>
                  );
                })}
              </div>

              {/* Items for Selected Cosmetic Slot */}
              <div className="rounded-xl border border-stone-800 bg-stone-950/60 p-4 space-y-3">
                <div className="flex items-center justify-between">
                  <h4 className="text-xs font-bold text-amber-300 uppercase tracking-wider">
                    Available Items for {selectedCosmeticSlot}
                  </h4>
                  <span className="text-[10px] text-stone-500 font-mono">Strictly Cosmetic</span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 max-h-56 overflow-y-auto">
                  {/* Default / Unequip Option */}
                  <div
                    onClick={() => handleEquipCosmetic(selectedCosmeticSlot, '')}
                    className={`flex items-center justify-between rounded-lg border p-2 cursor-pointer transition ${
                      !currentCosmetics[selectedCosmeticSlot]
                        ? 'border-emerald-500/70 bg-emerald-950/30'
                        : 'border-stone-800 bg-stone-900/70 hover:border-stone-700'
                    }`}
                  >
                    <div className="flex items-center gap-2">
                      <span className="text-xl">⚪</span>
                      <div>
                        <div className="text-xs font-bold text-stone-200">Default Appearance</div>
                        <div className="text-[10px] text-stone-400">Original hero appearance</div>
                      </div>
                    </div>
                    {!currentCosmetics[selectedCosmeticSlot] && (
                      <span className="text-[10px] text-emerald-400 font-bold">EQUIPPED</span>
                    )}
                  </div>

                  {/* Filtered catalog items */}
                  {HERO_COSMETICS_CATALOG.filter((c) => c.slot === selectedCosmeticSlot).map((item) => {
                    const isEquipped = currentCosmetics[selectedCosmeticSlot] === item.id;
                    return (
                      <div
                        key={item.id}
                        onClick={() => handleEquipCosmetic(selectedCosmeticSlot, item.id)}
                        className={`flex items-center justify-between rounded-lg border p-2 cursor-pointer transition ${
                          isEquipped
                            ? 'border-amber-500 bg-amber-950/30'
                            : 'border-stone-800 bg-stone-900/70 hover:border-stone-700'
                        }`}
                      >
                        <div className="flex items-center gap-2">
                          <span className="text-xl">{item.icon}</span>
                          <div>
                            <div className="text-xs font-bold text-stone-200">{item.name}</div>
                            <div className="text-[10px] text-stone-400">{item.description}</div>
                          </div>
                        </div>
                        {isEquipped && (
                          <span className="text-[10px] text-amber-400 font-bold">EQUIPPED</span>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          ) : (
            <div className="lg:col-span-2 space-y-4">
              {/* 10 Equipment Slots */}
              <div className="grid grid-cols-2 sm:grid-cols-5 gap-2">
                {equipmentSlots.map(({ slot, label, icon }) => {
                  const equippedId = currentEquipment[slot];
                  const item = EXPANDED_HERO_EQUIPMENT.find((eq) => eq.id === equippedId);
                  return (
                    <div
                      key={slot}
                      className="rounded-xl border border-stone-800 bg-stone-900/80 p-2.5 flex flex-col justify-between"
                    >
                      <div className="text-xs font-bold text-stone-400 flex items-center gap-1.5">
                        <span>{icon}</span> {label}
                      </div>
                      <div className="mt-2 text-xs font-semibold text-amber-300 truncate">
                        {item ? item.name : 'Empty Slot'}
                      </div>
                      {item && (
                        <div className="text-[10px] text-stone-400 mt-1">
                          {item.statBoosts.damage ? `+${item.statBoosts.damage} Dmg ` : ''}
                          {item.statBoosts.hp ? `+${item.statBoosts.hp} HP` : ''}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>

              {/* Equippable Gear Catalog */}
              <div className="rounded-xl border border-stone-800 bg-stone-950/60 p-4 space-y-3">
                <h4 className="text-xs font-bold text-amber-300 uppercase tracking-wider">
                  Hero Equipment Inventory
                </h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 max-h-56 overflow-y-auto">
                  {EXPANDED_HERO_EQUIPMENT.map((eq) => {
                    const isEquipped = currentEquipment[eq.slot] === eq.id;
                    return (
                      <div
                        key={eq.id}
                        onClick={() => handleEquipGear(eq.slot, isEquipped ? '' : eq.id)}
                        className={`flex items-center justify-between rounded-lg border p-2 cursor-pointer transition ${
                          isEquipped
                            ? 'border-amber-500 bg-amber-950/40'
                            : 'border-stone-800 bg-stone-900/70 hover:border-stone-700'
                        }`}
                      >
                        <div className="flex items-center gap-2">
                          <span className="text-2xl">{eq.icon}</span>
                          <div>
                            <div className="text-xs font-bold text-stone-200">{eq.name}</div>
                            <div className="text-[10px] text-amber-400/90 capitalize">{eq.slot} • {eq.rarity}</div>
                            <div className="text-[10px] text-stone-400">{eq.description}</div>
                          </div>
                        </div>
                        <button
                          className={`text-xs px-2.5 py-1 rounded font-bold transition ${
                            isEquipped
                              ? 'bg-amber-500 text-stone-950'
                              : 'bg-stone-800 text-stone-300 hover:bg-stone-700'
                          }`}
                        >
                          {isEquipped ? 'Equipped' : 'Equip'}
                        </button>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
