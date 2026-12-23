/**
 * BASTION OF ETERNIA — MASTERPLAN EXPANSION VII
 * Tower Leveling 2.0, Stat Allocation, Equipment & Awakening
 */

import {
  TowerStatCategory,
  TowerStatAllocation,
  TowerEvolutionStage,
  TowerEquipmentType,
  TowerEquipmentItem,
  TowerSpecializationBranch,
  TowerProgressionRecord,
  TowerMasteryMission,
  TowerStats
} from '../types/game';

// Maximum Caps
export const MAX_TOWER_LEVEL = 100;
export const MAX_TOWER_MASTERY_LEVEL = 50;
export const MAX_TOWER_EVOLUTION_STAGE: TowerEvolutionStage = 5;

// Stat Multipliers per point allocated (8 Categories)
export const TOWER_STAT_POINT_BENEFITS: Record<TowerStatCategory, { label: string; perPoint: number; description: string; unit: string; maxAllocatable: number }> = {
  power: {
    label: 'Power',
    perPoint: 0.02, // +2% base damage per point
    description: 'Increases primary attack and ability damage output.',
    unit: '%',
    maxAllocatable: 50
  },
  precision: {
    label: 'Precision',
    perPoint: 0.015, // +1.5% armor penetration & accuracy
    description: 'Improves armor penetration and special effect reliability.',
    unit: '%',
    maxAllocatable: 40
  },
  attackSpeed: {
    label: 'Attack Speed',
    perPoint: 0.012, // +1.2% attack rate
    description: 'Reduces weapon reload interval and increases firing cadence.',
    unit: '%',
    maxAllocatable: 40
  },
  range: {
    label: 'Range',
    perPoint: 2.5, // +2.5px radius
    description: 'Expands radar coverage and target acquisition distance.',
    unit: 'px',
    maxAllocatable: 50
  },
  splashRadius: {
    label: 'Splash Radius',
    perPoint: 1.8, // +1.8px splash radius
    description: 'Broadens area of effect impact and shrapnel dispersion.',
    unit: 'px',
    maxAllocatable: 35
  },
  critChance: {
    label: 'Critical Chance',
    perPoint: 0.005, // +0.5% crit chance
    description: 'Increases the likelihood of landing double-damage critical strikes.',
    unit: '%',
    maxAllocatable: 30
  },
  critPower: {
    label: 'Critical Power',
    perPoint: 0.03, // +3% crit damage multiplier
    description: 'Amplifies critical hit damage bonus.',
    unit: '%',
    maxAllocatable: 40
  },
  efficiency: {
    label: 'Efficiency',
    perPoint: 0.01, // +1% cooldown speed / -1% ability cost
    description: 'Reduces active ability recharge time and increases gold yield.',
    unit: '%',
    maxAllocatable: 35
  }
};

// 10 Tower Equipment Types
export const TOWER_EQUIPMENT_CATALOG: TowerEquipmentItem[] = [
  {
    id: 'eq_targeting_lens',
    type: 'targeting_lens',
    name: 'Prismatic Targeting Lens',
    rarity: 'rare',
    description: 'Optical crystal providing +35 Range and reveals Camo/Stealth units.',
    icon: '🔍',
    statBoosts: { range: 35 },
    maxTier: 5
  },
  {
    id: 'eq_reinforced_core',
    type: 'reinforced_core',
    name: 'Adamantine Core',
    rarity: 'epic',
    description: 'Heavy core infusing attacks with +45 Damage and 25% armor shred.',
    icon: '⚙️',
    statBoosts: { damage: 45, armorPenetration: 25 },
    maxTier: 5
  },
  {
    id: 'eq_mana_capacitor',
    type: 'mana_capacitor',
    name: 'Aetheric Mana Capacitor',
    rarity: 'rare',
    description: 'Stores residual magical energy, speeding attack rate by +25%.',
    icon: '🔋',
    statBoosts: { attackSpeed: 0.25 },
    maxTier: 5
  },
  {
    id: 'eq_precision_mechanism',
    type: 'precision_mechanism',
    name: 'Gyroscopic Chrono-Gear',
    rarity: 'epic',
    description: 'Grants +15% Critical Strike Chance and unerring accuracy.',
    icon: '🧭',
    statBoosts: { critChance: 0.15 },
    maxTier: 5
  },
  {
    id: 'eq_elemental_conduit',
    type: 'elemental_conduit',
    name: 'Primordial Elemental Conduit',
    rarity: 'legendary',
    description: 'Empowers projectiles with +60 Damage and elemental chain reaction.',
    icon: '⚡',
    statBoosts: { damage: 60, pierce: 3 },
    maxTier: 5
  },
  {
    id: 'eq_range_amplifier',
    type: 'range_amplifier',
    name: 'Far-Sight Spire Transmitter',
    rarity: 'rare',
    description: 'Broadens firing perimeter by +50px coverage.',
    icon: '📡',
    statBoosts: { range: 50 },
    maxTier: 5
  },
  {
    id: 'eq_cooldown_regulator',
    type: 'cooldown_regulator',
    name: 'Hyper-Cycle Clockwork Governor',
    rarity: 'epic',
    description: 'Supercharges rapid fire (+30% attack speed).',
    icon: '⏱️',
    statBoosts: { attackSpeed: 0.3 },
    maxTier: 5
  },
  {
    id: 'eq_critical_rune',
    type: 'critical_rune',
    name: 'Rune of Cataclysmic Severance',
    rarity: 'legendary',
    description: 'Boosts Critical Multiplier by +75% bonus damage.',
    icon: '💎',
    statBoosts: { critMultiplier: 0.75, critChance: 0.1 },
    maxTier: 5
  },
  {
    id: 'eq_support_matrix',
    type: 'support_matrix',
    name: 'Sovereign Command Matrix',
    rarity: 'epic',
    description: 'Emits a supportive resonance aura granting +15% damage to adjacent allies.',
    icon: '🌐',
    statBoosts: { range: 25, damage: 20 },
    maxTier: 5
  },
  {
    id: 'eq_ancient_insignia',
    type: 'ancient_insignia',
    name: 'Royal Eternia War Insignia',
    rarity: 'mythic',
    description: 'Royal crest awarding +200 bonus Gold per wave and +35% Tower EXP gain.',
    icon: '👑',
    statBoosts: { goldPerWave: 200, damage: 80, range: 30 },
    maxTier: 5
  }
];

// Tower Evolution Line definitions (5 Stages for key towers)
export interface TowerAwakeningDefinition {
  baseTowerId: string;
  stageNames: [string, string, string, string, string];
  stageDescriptions: [string, string, string, string, string];
  evolutionRequirements: {
    minTowerLevel: number;
    requiredSeals: number;
    requiredSilver: number;
  }[];
}

export const TOWER_AWAKENING_REGISTRY: Record<string, TowerAwakeningDefinition> = {
  thunderlord_spire: {
    baseTowerId: 'thunderlord_spire',
    stageNames: ['Thunderlord Spire', 'Stormcaller', 'Tempest Lord', 'Eternal Thunder', 'Apex Thunder Sovereign'],
    stageDescriptions: [
      'Standard high-voltage Tesla capacitor.',
      'Enhanced arcing conductors jumping to 2 additional foes.',
      'Continuous thunderstorm field shocking all perimeter targets.',
      'Absolute electrical overload ripping armor apart.',
      'Sovereign avatar of the storm, summoning global chain smites.'
    ],
    evolutionRequirements: [
      { minTowerLevel: 1, requiredSeals: 0, requiredSilver: 0 },
      { minTowerLevel: 20, requiredSeals: 10, requiredSilver: 5000 },
      { minTowerLevel: 40, requiredSeals: 25, requiredSilver: 15000 },
      { minTowerLevel: 70, requiredSeals: 50, requiredSilver: 40000 },
      { minTowerLevel: 95, requiredSeals: 100, requiredSilver: 100000 }
    ]
  },
  thornstorm_archer: {
    baseTowerId: 'thornstorm_archer',
    stageNames: ['Thornstorm Archer', 'Wildwood Archer', 'Thorn Monarch', 'Worldtree Ranger', 'Apex Primordial Hunter'],
    stageDescriptions: [
      'Sharpened woodland thorn bowman.',
      'Double-fletched briar arrows splitting on hit.',
      'Venomous thorn barrages pinning creeps to the ground.',
      'Celestial root lances striking through 10 consecutive creeps.',
      'Avatar of the Worldtree raining infinite starlight arrows.'
    ],
    evolutionRequirements: [
      { minTowerLevel: 1, requiredSeals: 0, requiredSilver: 0 },
      { minTowerLevel: 20, requiredSeals: 10, requiredSilver: 5000 },
      { minTowerLevel: 40, requiredSeals: 25, requiredSilver: 15000 },
      { minTowerLevel: 70, requiredSeals: 50, requiredSilver: 40000 },
      { minTowerLevel: 95, requiredSeals: 100, requiredSilver: 100000 }
    ]
  },
  dragonfang_ballista: {
    baseTowerId: 'dragonfang_ballista',
    stageNames: ['Dragonfang Ballista', 'Wyrm Ballista', 'Dragon Emperor', 'First Dragon\'s Fang', 'Apex Wyrm Sovereign'],
    stageDescriptions: [
      'Precision adamantine siege engine.',
      'Ignited wyrm tusks creating fiery shockwaves.',
      'Molten breath trail piercing straight down the track corridor.',
      'Primordial dragon claw ballista executing heavy creeps under 20% HP.',
      'World-ender artillery striking with the full might of the dragon kings.'
    ],
    evolutionRequirements: [
      { minTowerLevel: 1, requiredSeals: 0, requiredSilver: 0 },
      { minTowerLevel: 20, requiredSeals: 10, requiredSilver: 5000 },
      { minTowerLevel: 40, requiredSeals: 25, requiredSilver: 15000 },
      { minTowerLevel: 70, requiredSeals: 50, requiredSilver: 40000 },
      { minTowerLevel: 95, requiredSeals: 100, requiredSilver: 100000 }
    ]
  },
  ascendant_voidpiercer: {
    baseTowerId: 'ascendant_voidpiercer',
    stageNames: ['Voidpiercer', 'Rift Piercer', 'Void Sovereign', 'End of Eternity', 'Apex Void Singularity'],
    stageDescriptions: [
      'Dark matter beam emitter.',
      'Dimensional puncture causing black hole vortex on impact.',
      'Total armor nullification against all enemy types.',
      'Erases lesser creeps from reality upon hit.',
      'Cosmic singularity collapsing entire wave formations.'
    ],
    evolutionRequirements: [
      { minTowerLevel: 1, requiredSeals: 0, requiredSilver: 0 },
      { minTowerLevel: 20, requiredSeals: 10, requiredSilver: 5000 },
      { minTowerLevel: 40, requiredSeals: 25, requiredSilver: 15000 },
      { minTowerLevel: 70, requiredSeals: 50, requiredSilver: 40000 },
      { minTowerLevel: 95, requiredSeals: 100, requiredSilver: 100000 }
    ]
  },
  voidpiercer: {
    baseTowerId: 'voidpiercer',
    stageNames: ['Voidpiercer', 'Rift Piercer', 'Void Sovereign', 'End of Eternity', 'Apex Void Singularity'],
    stageDescriptions: [
      'Dark matter beam emitter.',
      'Dimensional puncture causing black hole vortex on impact.',
      'Total armor nullification against all enemy types.',
      'Erases lesser creeps from reality upon hit.',
      'Cosmic singularity collapsing entire wave formations.'
    ],
    evolutionRequirements: [
      { minTowerLevel: 1, requiredSeals: 0, requiredSilver: 0 },
      { minTowerLevel: 20, requiredSeals: 10, requiredSilver: 5000 },
      { minTowerLevel: 40, requiredSeals: 25, requiredSilver: 15000 },
      { minTowerLevel: 70, requiredSeals: 50, requiredSilver: 40000 },
      { minTowerLevel: 95, requiredSeals: 100, requiredSilver: 100000 }
    ]
  },
  dawnlight_archer: {
    baseTowerId: 'dawnlight_archer',
    stageNames: ['Dawnlight Archer', 'Sun Archer', 'Solar Champion', 'Eternal Dawn', 'Apex Seraph Sentinel'],
    stageDescriptions: [
      'Morning light arrow marksman.',
      'Searing sun arrows blinding enemy vanguards.',
      'Continuous volley of radiant golden rays.',
      'Purifies cursed, shielded, and regenerative foes instantly.',
      'Empyrean sun herald summoning solar supernovas.'
    ],
    evolutionRequirements: [
      { minTowerLevel: 1, requiredSeals: 0, requiredSilver: 0 },
      { minTowerLevel: 20, requiredSeals: 10, requiredSilver: 5000 },
      { minTowerLevel: 40, requiredSeals: 25, requiredSilver: 15000 },
      { minTowerLevel: 70, requiredSeals: 50, requiredSilver: 40000 },
      { minTowerLevel: 95, requiredSeals: 100, requiredSilver: 100000 }
    ]
  },
  rune_cannon: {
    baseTowerId: 'rune_cannon',
    stageNames: ['Rune Cannon', 'Runebound Cannon', 'Arcane Destroyer', 'Grand Arcanum', 'Apex Chrono Mortar'],
    stageDescriptions: [
      'Rune-carved explosive artillery.',
      'Triple glyph detonation on impact.',
      'Gravity well rune pulling crept towards mortar explosion.',
      'Dimensional fracture tearing rift in creep line.',
      'Supreme arcane ordnance freezing time and shattering space.'
    ],
    evolutionRequirements: [
      { minTowerLevel: 1, requiredSeals: 0, requiredSilver: 0 },
      { minTowerLevel: 20, requiredSeals: 10, requiredSilver: 5000 },
      { minTowerLevel: 40, requiredSeals: 25, requiredSilver: 15000 },
      { minTowerLevel: 70, requiredSeals: 50, requiredSilver: 40000 },
      { minTowerLevel: 95, requiredSeals: 100, requiredSilver: 100000 }
    ]
  }
};

// 9 Tower Mastery Missions
export const TOWER_MASTERY_MISSIONS: TowerMasteryMission[] = [
  { id: 'm_precision_master', title: 'Precision Master', family: 'celestial', objectiveDescription: 'Defeat 250 Boss or Elite priority targets with precision towers.', targetCount: 250, rewardExp: 15000, rewardMasterySeals: 25, rewardSkinId: 'skin_celestial_apex' },
  { id: 'm_crowd_controller', title: 'Crowd Controller', family: 'storm', objectiveDescription: 'Apply slow, stun or freeze control effects to 1,000 creeps.', targetCount: 1000, rewardExp: 12000, rewardMasterySeals: 20 },
  { id: 'm_guardians_duty', title: 'Guardian\'s Duty', family: 'ancient_nature', objectiveDescription: 'Support allied bastions absorbing 50,000 incoming damage.', targetCount: 50000, rewardExp: 18000, rewardMasterySeals: 30, rewardSkinId: 'skin_elderwood_harmony' },
  { id: 'm_dragon_hunter', title: 'Dragon Hunter', family: 'dragonforged', objectiveDescription: 'Inflict 200,000 total damage to Draconic and Boss monsters.', targetCount: 200000, rewardExp: 25000, rewardMasterySeals: 40, rewardSkinId: 'skin_dragon_sovereign' },
  { id: 'm_storm_conductor', title: 'Storm Conductor', family: 'storm', objectiveDescription: 'Trigger 1,500 chain lightning jumps across grouped invaders.', targetCount: 1500, rewardExp: 14000, rewardMasterySeals: 22 },
  { id: 'm_ancient_roots', title: 'Ancient Roots', family: 'ancient_nature', objectiveDescription: 'Clear 15 campaign stages utilizing only Ancient Nature towers.', targetCount: 15, rewardExp: 16000, rewardMasterySeals: 25 },
  { id: 'm_frozen_fortress', title: 'Frozen Fortress', family: 'frostfall', objectiveDescription: 'Complete 10 survival waves without losing a single castle life.', targetCount: 10, rewardExp: 20000, rewardMasterySeals: 35 },
  { id: 'm_arcane_scholar', title: 'Arcane Scholar', family: 'arcane', objectiveDescription: 'Cast 100 active tower spells with high mana efficiency.', targetCount: 100, rewardExp: 15000, rewardMasterySeals: 25 },
  { id: 'm_legendary_architect', title: 'Legendary Architect', family: 'void', objectiveDescription: 'Deploy an Ascendant Form tower with all 8 stats fully allocated.', targetCount: 1, rewardExp: 35000, rewardMasterySeals: 50, rewardSkinId: 'skin_void_eternity' }
];

// Tower Specialization Branches (Destruction, Precision, Utility)
export interface TowerSpecializationDefinition {
  branch: TowerSpecializationBranch;
  name: string;
  icon: string;
  description: string;
  perks: string[];
  statModifiers: {
    damageMultiplier: number;
    rangeMultiplier: number;
    attackSpeedMultiplier: number;
    critChanceAdd: number;
    critPowerMultiplier: number;
    efficiencyMultiplier: number;
    bossDamageMultiplier: number;
  };
}

export const TOWER_SPECIALIZATION_BRANCHES: Record<TowerSpecializationBranch, TowerSpecializationDefinition> = {
  destruction: {
    branch: 'destruction',
    name: 'Destruction Specialization',
    icon: '💥',
    description: 'Devastating raw burst power, critical strikes, and specialized boss elimination.',
    perks: ['+30% Base Damage', '+15% Critical Strike Chance', '+35% Critical Power', '+25% Damage to Bosses & Elites', '+5% Range'],
    statModifiers: {
      damageMultiplier: 1.30,
      rangeMultiplier: 1.05,
      attackSpeedMultiplier: 1.0,
      critChanceAdd: 0.15,
      critPowerMultiplier: 1.35,
      efficiencyMultiplier: 1.0,
      bossDamageMultiplier: 1.25
    }
  },
  precision: {
    branch: 'precision',
    name: 'Precision Specialization',
    icon: '🎯',
    description: 'Tactical targeting discipline, expanded attack coverage, and optimal accuracy against priority targets.',
    perks: ['+35% Attack Range', '+20% Attack Speed', '+10% Armor Piercing', 'Advanced Target Prioritization (First/Strongest/Fastest)', '+10% Damage'],
    statModifiers: {
      damageMultiplier: 1.10,
      rangeMultiplier: 1.35,
      attackSpeedMultiplier: 1.20,
      critChanceAdd: 0.08,
      critPowerMultiplier: 1.15,
      efficiencyMultiplier: 1.0,
      bossDamageMultiplier: 1.10
    }
  },
  utility: {
    branch: 'utility',
    name: 'Utility Specialization',
    icon: '🛡️',
    description: 'Team synergy, reduced upgrade costs, expanded support radius, and prolonged control effects.',
    perks: ['-25% Upgrade Gold Cost', '+25% Aura & Support Radius', '+35% Crowd Control Duration', '+15% Team Attack Speed Aura', '+10% Damage'],
    statModifiers: {
      damageMultiplier: 1.10,
      rangeMultiplier: 1.25,
      attackSpeedMultiplier: 1.10,
      critChanceAdd: 0.0,
      critPowerMultiplier: 1.0,
      efficiencyMultiplier: 1.25,
      bossDamageMultiplier: 1.0
    }
  }
};

// Centralized Effective Stat Calculation Engine
export function calculateEffectiveTowerStats(
  baseStats: TowerStats,
  progression?: TowerProgressionRecord,
  equippedItemIds?: string[]
): TowerStats & { critChance: number; critMultiplier: number; armorPenetration: number; efficiency: number } {
  const result = {
    ...baseStats,
    critChance: 0.05,
    critMultiplier: 1.5,
    armorPenetration: 0,
    efficiency: 1.0
  };

  if (!progression) return result;

  const alloc = progression.allocatedStats;
  const level = progression.level || 1;
  const evoStage = progression.evolutionStage || 1;

  // Level & Evolution baseline bonuses
  const levelScale = 1 + (level - 1) * 0.015; // +1.5% per tower level
  const evoMultiplier = 1 + (evoStage - 1) * 0.15; // +15% per evolution stage

  // Power
  const powerBonus = (alloc.power || 0) * TOWER_STAT_POINT_BENEFITS.power.perPoint;
  result.damage = Math.round(baseStats.damage * levelScale * evoMultiplier * (1 + powerBonus));

  // Precision
  const precisionBonus = (alloc.precision || 0) * TOWER_STAT_POINT_BENEFITS.precision.perPoint;
  result.armorPenetration = Math.min(0.85, precisionBonus);

  // Attack Speed
  const atkSpeedBonus = (alloc.attackSpeed || 0) * TOWER_STAT_POINT_BENEFITS.attackSpeed.perPoint;
  result.attackSpeed = Number((baseStats.attackSpeed * (1 + atkSpeedBonus)).toFixed(2));

  // Range
  const rangeBonus = (alloc.range || 0) * TOWER_STAT_POINT_BENEFITS.range.perPoint;
  result.range = Math.round((baseStats.range + rangeBonus) * (1 + (evoStage - 1) * 0.05));

  // Splash Radius
  if (baseStats.splashRadius && baseStats.splashRadius > 0) {
    const splashBonus = (alloc.splashRadius || 0) * TOWER_STAT_POINT_BENEFITS.splashRadius.perPoint;
    result.splashRadius = Math.round(baseStats.splashRadius + splashBonus);
  }

  // Critical Chance & Power
  result.critChance = Math.min(0.60, result.critChance + (alloc.critChance || 0) * TOWER_STAT_POINT_BENEFITS.critChance.perPoint);
  result.critMultiplier = result.critMultiplier + (alloc.critPower || 0) * TOWER_STAT_POINT_BENEFITS.critPower.perPoint;

  // Efficiency
  result.efficiency = 1.0 + (alloc.efficiency || 0) * TOWER_STAT_POINT_BENEFITS.efficiency.perPoint;

  // Apply Equipped Items
  if (equippedItemIds && equippedItemIds.length > 0) {
    equippedItemIds.forEach(itemId => {
      const eq = TOWER_EQUIPMENT_CATALOG.find(e => e.id === itemId || e.type === itemId);
      if (eq) {
        if (eq.statBoosts.damage) result.damage += eq.statBoosts.damage;
        if (eq.statBoosts.range) result.range += eq.statBoosts.range;
        if (eq.statBoosts.attackSpeed) result.attackSpeed += eq.statBoosts.attackSpeed;
        if (eq.statBoosts.critChance) result.critChance = Math.min(0.75, result.critChance + eq.statBoosts.critChance);
        if (eq.statBoosts.critMultiplier) result.critMultiplier += eq.statBoosts.critMultiplier;
        if (eq.statBoosts.armorPenetration) result.armorPenetration = Math.min(1.0, result.armorPenetration + eq.statBoosts.armorPenetration / 100);
      }
    });
  }

  // Apply Specialization Branch Modifiers
  if (progression.activeSpecialization && TOWER_SPECIALIZATION_BRANCHES[progression.activeSpecialization]) {
    const spec = TOWER_SPECIALIZATION_BRANCHES[progression.activeSpecialization].statModifiers;
    result.damage = Math.round(result.damage * spec.damageMultiplier);
    result.range = Math.round(result.range * spec.rangeMultiplier);
    result.attackSpeed = Number((result.attackSpeed * spec.attackSpeedMultiplier).toFixed(2));
    result.critChance = Math.min(0.75, result.critChance + spec.critChanceAdd);
    result.critMultiplier = Number((result.critMultiplier * spec.critPowerMultiplier).toFixed(2));
    result.efficiency = Number((result.efficiency * spec.efficiencyMultiplier).toFixed(2));
  }

  return result;
}

// Factory helper to generate default progression record for a tower
export function createDefaultTowerProgression(towerId: string): TowerProgressionRecord {
  return {
    towerId,
    level: 1,
    xp: 0,
    masteryLevel: 1,
    masteryXp: 0,
    evolutionStage: 1,
    unspentStatPoints: 4,
    allocatedStats: {
      power: 0,
      precision: 0,
      attackSpeed: 0,
      range: 0,
      splashRadius: 0,
      critChance: 0,
      critPower: 0,
      efficiency: 0
    },
    unlockedSpecializations: ['destruction'],
    activeSpecialization: 'destruction',
    equippedTowerEquipment: [],
    ownedSkins: [],
    savedBuilds: {}
  };
}
