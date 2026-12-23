import { CraftingRecipe, HeroEquipmentItem } from '../types/game';

export interface CraftingMaterial {
  id: string;
  name: string;
  icon: string;
  rarity: 'Common' | 'Rare' | 'Epic' | 'Legendary';
  description: string;
}

export const CRAFTING_MATERIALS_DATA: Record<string, CraftingMaterial> = {
  iron_ore: {
    id: 'iron_ore',
    name: 'Bastion Iron Ore',
    icon: '🪨',
    rarity: 'Common',
    description: 'Smelted from the deep mines beneath Mount Eternia.'
  },
  ether_dust: {
    id: 'ether_dust',
    name: 'Refined Ether Dust',
    icon: '✨',
    rarity: 'Common',
    description: 'Gleaned from lingering spellbursts across magical leylines.'
  },
  dragon_scale: {
    id: 'dragon_scale',
    name: 'Crimson Dragon Scale',
    icon: '🐉',
    rarity: 'Rare',
    description: 'Impenetrable scale harvested from wyvern and dragon carcasses.'
  },
  void_crystal: {
    id: 'void_crystal',
    name: 'Void Resonator Crystal',
    icon: '🔮',
    rarity: 'Epic',
    description: 'Vibrates with dark antimatter from fallen nether rifts.'
  },
  sunstone: {
    id: 'sunstone',
    name: 'Sanctified Sunstone',
    icon: '☀️',
    rarity: 'Epic',
    description: 'Charged by solar prayers of the Dawn Priests.'
  },
  phoenix_feather: {
    id: 'phoenix_feather',
    name: 'Immortal Phoenix Feather',
    rarity: 'Legendary',
    icon: '🪶',
    description: 'Glows with perpetual warmth and rebirth magic.'
  }
};

export const HERO_EQUIPMENT_DATA: Record<string, HeroEquipmentItem> = {
  weapon_titan_claymore: {
    id: 'weapon_titan_claymore',
    name: 'Titan Slayer Claymore',
    slot: 'weapon',
    rarity: 'epic',
    icon: '🗡️',
    description: 'Forged from folded bastion steel, pulverizing armor with colossal swings.',
    statBoosts: {
      damage: 85,
      attackSpeed: 15,
      critChance: 12
    }
  },
  weapon_astral_bow: {
    id: 'weapon_astral_bow',
    name: 'Starlight Greatbow',
    slot: 'weapon',
    rarity: 'legendary',
    icon: '🏹',
    description: 'Strung with astral filament that never slacks or misses.',
    statBoosts: {
      damage: 120,
      range: 50,
      critChance: 25
    }
  },
  armor_bastion_plate: {
    id: 'armor_bastion_plate',
    name: 'Bastion Vanguard Plate',
    slot: 'armor',
    rarity: 'epic',
    icon: '🛡️',
    description: 'Heavy battle harness that absorbs shockwaves from demonic blows.',
    statBoosts: {
      hp: 850,
      armor: 40
    }
  },
  helmet_dawn_crest: {
    id: 'helmet_dawn_crest',
    name: 'Dawn Crest Greathelm',
    slot: 'helmet',
    rarity: 'rare',
    icon: '⛑️',
    description: 'Enchanted visor that protects the wearer from mental curses.',
    statBoosts: {
      hp: 350,
      range: 20
    }
  },
  amulet_astral_pendant: {
    id: 'amulet_astral_pendant',
    name: 'Amulet of Astral Accord',
    slot: 'amulet',
    rarity: 'epic',
    icon: '📿',
    description: 'Harmonizes your Commander with surrounding towers.',
    statBoosts: {
      damage: 40,
      moveSpeed: 25,
      range: 30
    }
  },
  ring_chronos_band: {
    id: 'ring_chronos_band',
    name: 'Chrono Weaver Band',
    slot: 'ring',
    rarity: 'legendary',
    icon: '💍',
    description: 'Bends time around the wearer to hasten recovery and agility.',
    statBoosts: {
      attackSpeed: 30,
      moveSpeed: 35,
      critChance: 15
    }
  },
  artifact_eternia_emblem: {
    id: 'artifact_eternia_emblem',
    name: 'Eternia Sovereign Insignia',
    slot: 'artifact',
    rarity: 'legendary',
    icon: '⚜️',
    description: 'The ancient seal of kingship, radiating aura power to all battlefield allies.',
    statBoosts: {
      damage: 60,
      hp: 500,
      armor: 25,
      range: 40,
      moveSpeed: 20
    }
  }
};

export const CRAFTING_RECIPES_DATA: CraftingRecipe[] = [
  // 1. Blacksmith
  {
    id: 'craft_titan_claymore',
    station: 'blacksmith',
    name: 'Titan Slayer Claymore',
    resultId: 'weapon_titan_claymore',
    resultType: 'equipment',
    description: 'Heavy two-handed broadsword granting huge damage bonus to your active commander.',
    icon: '🗡️',
    ingredients: { iron_ore: 12, dragon_scale: 4 },
    costSilver: 1500
  },
  {
    id: 'craft_bastion_plate',
    station: 'blacksmith',
    name: 'Bastion Vanguard Plate',
    resultId: 'armor_bastion_plate',
    resultType: 'equipment',
    description: 'Forged plate armor providing massive HP and armor fortification.',
    icon: '🛡️',
    ingredients: { iron_ore: 15, dragon_scale: 3 },
    costSilver: 1600
  },
  {
    id: 'craft_repair_kit',
    station: 'blacksmith',
    name: 'Bastion Repair Kit',
    resultId: 'repair_kit',
    resultType: 'consumable',
    description: 'Restores 20 castle lives when deployed in match.',
    icon: '🔨',
    ingredients: { iron_ore: 4 },
    costSilver: 150
  },

  // 2. Alchemy
  {
    id: 'craft_ether_potion',
    station: 'alchemy',
    name: 'Ether Potion',
    resultId: 'ether_potion',
    resultType: 'consumable',
    description: 'Distill raw ether into 350 match Gold.',
    icon: '🧪',
    ingredients: { ether_dust: 5 },
    costSilver: 100
  },
  {
    id: 'craft_vitality_flask',
    station: 'alchemy',
    name: 'Vitality Flask',
    resultId: 'vitality_flask',
    resultType: 'consumable',
    description: 'Restores 45% max HP to Commander.',
    icon: '💖',
    ingredients: { ether_dust: 4, sunstone: 1 },
    costSilver: 120
  },
  {
    id: 'craft_arcane_elixir',
    station: 'alchemy',
    name: 'Arcane Elixir',
    resultId: 'arcane_elixir',
    resultType: 'consumable',
    description: 'Grants +35% magic tower damage for 15 seconds.',
    icon: '✨',
    ingredients: { ether_dust: 8, void_crystal: 1 },
    costSilver: 250
  },

  // 3. Rune Workshop
  {
    id: 'craft_frost_scroll',
    station: 'rune_workshop',
    name: 'Frost Scroll',
    resultId: 'frost_scroll',
    resultType: 'consumable',
    description: 'Slows all creeps on screen by 65% for 8s.',
    icon: '❄️',
    ingredients: { ether_dust: 6, iron_ore: 2 },
    costSilver: 280
  },
  {
    id: 'craft_thunder_scroll',
    station: 'rune_workshop',
    name: 'Thunder Scroll',
    resultId: 'thunder_scroll',
    resultType: 'consumable',
    description: 'Calls celestial lightning strikes dealing 450 True damage across the map.',
    icon: '⚡',
    ingredients: { ether_dust: 10, void_crystal: 2 },
    costSilver: 500
  },
  {
    id: 'craft_chronos_band',
    station: 'rune_workshop',
    name: 'Chrono Weaver Band',
    resultId: 'ring_chronos_band',
    resultType: 'equipment',
    description: 'Bends time around the Commander to elevate attack and movement speed.',
    icon: '💍',
    ingredients: { void_crystal: 4, ether_dust: 15 },
    costSilver: 3000
  },

  // 4. Relic Forge
  {
    id: 'craft_eternia_emblem',
    station: 'relic_forge',
    name: 'Eternia Sovereign Insignia',
    resultId: 'artifact_eternia_emblem',
    resultType: 'equipment',
    description: 'Legendary royal crest granting comprehensive stats boosts to your Commander.',
    icon: '⚜️',
    ingredients: { sunstone: 3, phoenix_feather: 1, dragon_scale: 5 },
    costSilver: 5000
  },
  {
    id: 'craft_astral_bow',
    station: 'relic_forge',
    name: 'Starlight Greatbow',
    resultId: 'weapon_astral_bow',
    resultType: 'equipment',
    description: 'Legendary archer bow granting tremendous attack range and critical strikes.',
    icon: '🏹',
    ingredients: { void_crystal: 3, sunstone: 2, phoenix_feather: 1 },
    costSilver: 4500
  }
];
