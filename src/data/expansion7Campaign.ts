/**
 * BASTION OF ETERNIA — MASTERPLAN EXPANSION VII
 * Campaign Expansion VII: 10 New Worlds (Worlds 29 to 38)
 * 420 Encounters (42 per world), 15 Unique Landmarks & Total 38 Campaign Worlds
 */

import { CampaignWorld, CampaignWorldStage } from '../types/game';

export interface Expansion7WorldStage {
  id: string;
  worldNumber: number;
  stageNumber: number;
  name: string;
  stageType: 'standard' | 'elite' | 'challenge' | 'survival' | 'secret' | 'special_boss' | 'world_finale';
  recommendedLevel: number;
  recommendedPower: number;
  firstClearExp: number;
  firstClearGold: number;
  environmentHazard: string;
  bossName?: string;
}

export interface Expansion7World {
  worldNumber: number;
  id: string;
  name: string;
  theme: string;
  specialGameplay: string;
  ambientTrack: string;
  stages: Expansion7WorldStage[];
  discoverableAreaIds: string[];
  boss1: string;
  boss2: string;
  finalBoss: string;
  uniqueInteraction: string;
}

// Helper to generate exactly 42 stages for each world:
// 25 standard, 5 elite, 4 challenge, 2 survival, 3 secret, 2 special boss, 1 world finale = 42 stages
export function generateExpansion7Stages(
  worldNum: number,
  worldName: string,
  boss1: string,
  boss2: string,
  finalBoss: string,
  hazard: string
): Expansion7WorldStage[] {
  const stages: Expansion7WorldStage[] = [];
  const baseLevel = (worldNum - 1) * 12 + 100;

  // 1-25: Standard Stages (25)
  for (let i = 1; i <= 25; i++) {
    stages.push({
      id: `w${worldNum}_s${i}`,
      worldNumber: worldNum,
      stageNumber: i,
      name: `${worldName} - Stage ${i}`,
      stageType: 'standard',
      recommendedLevel: baseLevel + Math.floor(i * 0.8),
      recommendedPower: 35000 + (worldNum * 1200) + (i * 450),
      firstClearExp: 3500 + (i * 120),
      firstClearGold: 8000 + (i * 350),
      environmentHazard: hazard
    });
  }

  // 26-30: Elite Stages (5)
  for (let e = 1; e <= 5; e++) {
    stages.push({
      id: `w${worldNum}_elite_${e}`,
      worldNumber: worldNum,
      stageNumber: 25 + e,
      name: `${worldName} - Elite Trial ${e}`,
      stageType: 'elite',
      recommendedLevel: baseLevel + 22 + e * 2,
      recommendedPower: 48000 + (worldNum * 1300) + (e * 600),
      firstClearExp: 6500 + e * 250,
      firstClearGold: 16000 + e * 600,
      environmentHazard: `${hazard} (Elite Onslaught)`
    });
  }

  // 31-34: Challenge Stages (4)
  for (let c = 1; c <= 4; c++) {
    stages.push({
      id: `w${worldNum}_challenge_${c}`,
      worldNumber: worldNum,
      stageNumber: 30 + c,
      name: `${worldName} - Ascendant Challenge ${c}`,
      stageType: 'challenge',
      recommendedLevel: baseLevel + 32 + c * 2,
      recommendedPower: 56000 + (worldNum * 1400) + (c * 800),
      firstClearExp: 8500 + c * 400,
      firstClearGold: 22000 + c * 1000,
      environmentHazard: `${hazard} (Extreme Conditions)`
    });
  }

  // 35-36: Survival Stages (2)
  for (let s = 1; s <= 2; s++) {
    stages.push({
      id: `w${worldNum}_survival_${s}`,
      worldNumber: worldNum,
      stageNumber: 34 + s,
      name: `${worldName} - Endless Incursion ${s}`,
      stageType: 'survival',
      recommendedLevel: baseLevel + 40 + s * 2,
      recommendedPower: 65000 + (worldNum * 1500),
      firstClearExp: 12000,
      firstClearGold: 35000,
      environmentHazard: `${hazard} (Continuous Swarm)`
    });
  }

  // 37-39: Secret Stages (3)
  for (let sc = 1; sc <= 3; sc++) {
    stages.push({
      id: `w${worldNum}_secret_${sc}`,
      worldNumber: worldNum,
      stageNumber: 36 + sc,
      name: `${worldName} - Forgotten Vault ${sc}`,
      stageType: 'secret',
      recommendedLevel: baseLevel + 44 + sc,
      recommendedPower: 72000 + (worldNum * 1600),
      firstClearExp: 16000,
      firstClearGold: 45000,
      environmentHazard: 'Dimensional Anomaly'
    });
  }

  // 40: Special Boss 1
  stages.push({
    id: `w${worldNum}_boss_1`,
    worldNumber: worldNum,
    stageNumber: 40,
    name: `${worldName} - Guardian: ${boss1}`,
    stageType: 'special_boss',
    recommendedLevel: baseLevel + 48,
    recommendedPower: 82000 + (worldNum * 1800),
    firstClearExp: 22000,
    firstClearGold: 60000,
    environmentHazard: `${hazard} (Guardian Resonance)`,
    bossName: boss1
  });

  // 41: Special Boss 2
  stages.push({
    id: `w${worldNum}_boss_2`,
    worldNumber: worldNum,
    stageNumber: 41,
    name: `${worldName} - Behemoth: ${boss2}`,
    stageType: 'special_boss',
    recommendedLevel: baseLevel + 52,
    recommendedPower: 92000 + (worldNum * 2000),
    firstClearExp: 28000,
    firstClearGold: 80000,
    environmentHazard: `${hazard} (Colossus Overdrive)`,
    bossName: boss2
  });

  // 42: World Finale Boss
  stages.push({
    id: `w${worldNum}_finale`,
    worldNumber: worldNum,
    stageNumber: 42,
    name: `${worldName} - Sovereign Finale: ${finalBoss}`,
    stageType: 'world_finale',
    recommendedLevel: baseLevel + 58,
    recommendedPower: 110000 + (worldNum * 2500),
    firstClearExp: 45000,
    firstClearGold: 120000,
    environmentHazard: `${hazard} (World Sovereign Apex)`,
    bossName: finalBoss
  });

  return stages;
}

// 15 Distinct Environments / Landmarks
export const UNIQUE_LANDMARKS_VII = [
  { id: 'landmark_1', name: 'Ancient Battlefield with Broken Siege Structures', worldNum: 29 },
  { id: 'landmark_2', name: 'Underground Crystal River', worldNum: 31 },
  { id: 'landmark_3', name: 'Floating Temple Bridges', worldNum: 32 },
  { id: 'landmark_4', name: 'Royal Garden Maze', worldNum: 35 },
  { id: 'landmark_5', name: 'Volcanic Forge Interior', worldNum: 33 },
  { id: 'landmark_6', name: 'Frozen Mountain Pass', worldNum: 30 },
  { id: 'landmark_7', name: 'Sunken Palace Courtyard', worldNum: 31 },
  { id: 'landmark_8', name: 'Celestial Library Hall', worldNum: 36 },
  { id: 'landmark_9', name: 'Dragon Nesting Grounds', worldNum: 37 },
  { id: 'landmark_10', name: 'Ancient Portal Network', worldNum: 38 },
  { id: 'landmark_11', name: 'Ruined Merchant District', worldNum: 34 },
  { id: 'landmark_12', name: 'Abandoned Magical Academy', worldNum: 36 },
  { id: 'landmark_13', name: 'Underground Train Network', worldNum: 33 },
  { id: 'landmark_14', name: 'Royal Observatory', worldNum: 30 },
  { id: 'landmark_15', name: 'Forgotten Fortress Prison', worldNum: 29 }
];

// 10 New Campaign Worlds (Worlds 29 to 38)
export const CAMPAIGN_WORLDS_VII: Expansion7World[] = [
  {
    worldNumber: 29,
    id: 'world_29_crimson_frontier',
    name: 'The Crimson Frontier',
    theme: 'Ancient battlefield',
    specialGameplay: 'Repair abandoned defenses, navigate trench barricades, repel siege assaults',
    ambientTrack: 'crimson_war_drums.mp3',
    stages: generateExpansion7Stages(29, 'The Crimson Frontier', 'Warbound Sentinel', 'Bloodstone Colossus', 'General Varkor', 'Siege Shrapnel Barrage'),
    discoverableAreaIds: ['landmark_1', 'landmark_15'],
    boss1: 'Warbound Sentinel',
    boss2: 'Bloodstone Colossus',
    finalBoss: 'General Varkor',
    uniqueInteraction: 'Repair abandoned defensive structures'
  },
  {
    worldNumber: 30,
    id: 'world_30_moonlit_kingdom',
    name: 'The Moonlit Kingdom',
    theme: 'Lunar magic',
    specialGameplay: 'Rotate lunar mirrors to activate gates, moonlight healing groves',
    ambientTrack: 'selunara_lunar_hymn.mp3',
    stages: generateExpansion7Stages(30, 'The Moonlit Kingdom', 'Lunar Stalker', 'Silver Moon Guardian', 'Queen Selunara', 'Phasing Lunar Mist'),
    discoverableAreaIds: ['landmark_6', 'landmark_14'],
    boss1: 'Lunar Stalker',
    boss2: 'Silver Moon Guardian',
    finalBoss: 'Queen Selunara',
    uniqueInteraction: 'Rotate lunar mirrors to activate gates'
  },
  {
    worldNumber: 31,
    id: 'world_31_forgotten_depths',
    name: 'The Forgotten Depths',
    theme: 'Underground ocean',
    specialGameplay: 'Operate underwater pressure valves, flooded subterranean caverns',
    ambientTrack: 'abyssal_currents.mp3',
    stages: generateExpansion7Stages(31, 'The Forgotten Depths', 'Abyssal Maw', 'Drowned Leviathan', 'Emperor Thalassor', 'Hydrostatic Pressure Crushing'),
    discoverableAreaIds: ['landmark_2', 'landmark_7'],
    boss1: 'Abyssal Maw',
    boss2: 'Drowned Leviathan',
    finalBoss: 'Emperor Thalassor',
    uniqueInteraction: 'Operate underwater pressure mechanisms'
  },
  {
    worldNumber: 32,
    id: 'world_32_shattered_heavens',
    name: 'The Shattered Heavens',
    theme: 'Broken celestial islands',
    specialGameplay: 'Reconnect floating island bridges, zero-gravity crosswinds',
    ambientTrack: 'celestial_shards.mp3',
    stages: generateExpansion7Stages(32, 'The Shattered Heavens', 'Skybreaker', 'Fallen Seraph', 'Aetherion Prime', 'Cosmic Gravity Inversion'),
    discoverableAreaIds: ['landmark_3'],
    boss1: 'Skybreaker',
    boss2: 'Fallen Seraph',
    finalBoss: 'Aetherion Prime',
    uniqueInteraction: 'Reconnect floating island bridges'
  },
  {
    worldNumber: 33,
    id: 'world_33_ashen_wilds',
    name: 'The Ashen Wilds',
    theme: 'Volcanic wilderness',
    specialGameplay: 'Activate cooled lava channels, subterranean magma pumps',
    ambientTrack: 'volcanic_caldera_roar.mp3',
    stages: generateExpansion7Stages(33, 'The Ashen Wilds', 'Magma Tyrant', 'Ashen Behemoth', 'Ignivar the Eternal', 'Scorching Pyroclastic Ash'),
    discoverableAreaIds: ['landmark_5', 'landmark_13'],
    boss1: 'Magma Tyrant',
    boss2: 'Ashen Behemoth',
    finalBoss: 'Ignivar the Eternal',
    uniqueInteraction: 'Activate cooled lava channels'
  },
  {
    worldNumber: 34,
    id: 'world_34_golden_empire',
    name: 'The Golden Empire',
    theme: 'Ancient royal civilization',
    specialGameplay: 'Unlock royal vaults and ancient elevators, golden automated defenses',
    ambientTrack: 'imperial_golden_march.mp3',
    stages: generateExpansion7Stages(34, 'The Golden Empire', 'Royal Executioner', 'Sunstone Titan', 'Emperor Aurion', 'Gilded Solar Radiance'),
    discoverableAreaIds: ['landmark_11'],
    boss1: 'Royal Executioner',
    boss2: 'Sunstone Titan',
    finalBoss: 'Emperor Aurion',
    uniqueInteraction: 'Unlock royal vaults and ancient elevators'
  },
  {
    worldNumber: 35,
    id: 'world_35_hollow_gardens',
    name: 'The Hollow Gardens',
    theme: 'Overgrown haunted gardens',
    specialGameplay: 'Restore enchanted garden machinery, living floral labyrinths',
    ambientTrack: 'hollow_botanical_whispers.mp3',
    stages: generateExpansion7Stages(35, 'The Hollow Gardens', 'Thorn Matriarch', 'Pale Gardener', 'The Rooted Queen', 'Spore Hallucination Haze'),
    discoverableAreaIds: ['landmark_4'],
    boss1: 'Thorn Matriarch',
    boss2: 'Pale Gardener',
    finalBoss: 'The Rooted Queen',
    uniqueInteraction: 'Restore enchanted garden machinery'
  },
  {
    worldNumber: 36,
    id: 'world_36_eternal_archive',
    name: 'The Eternal Archive',
    theme: 'Magical library',
    specialGameplay: 'Solve rune sequence interactions, enchanted manuscripts, knowledge nodes',
    ambientTrack: 'arcane_grimoire_echoes.mp3',
    stages: generateExpansion7Stages(36, 'The Eternal Archive', 'Living Manuscript', 'Rune Keeper', 'The Grand Archivist', 'Arcane Glyph Resonance'),
    discoverableAreaIds: ['landmark_8', 'landmark_12'],
    boss1: 'Living Manuscript',
    boss2: 'Rune Keeper',
    finalBoss: 'The Grand Archivist',
    uniqueInteraction: 'Solve rune sequence interactions'
  },
  {
    worldNumber: 37,
    id: 'world_37_dragon_throne',
    name: 'The Dragon Throne',
    theme: 'Dragon kingdom',
    specialGameplay: 'Activate ancient dragon seals, wyrm roost aeries, molten lava lakes',
    ambientTrack: 'dragon_throne_cataclysm.mp3',
    stages: generateExpansion7Stages(37, 'The Dragon Throne', 'Ancient Wyrm', 'Dragon Sovereign', 'Drakoryn', 'Dragonfire Conflagration'),
    discoverableAreaIds: ['landmark_9'],
    boss1: 'Ancient Wyrm',
    boss2: 'Dragon Sovereign',
    finalBoss: 'Drakoryn',
    uniqueInteraction: 'Activate ancient dragon seals'
  },
  {
    worldNumber: 38,
    id: 'world_38_origin_realm',
    name: 'The Origin Realm',
    theme: 'Endgame origin world',
    specialGameplay: 'Align ancient world fragments, dimensional gates, ultimate reality trials',
    ambientTrack: 'origin_primordial_symphony.mp3',
    stages: generateExpansion7Stages(38, 'The Origin Realm', 'Fragment Guardian', 'First Architect', 'The Origin King', 'Primordial Reality Collapse'),
    discoverableAreaIds: ['landmark_10'],
    boss1: 'Fragment Guardian',
    boss2: 'First Architect',
    finalBoss: 'The Origin King',
    uniqueInteraction: 'Align ancient world fragments'
  }
];

export function getTotalExpansion7StagesCount(): number {
  return CAMPAIGN_WORLDS_VII.reduce((acc, w) => acc + w.stages.length, 0);
}

export const EXPANSION_7_CAMPAIGN_WORLDS: CampaignWorld[] = CAMPAIGN_WORLDS_VII.map(w => {
  const stages: CampaignWorldStage[] = w.stages.map(s => ({
    id: s.id,
    worldId: w.id,
    stageNumber: s.stageNumber,
    name: s.name,
    description: 'Encounter ' + s.stageNumber + ' in ' + w.name + '. Hazard: ' + s.environmentHazard,
    wavesCount: s.stageType === 'survival' ? 25 : s.stageType === 'world_finale' ? 22 : 15,
    mapId: 'map_w' + w.worldNumber,
    modifier: s.environmentHazard,
    bossEnemyId: s.bossName,
    rewards: {
      silver: s.firstClearGold,
      gems: 25,
      exp: s.firstClearExp,
      tokens: 15,
      obsidianCore: 10,
      prismShards: 10,
      abyssalPearls: 10,
      gearTokens: 10,
      spiritFragments: 10,
      astralMedallions: 10,
      masterySeals: 10,
      heroInsignias: 10,
      crownTokens: 5
    }
  }));

  return {
    id: w.id,
    worldNumber: w.worldNumber,
    name: w.name,
    subtitle: w.theme,
    themeColor: '#e11d48',
    icon: '🏰',
    stagesCount: stages.length,
    lore: w.specialGameplay,
    stages
  };
});
