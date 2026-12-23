import React, { useState } from 'react';
import { UserProfile, SpellCategory, EquippableSpell } from '../../types/game';
import { TOWERS_DATA } from '../../data/towers';
import { EQUIPPABLE_SPELLS } from '../../data/equippableSpells';
import { sound } from '../../audio/SoundEngine';

interface TowerSpellLoadoutModalProps {
  isOpen: boolean;
  onClose: () => void;
  userProfile: UserProfile;
  onSaveLoadout: (towerId: string, spellIds: string[]) => void;
}

export const TowerSpellLoadoutModal: React.FC<TowerSpellLoadoutModalProps> = ({
  isOpen,
  onClose,
  userProfile,
  onSaveLoadout,
}) => {
  const towersList = Object.values(TOWERS_DATA);
  const [selectedTowerId, setSelectedTowerId] = useState<string>('meteor_cannon');
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [selectedSlotIndex, setSelectedSlotIndex] = useState<number>(0);

  if (!isOpen) return null;

  const tower = TOWERS_DATA[selectedTowerId] || towersList[0];
  const towerState = userProfile.inventory[tower.id] || { level: 1, star: 1, unlocked: true };
  const currentLevel = towerState.level || 1;

  // Unlocked slots for this tower
  // Slot 0 (Tier 1): Lvl 1
  // Slot 1 (Tier 2): Lvl 10
  // Slot 2 (Tier 3): Lvl 25
  // Slot 3 (Ultimate Tier 4): Lvl 50
  const isSlotUnlocked = (idx: number) => {
    if (idx === 0) return true;
    if (idx === 1) return currentLevel >= 10;
    if (idx === 2) return currentLevel >= 25;
    if (idx === 3) return currentLevel >= 50;
    return false;
  };

  const currentEquippedIds = userProfile.towerSpellLoadouts?.[tower.id] || [
    'spell_fireball_surge',
    'spell_haste_chant',
  ];

  const handleEquipSpell = (spell: EquippableSpell) => {
    sound.playCoin();
    const updated = [...currentEquippedIds];
    updated[selectedSlotIndex] = spell.id;
    onSaveLoadout(tower.id, updated);
  };

  const handleUnequipSpell = (slotIdx: number) => {
    sound.playClick();
    const updated = [...currentEquippedIds];
    updated.splice(slotIdx, 1);
    onSaveLoadout(tower.id, updated);
  };

  const filteredSpells = EQUIPPABLE_SPELLS.filter((s) => {
    if (selectedCategory !== 'all' && s.category !== selectedCategory) return false;
    return true;
  });

  const categories: { id: string; label: string; icon: string }[] = [
    { id: 'all', label: 'All Spells', icon: '✨' },
    { id: 'offensive', label: 'Offensive', icon: '🔥' },
    { id: 'splash', label: 'Splash', icon: '☄️' },
    { id: 'precision', label: 'Precision', icon: '🎯' },
    { id: 'defensive', label: 'Defensive', icon: '🏰' },
    { id: 'support', label: 'Support', icon: '⚡' },
    { id: 'control', label: 'Control', icon: '❄️' },
    { id: 'detection', label: 'Detection', icon: '👁️' },
    { id: 'summoning', label: 'Summoning', icon: '🛡️' },
    { id: 'economy', label: 'Economy', icon: '🪙' },
    { id: 'ultimate', label: 'Ultimate', icon: '🌟' },
  ];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 backdrop-blur-md p-4 overflow-y-auto">
      <div className="relative w-full max-w-5xl rounded-2xl border border-amber-500/50 bg-gradient-to-b from-stone-900 via-neutral-900 to-black p-6 shadow-2xl text-stone-100 flex flex-col max-h-[90vh]">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-amber-500/30 pb-3 mb-4">
          <div className="flex items-center gap-3">
            <span className="text-3xl">🔮</span>
            <div>
              <h2 className="text-xl font-bold tracking-wide text-amber-400 font-serif">
                TOWER SPELL LOADOUT SYSTEM 2.0
              </h2>
              <p className="text-xs text-stone-400">
                4 Customizable Spell Slots per Tower • 40+ Equippable Spells across 10 Categories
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

        {/* Tower Selector Dropdown */}
        <div className="flex items-center justify-between gap-3 bg-stone-950/60 border border-stone-800 p-3 rounded-xl mb-4">
          <div className="flex items-center gap-2">
            <span className="text-xs text-stone-400 font-medium">Select Tower:</span>
            <select
              value={selectedTowerId}
              onChange={(e) => {
                sound.playClick();
                setSelectedTowerId(e.target.value);
              }}
              className="rounded-lg bg-stone-900 border border-stone-700 px-3 py-1.5 text-xs text-amber-200 font-bold focus:outline-none"
            >
              {towersList.map((t) => (
                <option key={t.id} value={t.id}>
                  {t.icon} {t.name} ({t.class} - {t.damageRole || 'single'})
                </option>
              ))}
            </select>
          </div>

          <div className="text-xs text-stone-300">
            Tower Level: <strong className="text-amber-400">{currentLevel}</strong> • Star:{' '}
            <strong className="text-amber-400">{'⭐'.repeat(towerState.star || 1)}</strong>
          </div>
        </div>

        {/* 4 Spell Loadout Slots Bar */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-4">
          {[0, 1, 2, 3].map((slotIdx) => {
            const unlocked = isSlotUnlocked(slotIdx);
            const reqLvl = slotIdx === 0 ? 1 : slotIdx === 1 ? 10 : slotIdx === 2 ? 25 : 50;
            const equippedSpellId = currentEquippedIds[slotIdx];
            const spell = EQUIPPABLE_SPELLS.find((s) => s.id === equippedSpellId);
            const isSelected = selectedSlotIndex === slotIdx;

            return (
              <div
                key={slotIdx}
                onClick={() => {
                  if (unlocked) {
                    sound.playClick();
                    setSelectedSlotIndex(slotIdx);
                  }
                }}
                className={`rounded-xl border p-3 flex flex-col justify-between cursor-pointer transition ${
                  isSelected
                    ? 'border-amber-400 bg-amber-950/40 ring-2 ring-amber-500/50'
                    : unlocked
                    ? 'border-stone-800 bg-stone-900/80 hover:border-stone-700'
                    : 'border-stone-900 bg-stone-950/40 opacity-50 cursor-not-allowed'
                }`}
              >
                <div className="flex items-center justify-between text-xs font-bold">
                  <span className="text-amber-400 font-mono">
                    {slotIdx === 3 ? 'ULTIMATE SLOT' : `SPELL SLOT #${slotIdx + 1}`}
                  </span>
                  {!unlocked && (
                    <span className="text-[10px] text-stone-500 font-mono">Req Lvl {reqLvl}</span>
                  )}
                </div>

                <div className="my-2">
                  {spell ? (
                    <div className="flex items-center gap-2">
                      <span className="text-2xl">{spell.icon}</span>
                      <div className="truncate">
                        <div className="text-xs font-bold text-stone-200 truncate">{spell.name}</div>
                        <div className="text-[10px] text-amber-400 capitalize">{spell.category}</div>
                      </div>
                    </div>
                  ) : (
                    <div className="text-xs text-stone-500 italic">
                      {unlocked ? 'Empty Spell Slot' : 'Locked'}
                    </div>
                  )}
                </div>

                {spell && unlocked && (
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      handleUnequipSpell(slotIdx);
                    }}
                    className="text-[10px] text-red-400 hover:text-red-300 self-end font-semibold"
                  >
                    Unequip
                  </button>
                )}
              </div>
            );
          })}
        </div>

        {/* Categories Bar */}
        <div className="flex gap-1.5 overflow-x-auto pb-2 mb-3 scrollbar-thin">
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => {
                sound.playClick();
                setSelectedCategory(cat.id);
              }}
              className={`flex-shrink-0 flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium transition border ${
                selectedCategory === cat.id
                  ? 'bg-amber-500/20 border-amber-500 text-amber-300 font-bold'
                  : 'bg-stone-900 border-stone-800 text-stone-400 hover:text-white'
              }`}
            >
              <span>{cat.icon}</span>
              <span>{cat.label}</span>
            </button>
          ))}
        </div>

        {/* Spells Grid */}
        <div className="flex-1 overflow-y-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 pr-1">
          {filteredSpells.map((spell) => {
            const isEquippedHere = currentEquippedIds[selectedSlotIndex] === spell.id;
            return (
              <div
                key={spell.id}
                onClick={() => handleEquipSpell(spell)}
                className={`rounded-xl border p-3 flex flex-col justify-between cursor-pointer transition ${
                  isEquippedHere
                    ? 'border-amber-400 bg-amber-950/40'
                    : 'border-stone-800 bg-stone-900/70 hover:border-stone-700'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <span className="text-2xl">{spell.icon}</span>
                      <div>
                        <div className="text-xs font-bold text-stone-200">{spell.name}</div>
                        <div className="text-[10px] text-amber-400 capitalize">{spell.category} • {spell.rarity}</div>
                      </div>
                    </div>
                    {isEquippedHere && (
                      <span className="text-[10px] font-bold text-amber-300 bg-amber-500/20 px-1.5 py-0.5 rounded">
                        EQUIPPED
                      </span>
                    )}
                  </div>
                  <p className="text-[11px] text-stone-400 mt-2">{spell.description}</p>
                </div>

                <div className="flex items-center justify-between text-[10px] text-stone-400 border-t border-stone-800/80 pt-2 mt-2">
                  <span>Cooldown: {spell.cooldown}s</span>
                  <span>Mana: {spell.manaCost}</span>
                  <button className="text-xs px-2 py-0.5 rounded bg-stone-800 text-amber-300 hover:bg-stone-700 font-bold">
                    {isEquippedHere ? 'Equipped' : 'Equip to Slot'}
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
