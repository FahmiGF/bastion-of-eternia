import React, { useState } from 'react';
import { useGame } from '../../context/GameContext';
import {
  CRAFTING_MATERIALS_DATA,
  CRAFTING_RECIPES_DATA,
  HERO_EQUIPMENT_DATA,
  CraftingMaterial,
} from '../../data/crafting';
import { CONSUMABLES_DATA } from '../../data/consumables';
import { CraftingStation, CraftingRecipe, EquipmentSlot } from '../../types/game';
import {
  X,
  Hammer,
  FlaskConical,
  Scroll,
  Sparkles,
  Coins,
  Shield,
  CheckCircle2,
  AlertCircle,
} from 'lucide-react';
import { sound } from '../../audio/SoundEngine';
import confetti from 'canvas-confetti';

interface CraftingModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const CraftingModal: React.FC<CraftingModalProps> = ({ isOpen, onClose }) => {
  const { profile, addSilver } = useGame();
  const [activeStation, setActiveStation] = useState<CraftingStation>('blacksmith');
  const [statusFeedback, setStatusFeedback] = useState<string | null>(null);

  if (!isOpen) return null;

  // Initialize crafting materials if not present on profile
  profile.craftingMaterials = profile.craftingMaterials || {
    iron_ore: 25,
    ether_dust: 20,
    dragon_scale: 8,
    void_crystal: 5,
    sunstone: 4,
    phoenix_feather: 2,
  };

  profile.consumables = profile.consumables || {
    ether_potion: 5,
    vitality_flask: 5,
    frost_scroll: 3,
    thunder_scroll: 2,
    guardian_seal: 2,
    repair_kit: 3,
  };

  profile.equippedHeroEquipment = profile.equippedHeroEquipment || {
    weapon: 'weapon_titan_claymore',
    armor: 'armor_bastion_plate',
  };

  const stationRecipes = CRAFTING_RECIPES_DATA.filter((r) => r.station === activeStation);
  const materialsList = Object.values(CRAFTING_MATERIALS_DATA);

  const stations: { id: CraftingStation; name: string; icon: string }[] = [
    { id: 'blacksmith', name: 'Royal Blacksmith', icon: '⚒️' },
    { id: 'alchemy', name: 'Gilded Atelier', icon: '⚗️' },
    { id: 'rune_workshop', name: 'Runic Scriptorium', icon: '📜' },
    { id: 'relic_forge', name: 'Mythic Relic Forge', icon: '⚜️' },
  ];

  const handleCraft = (recipe: CraftingRecipe) => {
    // 1. Check silver
    if (profile.currencies.silver < recipe.costSilver) {
      sound.playWaveHorn();
      setStatusFeedback(`❌ Insufficient Silver! Need ${recipe.costSilver} Silver.`);
      return;
    }

    // 2. Check ingredients
    const mats = profile.craftingMaterials || {};
    for (const [matId, needed] of Object.entries(recipe.ingredients)) {
      const owned = mats[matId] || 0;
      if (owned < needed) {
        sound.playWaveHorn();
        const matDef = CRAFTING_MATERIALS_DATA[matId];
        setStatusFeedback(`❌ Missing material: ${needed}x ${matDef ? matDef.name : matId}.`);
        return;
      }
    }

    // 3. Deduct materials & Silver
    addSilver(-recipe.costSilver);
    for (const [matId, needed] of Object.entries(recipe.ingredients)) {
      mats[matId] -= needed;
    }

    // 4. Grant outcome
    if (recipe.resultType === 'equipment') {
      const equip = HERO_EQUIPMENT_DATA[recipe.resultId];
      if (equip) {
        profile.equipmentInventory = profile.equipmentInventory || [];
        profile.equipmentInventory.push(equip);
        // Automatically equip if slot empty
        if (!profile.equippedHeroEquipment![equip.slot]) {
          profile.equippedHeroEquipment![equip.slot] = equip.id;
        }
      }
    } else if (recipe.resultType === 'consumable') {
      profile.consumables![recipe.resultId] = (profile.consumables![recipe.resultId] || 0) + 1;
    }

    sound.playMagic();
    confetti({ particleCount: 50, spread: 70, origin: { y: 0.6 } });
    setStatusFeedback(`🎉 Successfully forged ${recipe.name}!`);
  };

  const equipmentSlots: { slot: EquipmentSlot; name: string; icon: string }[] = [
    { slot: 'weapon', name: 'Weapon', icon: '🗡️' },
    { slot: 'armor', name: 'Armor', icon: '🛡️' },
    { slot: 'helmet', name: 'Helmet', icon: '⛑️' },
    { slot: 'amulet', name: 'Amulet', icon: '📿' },
    { slot: 'ring', name: 'Ring', icon: '💍' },
    { slot: 'artifact', name: 'Artifact', icon: '⚜️' },
  ];

  return (
    <div className="fixed inset-0 z-50 bg-black/85 backdrop-blur-md flex items-center justify-center p-4">
      <div className="w-full max-w-5xl bg-slate-900 border-2 border-amber-600/70 rounded-3xl p-6 shadow-2xl flex flex-col gap-4 max-h-[90vh] overflow-hidden text-slate-100 animate-fadeIn">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-slate-800 pb-3">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-2xl bg-amber-950 border border-amber-500 flex items-center justify-center text-2xl shadow-lg">
              ⚒️
            </div>
            <div>
              <h2 className="text-xl font-black font-fantasy text-amber-400 flex items-center gap-2">
                ROYAL FORGE & ATELIER
              </h2>
              <p className="text-xs text-slate-400">
                Craft Hero Equipment, Battle Supplies, and Refine Leyline Materials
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

        {/* Feedback alert */}
        {statusFeedback && (
          <div className="p-3 bg-slate-950 border border-amber-500/40 rounded-xl text-xs font-bold text-amber-300 flex items-center justify-between">
            <span>{statusFeedback}</span>
            <button
              onClick={() => setStatusFeedback(null)}
              className="text-[10px] text-slate-500 hover:text-white underline ml-2"
            >
              Dismiss
            </button>
          </div>
        )}

        {/* Material Stock Summary Bar */}
        <div className="bg-slate-950/80 border border-slate-800 p-3 rounded-2xl flex flex-wrap items-center justify-between gap-2 shadow-inner">
          <span className="text-[10px] font-black uppercase text-slate-400">Materials Vault:</span>
          <div className="flex flex-wrap items-center gap-2">
            {materialsList.map((m) => {
              const count = (profile.craftingMaterials && profile.craftingMaterials[m.id]) || 0;
              return (
                <div
                  key={m.id}
                  className="flex items-center gap-1.5 bg-slate-900 border border-slate-800 px-2.5 py-1 rounded-xl text-xs font-bold shadow-sm"
                  title={`${m.name}: ${m.description}`}
                >
                  <span>{m.icon}</span>
                  <span className="text-slate-300">{m.name.split(' ')[0]}</span>
                  <span className="text-amber-400 font-mono font-black">x{count}</span>
                </div>
              );
            })}
          </div>
        </div>

        {/* Station Tabs */}
        <div className="flex items-center gap-2 border-b border-slate-800 pb-2">
          {stations.map((s) => (
            <button
              key={s.id}
              onClick={() => {
                setActiveStation(s.id);
                sound.playCoin();
              }}
              className={`px-4 py-2 rounded-xl text-xs font-black flex items-center gap-2 transition-all cursor-pointer ${
                activeStation === s.id
                  ? 'bg-amber-500 text-slate-950 shadow-lg scale-105'
                  : 'bg-slate-800/80 hover:bg-slate-700 text-slate-300'
              }`}
            >
              <span>{s.icon}</span>
              <span>{s.name}</span>
            </button>
          ))}
        </div>

        {/* Main Content: Recipes & Commander Equipment Slots */}
        <div className="flex-1 flex flex-col md:flex-row gap-4 overflow-hidden">
          {/* Recipes Grid */}
          <div className="flex-1 overflow-y-auto space-y-3 pr-1">
            {stationRecipes.map((recipe) => {
              const canAffordSilver = profile.currencies.silver >= recipe.costSilver;
              const hasAllMaterials = Object.entries(recipe.ingredients).every(
                ([matId, needed]) => (profile.craftingMaterials?.[matId] || 0) >= needed
              );
              const canCraft = canAffordSilver && hasAllMaterials;

              return (
                <div
                  key={recipe.id}
                  className="p-4 bg-slate-950/70 border border-slate-800 rounded-2xl flex flex-col md:flex-row items-start md:items-center justify-between gap-4 shadow-lg hover:border-amber-600/40 transition"
                >
                  <div className="flex items-start gap-3">
                    <div className="w-12 h-12 rounded-2xl bg-slate-900 border border-slate-800 flex items-center justify-center text-2xl flex-shrink-0">
                      {recipe.icon}
                    </div>
                    <div>
                      <h4 className="text-sm font-black text-slate-100 flex items-center gap-2">
                        {recipe.name}
                        <span className="text-[10px] uppercase font-bold px-2 py-0.5 rounded bg-slate-900 border border-slate-800 text-slate-400">
                          {recipe.resultType}
                        </span>
                      </h4>
                      <p className="text-xs text-slate-400 mt-0.5 max-w-md">{recipe.description}</p>

                      {/* Ingredient list */}
                      <div className="flex flex-wrap items-center gap-2 mt-2">
                        {Object.entries(recipe.ingredients).map(([matId, count]) => {
                          const matDef = CRAFTING_MATERIALS_DATA[matId];
                          const owned = profile.craftingMaterials?.[matId] || 0;
                          const hasEnough = owned >= count;
                          return (
                            <span
                              key={matId}
                              className={`text-[10px] font-bold px-2 py-0.5 rounded flex items-center gap-1 border ${
                                hasEnough
                                  ? 'bg-slate-900 text-slate-300 border-slate-800'
                                  : 'bg-red-950/40 text-red-400 border-red-800'
                              }`}
                            >
                              <span>{matDef?.icon || '📦'}</span>
                              <span>{matDef?.name.split(' ')[0] || matId}:</span>
                              <span>
                                {owned}/{count}
                              </span>
                            </span>
                          );
                        })}
                      </div>
                    </div>
                  </div>

                  {/* Craft Action Box */}
                  <div className="flex flex-col items-end gap-1.5 flex-shrink-0 self-stretch md:self-auto justify-center">
                    <span className="text-xs font-black text-amber-400 flex items-center gap-1">
                      <Coins className="w-3.5 h-3.5 text-amber-400" /> {recipe.costSilver} Silver
                    </span>

                    <button
                      onClick={() => handleCraft(recipe)}
                      disabled={!canCraft}
                      className="w-full md:w-auto px-5 py-2 rounded-xl bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 hover:to-amber-500 disabled:opacity-40 text-slate-950 font-black text-xs shadow-lg transition-transform active:scale-95 cursor-pointer"
                    >
                      {canCraft ? 'Craft Item' : 'Materials Missing'}
                    </button>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Right Column: Commander Equipment Slots (6 Slots) */}
          <div className="w-full md:w-72 bg-slate-950 border border-slate-800 rounded-2xl p-4 flex flex-col gap-3 shadow-xl">
            <span className="text-xs font-black uppercase text-amber-400 flex items-center gap-1.5 border-b border-slate-800 pb-2">
              <Shield className="w-4 h-4 text-amber-400" /> Commander Equipment
            </span>

            <div className="grid grid-cols-2 gap-2 flex-1 overflow-y-auto">
              {equipmentSlots.map((slotInfo) => {
                const equippedId = profile.equippedHeroEquipment?.[slotInfo.slot];
                const item = equippedId ? HERO_EQUIPMENT_DATA[equippedId] : null;

                return (
                  <div
                    key={slotInfo.slot}
                    className="p-2.5 rounded-xl bg-slate-900 border border-slate-800 flex flex-col items-center justify-center text-center gap-1"
                  >
                    <span className="text-2xl">{item ? item.icon : slotInfo.icon}</span>
                    <span className="text-[10px] font-bold text-slate-400 uppercase">{slotInfo.name}</span>
                    <span className="text-[11px] font-black text-slate-200 truncate w-full">
                      {item ? item.name.split(' ')[0] : 'Empty'}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="flex items-center justify-between border-t border-slate-800 pt-3">
          <span className="text-xs text-slate-500">
            Player Silver: <strong className="text-amber-400">{profile.currencies.silver}</strong>
          </span>
          <button
            onClick={onClose}
            className="px-5 py-2 bg-slate-800 hover:bg-slate-700 text-slate-200 rounded-xl text-xs font-bold transition cursor-pointer"
          >
            Close Workshop
          </button>
        </div>
      </div>
    </div>
  );
};
