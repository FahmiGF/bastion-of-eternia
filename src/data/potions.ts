import { BattlePotion } from '../types/game';

export const BATTLE_POTIONS_DATA: Record<string, BattlePotion> = {
  // ==========================================
  // 1. PLAYER CONSUMABLES (10)
  // ==========================================
  greater_vitality: {
    id: 'greater_vitality',
    name: 'Greater Vitality Flask',
    type: 'consumable',
    target: 'player',
    rarity: 'rare',
    icon: '🧪❤️',
    description: 'Instantly restores 10 Castle Lives and fortifies castle gates with a 500 HP barrier.',
    duration: 0,
    costSilver: 200,
    costTokens: 15,
    effectType: 'restore_lives'
  },

  arcane_elixir: {
    id: 'arcane_elixir',
    name: 'Arcane Elixir',
    type: 'consumable',
    target: 'player',
    rarity: 'epic',
    icon: '🧪🔮',
    description: 'Amplifies all tower spell and active ability damage by +50% for 15 seconds.',
    duration: 15,
    costSilver: 300,
    costTokens: 25,
    effectType: 'spell_damage_boost'
  },

  fortune_draught: {
    id: 'fortune_draught',
    name: 'Fortune Draught',
    type: 'consumable',
    target: 'player',
    rarity: 'rare',
    icon: '🧪💰',
    description: 'Doubles all gold dropped by defeated creeps for the next 20 seconds.',
    duration: 20,
    costSilver: 250,
    costTokens: 20,
    effectType: 'double_gold'
  },

  swiftbrew: {
    id: 'swiftbrew',
    name: 'Swiftbrew Tonic',
    type: 'consumable',
    target: 'player',
    rarity: 'common',
    icon: '🧪⚡',
    description: 'Surges adrenaline into all defensive towers, granting +35% attack speed for 15 seconds.',
    duration: 15,
    costSilver: 150,
    costTokens: 10,
    effectType: 'tower_haste'
  },

  guardian_tonic: {
    id: 'guardian_tonic',
    name: 'Guardian Tonic',
    type: 'consumable',
    target: 'player',
    rarity: 'epic',
    icon: '🧪🛡️',
    description: 'Provides 40% damage reduction to all defenders and triggers a concussive shockwave pushing creeps back.',
    duration: 12,
    costSilver: 350,
    costTokens: 30,
    effectType: 'guardian_shield'
  },

  clarity_potion: {
    id: 'clarity_potion',
    name: 'Clarity Potion',
    type: 'consumable',
    target: 'player',
    rarity: 'rare',
    icon: '🧪✨',
    description: 'Instantly resets all active ability cooldowns for every tower and hero currently on the field.',
    duration: 0,
    costSilver: 280,
    costTokens: 20,
    effectType: 'reset_cooldowns'
  },

  phoenix_elixir: {
    id: 'phoenix_elixir',
    name: 'Phoenix Elixir',
    type: 'consumable',
    target: 'player',
    rarity: 'mythic',
    icon: '🧪🔥',
    description: 'If the castle would fall to 0 lives, auto-resurrects with 10 lives and incinerates all creeps on map.',
    duration: 180,
    costSilver: 800,
    costTokens: 60,
    effectType: 'phoenix_revive'
  },

  mana_surge: {
    id: 'mana_surge',
    name: 'Mana Surge Concoction',
    type: 'consumable',
    target: 'player',
    rarity: 'rare',
    icon: '🧪💧',
    description: 'Grants 500 instant in-match gold and increases hero damage by +25% for 20s.',
    duration: 20,
    costSilver: 220,
    costTokens: 15,
    effectType: 'instant_gold_and_hero'
  },

  explorers_brew: {
    id: 'explorers_brew',
    name: "Explorer's Brew",
    type: 'consumable',
    target: 'player',
    rarity: 'rare',
    icon: '🧪🗺️',
    description: 'Doubles crafting material and secret relic drop rates for the current match.',
    duration: 300,
    costSilver: 260,
    costTokens: 20,
    effectType: 'double_loot_drops'
  },

  battle_focus: {
    id: 'battle_focus',
    name: 'Battle Focus Draught',
    type: 'consumable',
    target: 'player',
    rarity: 'legendary',
    icon: '🧪🎯',
    description: 'Sharpens senses: all tower attacks become guaranteed critical hits (2x damage) for 12 seconds.',
    duration: 12,
    costSilver: 450,
    costTokens: 35,
    effectType: 'guaranteed_crits'
  },

  // ==========================================
  // 2. TOWER-SPECIFIC CATALYST POTIONS (10)
  // ==========================================
  infernal_catalyst: {
    id: 'infernal_catalyst',
    name: 'Infernal Catalyst',
    type: 'catalyst',
    target: 'tower',
    rarity: 'epic',
    icon: '🍶🔥',
    description: 'Imbues chosen tower attacks with Hellfire Burn, ticking for 25% max HP burn over 4s.',
    duration: 25,
    costSilver: 300,
    costTokens: 25,
    effectType: 'hellfire_burn',
    statBuffs: { damage: 25 }
  },

  glacial_extract: {
    id: 'glacial_extract',
    name: 'Glacial Extract',
    type: 'catalyst',
    target: 'tower',
    rarity: 'rare',
    icon: '🍶❄️',
    description: 'Imbues tower with Permafrost, slowing creeps by 50% and freezing them solid every 4th hit.',
    duration: 25,
    costSilver: 250,
    costTokens: 20,
    effectType: 'permafrost_slow',
    statBuffs: { slowEffect: { multiplier: 0.5, duration: 3.0 } }
  },

  storm_essence: {
    id: 'storm_essence',
    name: 'Storm Essence',
    type: 'catalyst',
    target: 'tower',
    rarity: 'rare',
    icon: '🍶⚡',
    description: 'Tower attacks trigger high-voltage Chain Lightning jumping between 6 targets on hit.',
    duration: 25,
    costSilver: 260,
    costTokens: 20,
    effectType: 'chain_lightning',
    statBuffs: { chainCount: 6 }
  },

  astral_infusion: {
    id: 'astral_infusion',
    name: 'Astral Infusion',
    type: 'catalyst',
    target: 'tower',
    rarity: 'legendary',
    icon: '🍶✨',
    description: 'Transforms tower projectiles into true cosmic rays that pierce through all physical armor and barriers.',
    duration: 20,
    costSilver: 400,
    costTokens: 30,
    effectType: 'true_pierce',
    statBuffs: { pierce: 8, damage: 30 }
  },

  void_catalyst: {
    id: 'void_catalyst',
    name: 'Void Catalyst',
    type: 'catalyst',
    target: 'tower',
    rarity: 'legendary',
    icon: '🍶🕳️',
    description: 'Imbues tower attacks with Event Horizon, instantly disintegrating non-boss creeps under 15% HP.',
    duration: 20,
    costSilver: 450,
    costTokens: 35,
    effectType: 'execute_low_hp',
    statBuffs: { damage: 40 }
  },

  verdant_sap: {
    id: 'verdant_sap',
    name: 'Verdant Sap Elixir',
    type: 'catalyst',
    target: 'tower',
    rarity: 'rare',
    icon: '🍶🌿',
    description: 'Imbues tower with Life Drain: restores 2 Castle Lives for every 50 creeps struck by this tower.',
    duration: 30,
    costSilver: 240,
    costTokens: 20,
    effectType: 'life_leech'
  },

  ironheart_tonic: {
    id: 'ironheart_tonic',
    name: 'Ironheart Tonic',
    type: 'catalyst',
    target: 'tower',
    rarity: 'epic',
    icon: '🍶🛡️',
    description: 'Boosts tower physical damage by +50% and doubles projectile pierce for 25s.',
    duration: 25,
    costSilver: 320,
    costTokens: 25,
    effectType: 'heavy_physical',
    statBuffs: { damage: 35, pierce: 6 }
  },

  spirit_nectar: {
    id: 'spirit_nectar',
    name: 'Spirit Nectar',
    type: 'catalyst',
    target: 'tower',
    rarity: 'rare',
    icon: '🍶👻',
    description: 'Tower attacks split into 2 additional homing spirit wisps seeking out the lowest HP creeps.',
    duration: 25,
    costSilver: 260,
    costTokens: 20,
    effectType: 'homing_wisps',
    statBuffs: { attackSpeed: 0.3 }
  },

  dragons_blood: {
    id: 'dragons_blood',
    name: "Dragon's Blood Catalyst",
    type: 'catalyst',
    target: 'tower',
    rarity: 'legendary',
    icon: '🍶🐉',
    description: 'Doubles the explosive splash radius (+100%) and converts damage to draconic hellfire.',
    duration: 25,
    costSilver: 420,
    costTokens: 35,
    effectType: 'double_splash',
    statBuffs: { splashRadius: 40, damage: 30 }
  },

  chrono_essence: {
    id: 'chrono_essence',
    name: 'Chrono Essence',
    type: 'catalyst',
    target: 'tower',
    rarity: 'mythic',
    icon: '🍶⏳',
    description: 'Every attack fired by the tower duplicates itself 1 second in the past, effectively doubling DPS.',
    duration: 20,
    costSilver: 600,
    costTokens: 50,
    effectType: 'temporal_echo',
    statBuffs: { attackSpeed: 0.8, damage: 50 }
  }
};
