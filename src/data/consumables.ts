import { ConsumableDefinition, ConsumableId } from '../types/game';

export const CONSUMABLES_DATA: Record<ConsumableId, ConsumableDefinition> = {
  ether_potion: {
    id: 'ether_potion',
    name: 'Ether Potion',
    rarity: 'common',
    icon: '🧪',
    description: 'Instantly transmutes raw ether into 350 match Gold.',
    cooldown: 20,
    costSilver: 120,
    effectType: 'instant_gold',
    value: 350
  },
  vitality_flask: {
    id: 'vitality_flask',
    name: 'Vitality Flask',
    rarity: 'common',
    icon: '💖',
    description: 'Restores 45% of maximum HP to your active battlefield Commander.',
    cooldown: 25,
    costSilver: 150,
    effectType: 'heal_hero',
    value: 45
  },
  arcane_elixir: {
    id: 'arcane_elixir',
    name: 'Arcane Elixir',
    rarity: 'rare',
    icon: '✨',
    description: 'Overcharges the leylines, granting all Magic and Mage towers +35% damage for 15s.',
    cooldown: 40,
    costSilver: 300,
    effectType: 'buff_magic',
    duration: 15,
    value: 35
  },
  war_draught: {
    id: 'war_draught',
    name: 'War Draught',
    rarity: 'rare',
    icon: '⚔️',
    description: 'Inspires bloodlust, granting all Physical/Barracks towers +40% attack speed for 15s.',
    cooldown: 40,
    costSilver: 300,
    effectType: 'buff_physical',
    duration: 15,
    value: 40
  },
  frost_scroll: {
    id: 'frost_scroll',
    name: 'Frost Scroll',
    rarity: 'rare',
    icon: '❄️',
    description: 'Unleashes an ancient blizzard, slowing all creeps on screen by 65% for 8s.',
    cooldown: 35,
    costSilver: 350,
    effectType: 'aoe_slow',
    duration: 8,
    value: 65
  },
  thunder_scroll: {
    id: 'thunder_scroll',
    name: 'Thunder Scroll',
    rarity: 'epic',
    icon: '⚡',
    description: 'Summons violent celestial lightning bolts striking all enemies on the battlefield for 450 True damage.',
    cooldown: 50,
    costSilver: 600,
    effectType: 'aoe_lightning',
    value: 450
  },
  guardian_seal: {
    id: 'guardian_seal',
    name: 'Guardian Seal',
    rarity: 'epic',
    icon: '🛡️',
    description: 'Fortifies the castle gate with an ethereal barrier absorbing up to 15 leaks.',
    cooldown: 60,
    costSilver: 650,
    effectType: 'castle_shield',
    value: 15
  },
  repair_kit: {
    id: 'repair_kit',
    name: 'Bastion Repair Kit',
    rarity: 'common',
    icon: '🔨',
    description: 'Quickly mends damaged fortifications, restoring 20 castle lives.',
    cooldown: 30,
    costSilver: 200,
    effectType: 'instant_gold',
    value: 20
  },
  tower_catalyst: {
    id: 'tower_catalyst',
    name: 'Tower Catalyst',
    rarity: 'epic',
    icon: '🔮',
    description: 'Overclocks all towers in range, granting +50% range and 100% critical strike chance for 12s.',
    cooldown: 45,
    costSilver: 700,
    effectType: 'overclock_tower',
    duration: 12,
    value: 50
  },
  scout_compass: {
    id: 'scout_compass',
    name: "Scout's Compass",
    rarity: 'rare',
    icon: '🧭',
    description: 'Detects hidden footsteps, revealing all Camo and Stealth creeps across the map for 25s.',
    cooldown: 30,
    costSilver: 250,
    effectType: 'reveal_stealth',
    duration: 25,
    value: 100
  },
  phoenix_feather: {
    id: 'phoenix_feather',
    name: 'Phoenix Feather',
    rarity: 'legendary',
    icon: '🪶',
    description: 'Immediately revives your fallen Commander with full HP and resets all active cooldowns.',
    cooldown: 90,
    costSilver: 1200,
    effectType: 'revive_hero',
    value: 100
  },
  rift_compass: {
    id: 'rift_compass',
    name: 'Rift Compass',
    rarity: 'epic',
    icon: '🌀',
    description: 'Warps your Commander instantly to target location and emits a concussive shockwave.',
    cooldown: 30,
    costSilver: 500,
    effectType: 'buff_physical',
    value: 250
  },
  boss_bane_sigil: {
    id: 'boss_bane_sigil',
    name: 'Boss Bane Sigil',
    rarity: 'legendary',
    icon: '☠️',
    description: 'Binds the current Boss with ancient chains, reducing armor by 50% and amplifying damage taken by 40% for 15s.',
    cooldown: 75,
    costSilver: 1500,
    effectType: 'boss_debuff',
    duration: 15,
    value: 40
  },
  fortune_charm: {
    id: 'fortune_charm',
    name: 'Fortune Charm',
    rarity: 'rare',
    icon: '🪙',
    description: 'Bestows a blessing of prosperity, increasing gold earned from defeated enemies by +50% for 30s.',
    cooldown: 60,
    costSilver: 400,
    effectType: 'bonus_loot',
    duration: 30,
    value: 50
  }
};
