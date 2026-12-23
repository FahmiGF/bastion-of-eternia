/**
 * BASTION OF ETERNIA — MASTERPLAN EXPANSION VII
 * Deployable Hero Equipment Manager Modal (8 Equipment Slots)
 * Slots: Weapon, Helmet, Armor, Gloves, Boots, Amulet, Ring, Relic
 * Features: Live Hero Stat Preview, Set Bonuses (2-pc & 4-pc), Inventory Filter
 */

import React, { useState } from 'react';
import { useGame } from '../../context/GameContext';
import { HEROES_DATA } from '../../data/heroes';
import {
  HERO_EQUIPMENT_CATALOG,
  HERO_EQUIPMENT_SETS,
  calculateEffectiveHeroStats
} from '../../data/expansion7HeroEquipment';
import { HeroEquipmentSlotV7, HeroEquipmentItemV7, HeroProgressionRecordV7 } from '../../types/game';
import { sound } from '../../audio/SoundEngine';

interface HeroEquipmentModalProps {
  isOpen: boolean;
  onClose: () => void;
  initialHeroId?: string;
}

const SLOT_ICONS: Record<HeroEquipmentSlotV7, string> = {
  weapon: '⚔️',
  helmet: '🪖',
  armor: '🥋',
  gloves: '🥊',
  boots: '👢',
  amulet: '📿',
  ring: '💍',
  relic: '🏺'
};

const RARITY_COLORS: Record<string, { border: string; bg: string; text: string }> = {
  common: { border: 'border-slate-600', bg: 'bg-slate-800', text: 'text-slate-300' },
  rare: { border: 'border-blue-500', bg: 'bg-blue-950/60', text: 'text-blue-300' },
  epic: { border: 'border-purple-500', bg: 'bg-purple-950/60', text: 'text-purple-300' },
  legendary: { border: 'border-amber-500', bg: 'bg-amber-950/60', text: 'text-amber-300' },
  mythic: { border: 'border-rose-500', bg: 'bg-rose-950/60', text: 'text-rose-300' }
};

export const HeroEquipmentModal: React.FC<HeroEquipmentModalProps> = ({
  isOpen,
  onClose,
  initialHeroId = 'arvandor'
}) => {
  const { profile, updateProfile } = useGame();
  const [selectedHeroId, setSelectedHeroId] = useState<string>(initialHeroId);
  const [selectedSlotFilter, setSelectedSlotFilter] = useState<HeroEquipmentSlotV7 | 'all'>('all');
  const [feedbackMsg, setFeedbackMsg] = useState<string>('');

  if (!isOpen) return null;

  const hero = HEROES_DATA[selectedHeroId] || Object.values(HEROES_DATA)[0];

  // Retrieve hero progression record from profile or create default
  const heroRecords = profile.heroProgressionRecords || {};
  const currentHeroRecord: HeroProgressionRecordV7 = heroRecords[selectedHeroId] || {
    heroId: selectedHeroId,
    level: 1,
    xp: 0,
    deploymentType: 'stationary_support',
    activeAbilities: [hero.signatureAbility?.id || 'sig', hero.thirdAbility?.id || 'third'],
    equipment: {},
    stance: 'balanced',
    skillPoints: 0,
    ascendedFormUnlocked: false
  };

  const equipped = currentHeroRecord.equipment || {};
  const equippedItemIds = Object.values(equipped).filter(Boolean) as string[];

  // Calculate live effective stats
  const effectiveStats = calculateEffectiveHeroStats(hero, currentHeroRecord.level, equippedItemIds);

  const handleEquipItem = (item: HeroEquipmentItemV7) => {
    sound.playClick();
    const updatedRecord: HeroProgressionRecordV7 = {
      ...currentHeroRecord,
      equipment: {
        ...equipped,
        [item.slot]: item.id
      }
    };

    updateProfile({
      heroProgressionRecords: {
        ...heroRecords,
        [selectedHeroId]: updatedRecord
      }
    });

    setFeedbackMsg(`Equipped ${item.name} to ${item.slot.toUpperCase()}!`);
  };

  const handleUnequipSlot = (slot: HeroEquipmentSlotV7) => {
    sound.playClick();
    const newEquipped = { ...equipped };
    delete newEquipped[slot];

    const updatedRecord: HeroProgressionRecordV7 = {
      ...currentHeroRecord,
      equipment: newEquipped
    };

    updateProfile({
      heroProgressionRecords: {
        ...heroRecords,
        [selectedHeroId]: updatedRecord
      }
    });

    setFeedbackMsg(`Unequipped item from ${slot.toUpperCase()}.`);
  };

  const handleAutoEquipBest = () => {
    sound.playUpgrade();
    const newEquipped: Partial<Record<HeroEquipmentSlotV7, string>> = { ...equipped };
    const slots: HeroEquipmentSlotV7[] = ['weapon', 'helmet', 'armor', 'gloves', 'boots', 'amulet', 'ring', 'relic'];

    slots.forEach(slot => {
      const candidates = HERO_EQUIPMENT_CATALOG.filter(e => e.slot === slot);
      if (candidates.length > 0) {
        // Pick mythic or legendary item first
        const best = candidates.sort((a, b) => (b.stats.damage || 0) + (b.stats.maxHp || 0) - ((a.stats.damage || 0) + (a.stats.maxHp || 0)))[0];
        newEquipped[slot] = best.id;
      }
    });

    const updatedRecord: HeroProgressionRecordV7 = {
      ...currentHeroRecord,
      equipment: newEquipped
    };

    updateProfile({
      heroProgressionRecords: {
        ...heroRecords,
        [selectedHeroId]: updatedRecord
      }
    });

    setFeedbackMsg(`Auto-equipped optimal legendary gear loadout across all 8 slots!`);
  };

  const filteredCatalog = selectedSlotFilter === 'all'
    ? HERO_EQUIPMENT_CATALOG
    : HERO_EQUIPMENT_CATALOG.filter(e => e.slot === selectedSlotFilter);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 backdrop-blur-md p-4 animate-fadeIn">
      <div className="relative w-full max-w-6xl h-[90vh] bg-slate-900 border border-slate-800 rounded-2xl shadow-2xl flex flex-col overflow-hidden text-slate-100">
        
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 bg-slate-950/80 border-b border-slate-800">
          <div className="flex items-center gap-3">
            <span className="text-3xl p-2 rounded-xl bg-amber-500/10 border border-amber-500/20">{hero.icon}</span>
            <div>
              <div className="flex items-center gap-2">
                <h2 className="text-lg font-black tracking-wide text-amber-400">{hero.name}</h2>
                <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-slate-800 text-slate-300 uppercase tracking-wider">
                  Level {currentHeroRecord.level} {hero.title}
                </span>
                <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-amber-500/20 text-amber-300">
                  {hero.faction.toUpperCase()}
                </span>
              </div>
              <p className="text-xs text-slate-400">
                8-Slot Equipment Armory & Legendary Set Synergy Matrix
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            {/* Hero Quick Selector */}
            <select
              value={selectedHeroId}
              onChange={(e) => setSelectedHeroId(e.target.value)}
              className="px-3 py-1.5 bg-slate-800 border border-slate-700 rounded-lg text-xs font-bold text-slate-200 focus:outline-none focus:border-amber-400"
            >
              {Object.values(HEROES_DATA).map((h) => (
                <option key={h.id} value={h.id}>
                  {h.icon} {h.name} ({h.title})
                </option>
              ))}
            </select>

            <button
              onClick={handleAutoEquipBest}
              className="px-3 py-1.5 bg-gradient-to-r from-amber-600 to-amber-500 hover:from-amber-500 hover:to-amber-400 text-slate-950 font-black rounded-lg text-xs shadow-md transition"
            >
              Auto-Equip Optimal Gear
            </button>

            <button
              onClick={onClose}
              className="p-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-400 hover:text-white transition"
            >
              ✕
            </button>
          </div>
        </div>

        {/* Feedback message */}
        {feedbackMsg && (
          <div className="px-6 py-2 bg-amber-500/10 border-b border-amber-500/20 text-xs text-amber-300 flex items-center justify-between">
            <span>{feedbackMsg}</span>
            <button onClick={() => setFeedbackMsg('')} className="text-amber-400 hover:text-white font-bold ml-2">✕</button>
          </div>
        )}

        {/* Content Body */}
        <div className="flex-1 overflow-hidden grid grid-cols-12 gap-0">
          
          {/* Left Column: 8 Equipment Slots Grid (5 Cols) */}
          <div className="col-span-5 p-6 border-r border-slate-800/80 overflow-y-auto space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider">
                Equipped Armory (8 Slots)
              </h3>
              <span className="text-xs text-amber-400 font-bold">
                {equippedItemIds.length} / 8 Equipped
              </span>
            </div>

            <div className="grid grid-cols-2 gap-3">
              {(['weapon', 'helmet', 'armor', 'gloves', 'boots', 'amulet', 'ring', 'relic'] as HeroEquipmentSlotV7[]).map((slot) => {
                const itemId = equipped[slot];
                const item = itemId ? HERO_EQUIPMENT_CATALOG.find(e => e.id === itemId) : null;
                const colors = item ? RARITY_COLORS[item.rarity] : { border: 'border-slate-800', bg: 'bg-slate-950/40', text: 'text-slate-500' };

                return (
                  <div
                    key={slot}
                    className={`p-3 rounded-xl border ${colors.border} ${colors.bg} flex flex-col justify-between min-h-[120px] transition hover:border-slate-600`}
                  >
                    <div>
                      <div className="flex items-center justify-between">
                        <span className="text-[10px] font-black uppercase text-slate-400 flex items-center gap-1">
                          {SLOT_ICONS[slot]} {slot}
                        </span>
                        {item && (
                          <span className={`text-[9px] font-bold uppercase px-1.5 py-0.5 rounded bg-black/40 ${colors.text}`}>
                            {item.rarity}
                          </span>
                        )}
                      </div>

                      {item ? (
                        <div className="mt-2">
                          <div className="text-xs font-bold text-slate-100 truncate flex items-center gap-1.5">
                            <span>{item.icon}</span>
                            <span className="truncate">{item.name}</span>
                          </div>
                          {item.setKey && (
                            <div className="text-[10px] text-amber-400/90 font-medium truncate mt-0.5">
                              {HERO_EQUIPMENT_SETS[item.setKey]?.name}
                            </div>
                          )}
                          <div className="text-[10px] text-slate-400 mt-1 line-clamp-2">
                            {item.specialPerk}
                          </div>
                        </div>
                      ) : (
                        <div className="mt-4 text-center text-xs text-slate-600 italic">
                          Empty Slot
                        </div>
                      )}
                    </div>

                    {item && (
                      <div className="flex items-center justify-end mt-2 pt-1 border-t border-slate-800/60">
                        <button
                          onClick={() => handleUnequipSlot(slot)}
                          className="text-[10px] text-rose-400 hover:text-rose-300 font-bold"
                        >
                          Unequip
                        </button>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>

            {/* Active Set Bonuses Display */}
            <div className="p-4 rounded-xl bg-slate-950/70 border border-slate-800 space-y-3">
              <h4 className="text-xs font-bold text-amber-400 uppercase tracking-wider flex items-center gap-2">
                <span>🛡️</span> Active Equipment Set Bonuses
              </h4>

              {effectiveStats.activeSetBonuses.length === 0 ? (
                <p className="text-xs text-slate-500 italic">
                  Equip 2 or 4 items from the same legendary set to activate synergy bonuses.
                </p>
              ) : (
                effectiveStats.activeSetBonuses.map(({ set, count, twoPieceActive, fourPieceActive }) => (
                  <div key={set.key} className="p-2.5 rounded-lg bg-slate-900 border border-amber-500/20 space-y-1">
                    <div className="flex items-center justify-between text-xs font-bold text-amber-200">
                      <span>{set.name}</span>
                      <span className="px-1.5 py-0.5 rounded bg-amber-500/20 text-amber-300 text-[10px]">
                        {count} Pieces
                      </span>
                    </div>
                    {twoPieceActive && (
                      <p className="text-[11px] text-emerald-300 flex items-start gap-1">
                        <span>✓</span> <strong>[2-Pc]:</strong> {set.twoPieceBonus}
                      </p>
                    )}
                    {fourPieceActive && (
                      <p className="text-[11px] text-amber-300 flex items-start gap-1">
                        <span>✓</span> <strong>[4-Pc]:</strong> {set.fourPieceBonus}
                      </p>
                    )}
                  </div>
                ))
              )}
            </div>
          </div>

          {/* Center Column: Equipment Inventory Vault (4 Cols) */}
          <div className="col-span-4 p-6 border-r border-slate-800/80 overflow-y-auto space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider">
                Equipment Catalog
              </h3>
              <div className="text-[10px] text-slate-400">
                {filteredCatalog.length} Items Available
              </div>
            </div>

            {/* Filter by Slot */}
            <div className="flex flex-wrap gap-1">
              <button
                onClick={() => setSelectedSlotFilter('all')}
                className={`px-2 py-1 rounded text-[10px] font-bold ${selectedSlotFilter === 'all' ? 'bg-amber-500 text-slate-950' : 'bg-slate-800 text-slate-400'}`}
              >
                All
              </button>
              {(['weapon', 'helmet', 'armor', 'gloves', 'boots', 'amulet', 'ring', 'relic'] as HeroEquipmentSlotV7[]).map((s) => (
                <button
                  key={s}
                  onClick={() => setSelectedSlotFilter(s)}
                  className={`px-2 py-1 rounded text-[10px] font-bold ${selectedSlotFilter === s ? 'bg-amber-500 text-slate-950' : 'bg-slate-800 text-slate-400'}`}
                >
                  {SLOT_ICONS[s]} {s}
                </button>
              ))}
            </div>

            {/* Catalog List */}
            <div className="space-y-2.5">
              {filteredCatalog.map((item) => {
                const slotKey = item.slot as HeroEquipmentSlotV7;
                const isEquippedOnHero = equipped[slotKey] === item.id;
                const colors = RARITY_COLORS[item.rarity];

                return (
                  <div
                    key={item.id}
                    className={`p-3 rounded-xl border ${colors.border} ${colors.bg} space-y-2 transition hover:border-amber-400`}
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <span className="text-xl">{item.icon}</span>
                        <div>
                          <div className="text-xs font-black text-slate-100">{item.name}</div>
                          <div className="text-[10px] text-slate-400 uppercase">
                            {item.slot} • <span className={colors.text}>{item.rarity}</span>
                          </div>
                        </div>
                      </div>

                      <button
                        onClick={() => handleEquipItem(item)}
                        disabled={isEquippedOnHero}
                        className={`px-3 py-1 rounded-lg text-xs font-black transition ${
                          isEquippedOnHero
                            ? 'bg-emerald-600 text-slate-100 cursor-default'
                            : 'bg-amber-500 hover:bg-amber-400 text-slate-950'
                        }`}
                      >
                        {isEquippedOnHero ? 'Equipped' : 'Equip'}
                      </button>
                    </div>

                    <p className="text-[11px] text-slate-300 font-medium">
                      {item.specialPerk}
                    </p>

                    <div className="flex flex-wrap gap-2 text-[10px] text-slate-400 pt-1 border-t border-slate-800/80">
                      {item.stats.damage && <span>+{item.stats.damage} Atk</span>}
                      {item.stats.maxHp && <span>+{item.stats.maxHp} HP</span>}
                      {item.stats.attackSpeed && <span>+{(item.stats.attackSpeed * 100).toFixed(0)}% Spd</span>}
                      {item.stats.moveSpeed && <span>+{item.stats.moveSpeed} Move</span>}
                      {item.stats.critChance && <span>+{(item.stats.critChance * 100).toFixed(0)}% Crit</span>}
                      {item.stats.damageReduction && <span>+{(item.stats.damageReduction * 100).toFixed(0)}% Armor</span>}
                      {item.stats.cooldownReduction && <span>+{(item.stats.cooldownReduction * 100).toFixed(0)}% CDR</span>}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Right Column: Hero Live Combat Stats (3 Cols) */}
          <div className="col-span-3 p-6 bg-slate-950/50 overflow-y-auto space-y-4">
            <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider">
              Effective Battlefield Stats
            </h3>

            <div className="p-4 rounded-xl bg-slate-900 border border-slate-800 space-y-3">
              <div className="flex items-center justify-between text-xs">
                <span className="text-slate-400">Attack Damage</span>
                <strong className="text-amber-300 text-sm font-black">{effectiveStats.damage}</strong>
              </div>
              <div className="flex items-center justify-between text-xs">
                <span className="text-slate-400">Maximum Health</span>
                <strong className="text-emerald-400 text-sm font-black">{effectiveStats.maxHp}</strong>
              </div>
              <div className="flex items-center justify-between text-xs">
                <span className="text-slate-400">Attack Speed</span>
                <strong className="text-sky-300 text-sm font-black">{effectiveStats.attackSpeed} /s</strong>
              </div>
              <div className="flex items-center justify-between text-xs">
                <span className="text-slate-400">Move Speed</span>
                <strong className="text-cyan-300 text-sm font-black">{effectiveStats.moveSpeed}</strong>
              </div>
              <div className="flex items-center justify-between text-xs">
                <span className="text-slate-400">Attack Range</span>
                <strong className="text-indigo-300 text-sm font-black">{effectiveStats.range} px</strong>
              </div>
              <div className="flex items-center justify-between text-xs">
                <span className="text-slate-400">Critical Strike</span>
                <strong className="text-rose-400 text-sm font-black">{(effectiveStats.critChance * 100).toFixed(0)}% (x{effectiveStats.critDamage})</strong>
              </div>
              <div className="flex items-center justify-between text-xs">
                <span className="text-slate-400">Damage Reduction</span>
                <strong className="text-blue-400 text-sm font-black">{(effectiveStats.damageReduction * 100).toFixed(0)}%</strong>
              </div>
              <div className="flex items-center justify-between text-xs">
                <span className="text-slate-400">Cooldown Reduction</span>
                <strong className="text-purple-400 text-sm font-black">{(effectiveStats.cooldownReduction * 100).toFixed(0)}%</strong>
              </div>
            </div>

            {/* Combat Kit summary */}
            <div className="p-4 rounded-xl bg-slate-900/60 border border-slate-800 space-y-2">
              <h4 className="text-xs font-bold text-slate-300 uppercase">Active Combat Kit</h4>
              <div className="text-[11px] text-slate-400 space-y-1">
                <div>⚔️ <strong>Basic:</strong> {hero.basicAttack?.name || 'Standard Strike'}</div>
                <div>🛡️ <strong>Passive:</strong> {hero.passiveAbility?.name || 'Inherent Aura'}</div>
                <div>💥 <strong>Sig:</strong> {hero.signatureAbility?.name || 'Primary Skill'}</div>
                <div>⚡ <strong>Skill 3:</strong> {hero.thirdAbility?.name || 'Tactical Skill'}</div>
                <div>🌟 <strong>Ult:</strong> {hero.ultimateAbility?.name || 'Ultimate Burst'}</div>
              </div>
            </div>
          </div>

        </div>

        {/* Footer */}
        <div className="px-6 py-3 bg-slate-950/80 border-t border-slate-800 flex items-center justify-between text-xs text-slate-400">
          <div>
            Equip up to 8 pieces of gear across all slots. Set bonuses automatically activate when 2 or 4 matching pieces are equipped.
          </div>
          <button
            onClick={onClose}
            className="px-5 py-2 bg-slate-800 hover:bg-slate-700 text-slate-200 font-bold rounded-lg transition"
          >
            Done
          </button>
        </div>

      </div>
    </div>
  );
};
