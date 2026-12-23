/**
 * BASTION OF ETERNIA — MASTERPLAN EXPANSION VII
 * Deployable Hero Equipment System (8 Slots) & Centralized Stat Engine
 * Slots: Weapon, Helmet, Armor, Gloves, Boots, Amulet, Ring, Relic
 */

import { HeroEquipmentItemV7, HeroEquipmentSet, HeroEquipmentSlotV7, HeroDefinition } from '../types/game';
import { getHeroLevel100Milestone } from './expansion7Heroes';

export const HERO_EQUIPMENT_SETS: Record<string, HeroEquipmentSet> = {
  dragon_might: {
    key: 'dragon_might',
    name: 'Draconic Might Regalia',
    description: 'Forged in dragonfire from the volcanic heart of the Dragon Throne.',
    twoPieceBonus: 'Dragon Roar: +25% Hero Attack Damage and +15% Fire Damage.',
    fourPieceBonus: 'Ancient Wyrmheart: +40% Boss Damage and periodically calls a mini fire drake companion.',
    statBonusTwoPiece: { damageMultiplier: 1.25 },
    statBonusFourPiece: { damageMultiplier: 1.40, critChance: 0.15 }
  },
  primal_grove: {
    key: 'primal_grove',
    name: 'Primal Grove Vestments',
    description: 'Woven from eternal vines and blessed by the Worldtree.',
    twoPieceBonus: 'Verdant Blessing: +35% Max HP and 25 HP/s health regeneration.',
    fourPieceBonus: 'Living Roots: Spawns grasping brambles entangling creeps within 150px for 2.5s.',
    statBonusTwoPiece: { hpMultiplier: 1.35 },
    statBonusFourPiece: { damageReduction: 0.20, hpMultiplier: 1.20 }
  },
  tempest_union: {
    key: 'tempest_union',
    name: 'Tempest Sovereign Raiment',
    description: 'Charged with permanent galvanic currents from the Shattered Heavens.',
    twoPieceBonus: 'Static Surge: +25% Attack Speed and +20% Movement Speed.',
    fourPieceBonus: 'Overload Discharge: Basic strikes chain lightning to 3 adjacent enemies for 500 damage.',
    statBonusTwoPiece: { attackSpeedMultiplier: 1.25 },
    statBonusFourPiece: { cooldownReduction: 0.25, attackSpeedMultiplier: 1.15 }
  },
  ironclad_citadel: {
    key: 'ironclad_citadel',
    name: 'Ironclad War Bastion',
    description: 'Pneumatic steam-forged dwarf plating capable of deflecting siege barrages.',
    twoPieceBonus: 'Adamantine Bulwark: +30% Damage Reduction and knockback immunity.',
    fourPieceBonus: 'Kinetic Barrier: Generates a 2,500 HP damage shield every 15 seconds.',
    statBonusTwoPiece: { hpMultiplier: 1.25 },
    statBonusFourPiece: { damageReduction: 0.30 }
  },
  celestial_radiance: {
    key: 'celestial_radiance',
    name: 'Celestial Archon Shroud',
    description: 'Infused with starlight essence from the Selunite Spires and Solar Citadel.',
    twoPieceBonus: 'Astral Grace: +30% Holy Damage and +20% Cooldown Reduction.',
    fourPieceBonus: 'Second Dawn: On taking lethal damage, revives with 50% HP and blinds the lane for 4s.',
    statBonusTwoPiece: { damageMultiplier: 1.30 },
    statBonusFourPiece: { cooldownReduction: 0.20, critChance: 0.20 }
  },
  void_singularity: {
    key: 'void_singularity',
    name: 'Void Sovereign Shroud',
    description: 'Crafted from condensed dark matter harvested at the Origin Realm boundary.',
    twoPieceBonus: 'Nether Stride: +20% Critical Strike Chance and +50% Critical Damage.',
    fourPieceBonus: 'Event Horizon: Slain elite creeps implode into singularity rifts dealing 1,500 true damage.',
    statBonusTwoPiece: { damageMultiplier: 1.20 },
    statBonusFourPiece: { critChance: 0.25 }
  }
};

export const HERO_EQUIPMENT_CATALOG: HeroEquipmentItemV7[] = [
  // --------------------------------------------------------------------------
  // WEAPONS
  // --------------------------------------------------------------------------
  {
    id: 'heq_dragon_blade',
    name: 'Wyrmtooth Greatsword',
    slot: 'weapon',
    rarity: 'legendary',
    icon: '🗡️',
    setKey: 'dragon_might',
    stats: { damage: 140, attackSpeed: 0.15, critChance: 0.12 },
    specialPerk: 'Attacks scorch targets for 80 burning damage over 3s.',
    lore: 'Carved from an ancient red dragon fang, glowing with volcanic embers.'
  },
  {
    id: 'heq_sylvan_staff',
    name: 'Staff of the Verdant Heart',
    slot: 'weapon',
    rarity: 'legendary',
    icon: '🪵',
    setKey: 'primal_grove',
    stats: { damage: 110, cooldownReduction: 0.20, maxHp: 400 },
    specialPerk: 'Every 4th attack blooms healing spores restoring 150 ally HP.',
    lore: 'Living wood intertwined with emerald crystals that sprout fresh leaves.'
  },
  {
    id: 'heq_storm_spear',
    name: 'Stormcaller Lance',
    slot: 'weapon',
    rarity: 'legendary',
    icon: '⚡',
    setKey: 'tempest_union',
    stats: { damage: 130, attackSpeed: 0.25, moveSpeed: 20 },
    specialPerk: 'Thrusts unleash high-voltage shocks chaining to 2 creeps.',
    lore: 'A galvanic tip that hums with supersonic electrical frequencies.'
  },
  {
    id: 'heq_iron_hammer',
    name: 'Dwarven Forge-Crusher',
    slot: 'weapon',
    rarity: 'legendary',
    icon: '🔨',
    setKey: 'ironclad_citadel',
    stats: { damage: 160, damageReduction: 0.10, critDamage: 0.30 },
    specialPerk: 'Smashes shred 30% enemy physical armor for 5 seconds.',
    lore: 'A massive iron hammer used to shape sovereign dreadnought cannons.'
  },
  {
    id: 'heq_celestial_bow',
    name: 'Sunfire Longbow',
    slot: 'weapon',
    rarity: 'mythic',
    icon: '🏹',
    setKey: 'celestial_radiance',
    stats: { damage: 175, attackSpeed: 0.20, critChance: 0.18 },
    specialPerk: 'Arrows pierce 3 consecutive creeps and reveal camo enemies.',
    lore: 'Gifted by the solar seraphs, firing arrows of concentrated solar flares.'
  },
  {
    id: 'heq_void_daggers',
    name: 'Twin Nether Daggers',
    slot: 'weapon',
    rarity: 'mythic',
    icon: '🔪',
    setKey: 'void_singularity',
    stats: { damage: 155, attackSpeed: 0.35, critChance: 0.22 },
    specialPerk: 'Critical strikes ignore 60% armor and cause void bleeds.',
    lore: 'Blades forged from dark starlight that pass directly through plate armor.'
  },

  // --------------------------------------------------------------------------
  // HELMETS
  // --------------------------------------------------------------------------
  {
    id: 'heq_dragon_helm',
    name: 'Dragonscale Visor',
    slot: 'helmet',
    rarity: 'epic',
    icon: '🪖',
    setKey: 'dragon_might',
    stats: { maxHp: 350, damage: 30, critChance: 0.05 },
    specialPerk: 'Grants +20% resistance to fire and splash hazards.',
    lore: 'Crafted from the crested horns of a volcanic drake.'
  },
  {
    id: 'heq_sylvan_circlet',
    name: 'Crown of Whispering Leaves',
    slot: 'helmet',
    rarity: 'epic',
    icon: '👑',
    setKey: 'primal_grove',
    stats: { maxHp: 400, cooldownReduction: 0.10, moveSpeed: 15 },
    specialPerk: 'Increases hero vision radius and detects creeping traps.',
    lore: 'Entwined silver boughs that chime when enemies draw near.'
  },
  {
    id: 'heq_storm_crown',
    name: 'Galvanic Diadem',
    slot: 'helmet',
    rarity: 'epic',
    icon: '⚡',
    setKey: 'tempest_union',
    stats: { maxHp: 320, attackSpeed: 0.12, damage: 35 },
    specialPerk: 'Static shocks retaliate against attacking ranged creeps.',
    lore: 'A pulsing circlet that channels upper-atmospheric lightning.'
  },
  {
    id: 'heq_iron_helm',
    name: 'Siege Bastion Barbute',
    slot: 'helmet',
    rarity: 'epic',
    icon: '🪖',
    setKey: 'ironclad_citadel',
    stats: { maxHp: 550, damageReduction: 0.12 },
    specialPerk: 'Prevents hero stun and disorientation effects.',
    lore: 'Heavy riveted steel that can withstand mortar fire.'
  },
  {
    id: 'heq_celestial_halo',
    name: 'Halo of the Seraphim',
    slot: 'helmet',
    rarity: 'legendary',
    icon: '😇',
    setKey: 'celestial_radiance',
    stats: { maxHp: 450, cooldownReduction: 0.15, damage: 45 },
    specialPerk: 'Emits a soothing aura healing allied heroes for 10 HP/s.',
    lore: 'A floating ring of golden light that blesses all nearby fighters.'
  },
  {
    id: 'heq_void_cowl',
    name: 'Shroud of Event Horizon',
    slot: 'helmet',
    rarity: 'legendary',
    icon: '👤',
    setKey: 'void_singularity',
    stats: { maxHp: 380, critChance: 0.10, damage: 55 },
    specialPerk: 'Grants stealth for 2s upon defeating an elite enemy.',
    lore: 'Conceals the wearer face behind an impenetrable vortex of black matter.'
  },

  // --------------------------------------------------------------------------
  // ARMOR
  // --------------------------------------------------------------------------
  {
    id: 'heq_dragon_cuirass',
    name: 'Brimstone Dragonscale Hauberk',
    slot: 'armor',
    rarity: 'legendary',
    icon: '🥋',
    setKey: 'dragon_might',
    stats: { maxHp: 800, damageReduction: 0.15, damage: 40 },
    specialPerk: 'Attacking units suffer 50 burning damage in melee range.',
    lore: 'Overlap scales of an ancient subterranean dragon wyrm.'
  },
  {
    id: 'heq_sylvan_vestment',
    name: 'Barkskin Tunic of the Worldtree',
    slot: 'armor',
    rarity: 'legendary',
    icon: '🦺',
    setKey: 'primal_grove',
    stats: { maxHp: 950, damageReduction: 0.12, cooldownReduction: 0.10 },
    specialPerk: 'Absorbs the first 500 damage taken every 20 seconds.',
    lore: 'Harvested from sacred ironwood barks that grow in hollow sanctuaries.'
  },
  {
    id: 'heq_storm_mail',
    name: 'Thunderbolt Chainmail',
    slot: 'armor',
    rarity: 'legendary',
    icon: '⛓️',
    setKey: 'tempest_union',
    stats: { maxHp: 750, attackSpeed: 0.15, damageReduction: 0.10 },
    specialPerk: 'Releases a static nova when taking physical strikes.',
    lore: 'Interlinked silver coils magnetized with infinite electrical charge.'
  },
  {
    id: 'heq_iron_plate',
    name: 'Juggernaut Bulwark Carapace',
    slot: 'armor',
    rarity: 'legendary',
    icon: '🛡️',
    setKey: 'ironclad_citadel',
    stats: { maxHp: 1200, damageReduction: 0.25 },
    specialPerk: 'Reduces boss damage taken by an additional 20%.',
    lore: 'Multi-layered titanium plates backed with steam-pressurized hydraulics.'
  },
  {
    id: 'heq_celestial_cuirass',
    name: 'Solar Paladin Breastplate',
    slot: 'armor',
    rarity: 'mythic',
    icon: '✨',
    setKey: 'celestial_radiance',
    stats: { maxHp: 900, damageReduction: 0.18, damage: 60 },
    specialPerk: 'Reflects 20% of incoming spell damage back at casting foes.',
    lore: 'Blessed in the Solar Cathedral at the zenith of the sun.'
  },
  {
    id: 'heq_void_vestment',
    name: 'Mantle of the Nether Void',
    slot: 'armor',
    rarity: 'mythic',
    icon: '🌌',
    setKey: 'void_singularity',
    stats: { maxHp: 700, damageReduction: 0.10, critDamage: 0.40 },
    specialPerk: 'Grants 25% evasion against enemy projectile volleys.',
    lore: 'Dissolves the wearer physical mass partially into the shadow realm.'
  },

  // --------------------------------------------------------------------------
  // GLOVES
  // --------------------------------------------------------------------------
  {
    id: 'heq_dragon_gauntlets',
    name: 'Wyrmclaw Gauntlets',
    slot: 'gloves',
    rarity: 'epic',
    icon: '🥊',
    setKey: 'dragon_might',
    stats: { damage: 45, attackSpeed: 0.10, critChance: 0.06 },
    specialPerk: 'Adds 10% fire splash damage to hero basic attacks.',
    lore: 'Tipped with obsidian claws that rend stone barricades.'
  },
  {
    id: 'heq_sylvan_grips',
    name: 'Brambleweave Wraps',
    slot: 'gloves',
    rarity: 'epic',
    icon: '🧤',
    setKey: 'primal_grove',
    stats: { maxHp: 250, attackSpeed: 0.12, cooldownReduction: 0.08 },
    specialPerk: 'Basic strikes apply a 15% slow for 2 seconds.',
    lore: 'Soft silk vines that tighten firmly around weapon hilts.'
  },

  // --------------------------------------------------------------------------
  // BOOTS
  // --------------------------------------------------------------------------
  {
    id: 'heq_dragon_greaves',
    name: 'Magma Stride Greaves',
    slot: 'boots',
    rarity: 'epic',
    icon: '👢',
    setKey: 'dragon_might',
    stats: { moveSpeed: 30, maxHp: 280, damage: 25 },
    specialPerk: 'Hero ignores terrain movement penalties across lava paths.',
    lore: 'Heavy volcanic boots that leave faint scorched footprints.'
  },
  {
    id: 'heq_sylvan_boots',
    name: 'Striders of the Forest Wind',
    slot: 'boots',
    rarity: 'epic',
    icon: '👞',
    setKey: 'primal_grove',
    stats: { moveSpeed: 45, maxHp: 200, cooldownReduction: 0.06 },
    specialPerk: 'Grants +25% move speed when out of combat for 4s.',
    lore: 'Lightweight deerhide boots that step without sound.'
  },

  // --------------------------------------------------------------------------
  // AMULETS
  // --------------------------------------------------------------------------
  {
    id: 'heq_dragon_amulet',
    name: 'Heart of the Drake Amulet',
    slot: 'amulet',
    rarity: 'legendary',
    icon: '📿',
    setKey: 'dragon_might',
    stats: { damage: 55, maxHp: 350, critDamage: 0.25 },
    specialPerk: 'Hero ultimate ability deals +25% bonus damage to bosses.',
    lore: 'A pulsing crimson gemstone glowing with draconic resonance.'
  },
  {
    id: 'heq_sylvan_pendant',
    name: 'Tears of Selunara Pendant',
    slot: 'amulet',
    rarity: 'legendary',
    icon: '🔮',
    setKey: 'primal_grove',
    stats: { cooldownReduction: 0.18, maxHp: 300, moveSpeed: 15 },
    specialPerk: 'Reduces all hero skill cooldowns by an additional 12%.',
    lore: 'Formed from solidified starlight shed by the Moon Sovereign.'
  },

  // --------------------------------------------------------------------------
  // RINGS
  // --------------------------------------------------------------------------
  {
    id: 'heq_dragon_ring',
    name: 'Band of the Wyrm Sovereign',
    slot: 'ring',
    rarity: 'epic',
    icon: '💍',
    setKey: 'dragon_might',
    stats: { damage: 40, critChance: 0.08, attackSpeed: 0.08 },
    specialPerk: 'Defeating an enemy grants +5% damage for 6s (stacks 5x).',
    lore: 'Engraved with ancient dragon runes of dominance.'
  },
  {
    id: 'heq_sylvan_ring',
    name: 'Emerald Blossom Signet',
    slot: 'ring',
    rarity: 'epic',
    icon: '💍',
    setKey: 'primal_grove',
    stats: { maxHp: 280, cooldownReduction: 0.10, moveSpeed: 12 },
    specialPerk: 'Regenerates 1.5% max HP every 3 seconds in combat.',
    lore: 'A perpetual blooming emerald bud that never withers.'
  },

  // --------------------------------------------------------------------------
  // RELICS
  // --------------------------------------------------------------------------
  {
    id: 'heq_dragon_relic',
    name: 'Relic of the Primordial Flame',
    slot: 'relic',
    rarity: 'mythic',
    icon: '🔥',
    setKey: 'dragon_might',
    stats: { damage: 80, maxHp: 500, critChance: 0.10, critDamage: 0.35 },
    specialPerk: 'Summons a firestorm on the hero path whenever ultimate is cast.',
    lore: 'A spark of the original flame that ignited the core of Eternia.'
  },
  {
    id: 'heq_sylvan_relic',
    name: 'Seed of the Origin Worldtree',
    slot: 'relic',
    rarity: 'mythic',
    icon: '🌱',
    setKey: 'primal_grove',
    stats: { maxHp: 700, cooldownReduction: 0.20, damageReduction: 0.12 },
    specialPerk: 'Revives nearby fallen player barricades once per encounter.',
    lore: 'The primeval seed containing the blueprint for all plant life.'
  }
];

// Helper to calculate active set bonuses for a collection of equipped items
export function calculateActiveHeroSetBonuses(equippedItemIds: string[]): {
  activeSets: { set: HeroEquipmentSet; count: number; twoPieceActive: boolean; fourPieceActive: boolean }[];
  statMultipliers: {
    damageMultiplier: number;
    hpMultiplier: number;
    attackSpeedMultiplier: number;
    cooldownReduction: number;
    critChance: number;
    damageReduction: number;
  };
} {
  const setCounts: Record<string, number> = {};

  equippedItemIds.forEach(id => {
    const item = HERO_EQUIPMENT_CATALOG.find(e => e.id === id);
    if (item && item.setKey) {
      setCounts[item.setKey] = (setCounts[item.setKey] || 0) + 1;
    }
  });

  const activeSets: { set: HeroEquipmentSet; count: number; twoPieceActive: boolean; fourPieceActive: boolean }[] = [];
  const statMultipliers = {
    damageMultiplier: 1.0,
    hpMultiplier: 1.0,
    attackSpeedMultiplier: 1.0,
    cooldownReduction: 0.0,
    critChance: 0.0,
    damageReduction: 0.0
  };

  Object.entries(setCounts).forEach(([setKey, count]) => {
    const setDef = HERO_EQUIPMENT_SETS[setKey];
    if (setDef) {
      const twoPieceActive = count >= 2;
      const fourPieceActive = count >= 4;

      if (twoPieceActive) {
        if (setDef.statBonusTwoPiece.damageMultiplier) statMultipliers.damageMultiplier *= setDef.statBonusTwoPiece.damageMultiplier;
        if (setDef.statBonusTwoPiece.hpMultiplier) statMultipliers.hpMultiplier *= setDef.statBonusTwoPiece.hpMultiplier;
        if (setDef.statBonusTwoPiece.attackSpeedMultiplier) statMultipliers.attackSpeedMultiplier *= setDef.statBonusTwoPiece.attackSpeedMultiplier;
      }

      if (fourPieceActive) {
        if (setDef.statBonusFourPiece.damageMultiplier) statMultipliers.damageMultiplier *= setDef.statBonusFourPiece.damageMultiplier;
        if (setDef.statBonusFourPiece.cooldownReduction) statMultipliers.cooldownReduction += setDef.statBonusFourPiece.cooldownReduction;
        if (setDef.statBonusFourPiece.critChance) statMultipliers.critChance += setDef.statBonusFourPiece.critChance;
        if (setDef.statBonusFourPiece.damageReduction) statMultipliers.damageReduction += setDef.statBonusFourPiece.damageReduction;
      }

      activeSets.push({ set: setDef, count, twoPieceActive, fourPieceActive });
    }
  });

  return { activeSets, statMultipliers };
}

// Centralized Hero Effective Stat Calculation Engine
export function calculateEffectiveHeroStats(
  hero: HeroDefinition,
  level: number = 1,
  equippedItemIds: string[] = []
): {
  damage: number;
  maxHp: number;
  attackSpeed: number;
  moveSpeed: number;
  range: number;
  critChance: number;
  critDamage: number;
  damageReduction: number;
  cooldownReduction: number;
  activeSetBonuses: { set: HeroEquipmentSet; count: number; twoPieceActive: boolean; fourPieceActive: boolean }[];
} {
  // 1. Base Stats
  let damage = hero.baseStats?.damage ?? 100;
  let maxHp = hero.maxHp ?? 1000;
  let attackSpeed = hero.baseStats?.attackSpeed ?? 1.0;
  let moveSpeed = hero.moveSpeed ?? 120;
  let range = hero.baseStats?.range ?? 150;
  let critChance = 0.05;
  let critDamage = 1.5;
  let damageReduction = 0.0;
  let cooldownReduction = 0.0;

  // 2. Level 1-100 Milestone Scale
  const milestone = getHeroLevel100Milestone(level);
  damage *= milestone.statBonus.damageMultiplier;
  maxHp *= milestone.statBonus.hpMultiplier;

  // 3. Flat Item Stat Additions
  equippedItemIds.forEach(id => {
    const item = HERO_EQUIPMENT_CATALOG.find(e => e.id === id);
    if (item && item.stats) {
      if (item.stats.damage) damage += item.stats.damage;
      if (item.stats.maxHp) maxHp += item.stats.maxHp;
      if (item.stats.attackSpeed) attackSpeed += item.stats.attackSpeed;
      if (item.stats.moveSpeed) moveSpeed += item.stats.moveSpeed;
      if (item.stats.critChance) critChance += item.stats.critChance;
      if (item.stats.critDamage) critDamage += item.stats.critDamage;
      if (item.stats.damageReduction) damageReduction += item.stats.damageReduction;
      if (item.stats.cooldownReduction) cooldownReduction += item.stats.cooldownReduction;
    }
  });

  // 4. Set Bonuses
  const { activeSets, statMultipliers } = calculateActiveHeroSetBonuses(equippedItemIds);
  damage *= statMultipliers.damageMultiplier;
  maxHp *= statMultipliers.hpMultiplier;
  attackSpeed *= statMultipliers.attackSpeedMultiplier;
  critChance += statMultipliers.critChance;
  damageReduction = Math.min(0.75, damageReduction + statMultipliers.damageReduction);
  cooldownReduction = Math.min(0.50, cooldownReduction + statMultipliers.cooldownReduction);

  return {
    damage: Math.round(damage),
    maxHp: Math.round(maxHp),
    attackSpeed: Number(attackSpeed.toFixed(2)),
    moveSpeed: Math.round(moveSpeed),
    range: Math.round(range),
    critChance: Number(Math.min(0.75, critChance).toFixed(2)),
    critDamage: Number(critDamage.toFixed(2)),
    damageReduction: Number(damageReduction.toFixed(2)),
    cooldownReduction: Number(cooldownReduction.toFixed(2)),
    activeSetBonuses: activeSets
  };
}
