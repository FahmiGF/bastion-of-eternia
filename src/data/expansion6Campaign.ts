/**
 * BASTION OF ETERNIA — MASTERPLAN EXPANSION VI
 * Data: Campaign Expansion — 10 Additional Worlds (Worlds 19 to 28)
 * 
 * 10 New Worlds:
 *  19. Verdant Expanse
 *  20. Sunken Empire
 *  21. Skyreach Dominion
 *  22. Frostfall Citadel
 *  23. Sands of Avarra
 *  24. The Iron Wastes
 *  25. Emerald Abyss
 *  26. The Dreaming Vale
 *  27. Dragonfall Highlands
 *  28. The Last Horizon
 * 
 * Structure per world:
 *  20 Standard Stages
 *   5 Elite Stages
 *   3 Challenge Stages
 *   2 Survival Stages
 *   2 Secret Stages
 *   1 World Guardian Encounter
 *   1 Final World Boss
 *   1 Optional Legendary Encounter
 *  Total: 37 Encounters per world x 10 worlds = 370 Encounters!
 * 
 * Plus 15 Discoverable Areas!
 */

export interface Expansion6Stage {
  id: string;
  worldNumber: number;
  stageNumber: number;
  name: string;
  stageType: 'standard' | 'elite' | 'challenge' | 'survival' | 'secret' | 'guardian' | 'final_boss' | 'legendary';
  recommendedLevel: number;
  recommendedPower: number;
  firstClearExp: number;
  firstClearGold: number;
  environmentHazard: string;
  bossName?: string;
}

export interface Expansion6World {
  worldNumber: number;
  id: string;
  name: string;
  theme: string;
  specialGameplay: string;
  ambientTrack: string;
  stages: Expansion6Stage[];
  discoverableAreaIds: string[];
  worldGuardian: string;
  finalWorldBoss: string;
  legendaryEncounter: string;
}

export interface DiscoverableArea {
  id: string;
  name: string;
  worldNumber: number;
  description: string;
  loreFragment: string;
  rewardItem: string;
  requiredSecretTracker: number;
}

// --- 15 DISCOVERABLE AREAS ---
export const DISCOVERABLE_AREAS_VI: DiscoverableArea[] = [
  { id: 'area_1', name: "Abandoned Watchtower", worldNumber: 19, description: "A moss-covered stone lookout granting vision over hidden canopy roots.", loreFragment: "Watchers of the elder forest recorded the first signs of root corruption here.", rewardItem: "Verdant Compass", requiredSecretTracker: 1 },
  { id: 'area_2', name: "Forgotten King's Garden", worldNumber: 19, description: "Enchanted flora preserved beneath centuries of magical vines.", loreFragment: "King Alden planted the Worldtree seeds during the Second Dawn.", rewardItem: "Bloom of Eternity", requiredSecretTracker: 2 },
  { id: 'area_3', name: "Sunken Royal Vault", worldNumber: 20, description: "Submerged chamber safeguarded by hydrothermal pressure valves.", loreFragment: "Treasures of the Thalassic dynasty sealed before the great flooding.", rewardItem: "Tidal Pearl Relic", requiredSecretTracker: 1 },
  { id: 'area_4', name: "Lost Merchant Camp", worldNumber: 20, description: "Barnacle-crusted galleon turned into a secret trading post.", loreFragment: "Merchants navigated the deep trenches trading luminous abyssal gems.", rewardItem: "Abyssal Ledger", requiredSecretTracker: 2 },
  { id: 'area_5', name: "Astral Observatory", worldNumber: 21, description: "Floating celestial platform peering into the outer cosmos.", loreFragment: "The Starweavers aligned the floating islands with the seasonal equinox.", rewardItem: "Aether Prism", requiredSecretTracker: 1 },
  { id: 'area_6', name: "Frozen Guardian Tomb", worldNumber: 22, description: "Glacial sarcophagus sealed with unbreakable permafrost.", loreFragment: "Lord Boreas rests here, holding the frozen seal against the frost demons.", rewardItem: "Rune of Absolute Zero", requiredSecretTracker: 1 },
  { id: 'area_7', name: "Underground Forge", worldNumber: 24, description: "Subterranean magma-powered mechanical assembly line.", loreFragment: "Automaton smiths hammered the Iron Legion's earliest war chassis.", rewardItem: "Titanium Gear Core", requiredSecretTracker: 1 },
  { id: 'area_8', name: "The Silent Library", worldNumber: 26, description: "Halls of floating dream scrolls and illusionary archives.", loreFragment: "Every dream ever dreamt by mortal commanders is cataloged on these shelves.", rewardItem: "Tome of Slumber", requiredSecretTracker: 1 },
  { id: 'area_9', name: "Ancient Dragon Nest", worldNumber: 27, description: "Scorched volcanic crag with crystallized dragon eggs.", loreFragment: "The broodmother Ignis hatched six fire sovereigns upon this burning peak.", rewardItem: "Draconic Ember Core", requiredSecretTracker: 1 },
  { id: 'area_10', name: "Crystal Research Facility", worldNumber: 21, description: "Floating glass laboratory conducting refraction experiments.", loreFragment: "Scholars synthesized hovering crystals that keep the Skyreach islands airborne.", rewardItem: "Refraction Lens", requiredSecretTracker: 2 },
  { id: 'area_11', name: "Forgotten Hero Memorial", worldNumber: 23, description: "Weathered obelisks half-buried beneath desert dunes.", loreFragment: "Ten thousand guardians held the line against the Void Emperor in 412 AE.", rewardItem: "Sunstone Medallion", requiredSecretTracker: 1 },
  { id: 'area_12', name: "Ruined Portal Chamber", worldNumber: 25, description: "Ancient stone ring pulsing with emerald jungle energy.", loreFragment: "A broken gateway once linking the Emerald Abyss directly to the Royal Bastion.", rewardItem: "Abyssal Keyring", requiredSecretTracker: 1 },
  { id: 'area_13', name: "Hidden Training Grounds", worldNumber: 24, description: "Obstacle course calibrated with steam traps and conveyor belts.", loreFragment: "Soldiers of the Iron Guard trained here under relentless mechanical fire.", rewardItem: "Overclocked Module", requiredSecretTracker: 2 },
  { id: 'area_14', name: "Ancient Beast Sanctuary", worldNumber: 19, description: "Sacred grove where titanic forest spirits sleep peacefully.", loreFragment: "A sanctuary protected by the Ancient Oak and Rootkeeper elders.", rewardItem: "Horn of the Wilds", requiredSecretTracker: 3 },
  { id: 'area_15', name: "The Eternal Throne", worldNumber: 28, description: "The apex of reality at the edge of the celestial horizon.", loreFragment: "He who sits upon the throne commands the eternal flow of time and realms.", rewardItem: "Crown of the First Sovereign", requiredSecretTracker: 1 }
];

// Helper to generate 37 stages per world
function generateStagesForWorld(
  worldNum: number,
  worldName: string,
  guardianName: string,
  bossName: string,
  legendaryName: string,
  hazard: string
): Expansion6Stage[] {
  const stages: Expansion6Stage[] = [];
  const baseLevel = 150 + (worldNum - 19) * 35; // scales from level 150 to level 465

  // 20 Standard Stages
  for (let i = 1; i <= 20; i++) {
    stages.push({
      id: `w${worldNum}_s${i}`,
      worldNumber: worldNum,
      stageNumber: i,
      name: `${worldName} - Waypoint ${i}`,
      stageType: 'standard',
      recommendedLevel: baseLevel + Math.floor(i * 0.8),
      recommendedPower: 12000 + (worldNum * 1500) + (i * 200),
      firstClearExp: 1500 + i * 50,
      firstClearGold: 5000 + i * 150,
      environmentHazard: hazard
    });
  }

  // 5 Elite Stages
  for (let e = 1; e <= 5; e++) {
    stages.push({
      id: `w${worldNum}_elite_${e}`,
      worldNumber: worldNum,
      stageNumber: 20 + e,
      name: `${worldName} - Elite Trial ${e}`,
      stageType: 'elite',
      recommendedLevel: baseLevel + 18 + e * 2,
      recommendedPower: 22000 + (worldNum * 1800) + (e * 500),
      firstClearExp: 3500 + e * 200,
      firstClearGold: 12000 + e * 500,
      environmentHazard: `${hazard} (Elite Frenzy)`
    });
  }

  // 3 Challenge Stages
  for (let c = 1; c <= 3; c++) {
    stages.push({
      id: `w${worldNum}_challenge_${c}`,
      worldNumber: worldNum,
      stageNumber: 25 + c,
      name: `${worldName} - Challenge ${c}`,
      stageType: 'challenge',
      recommendedLevel: baseLevel + 25 + c * 2,
      recommendedPower: 28000 + (worldNum * 2000) + (c * 800),
      firstClearExp: 5000 + c * 500,
      firstClearGold: 18000 + c * 1000,
      environmentHazard: `${hazard} (Extreme Conditions)`
    });
  }

  // 2 Survival Stages
  for (let s = 1; s <= 2; s++) {
    stages.push({
      id: `w${worldNum}_survival_${s}`,
      worldNumber: worldNum,
      stageNumber: 28 + s,
      name: `${worldName} - Endless Incursion ${s}`,
      stageType: 'survival',
      recommendedLevel: baseLevel + 30 + s * 2,
      recommendedPower: 35000 + (worldNum * 2200),
      firstClearExp: 7500,
      firstClearGold: 25000,
      environmentHazard: `${hazard} (Continuous Waves)`
    });
  }

  // 2 Secret Stages
  for (let sc = 1; sc <= 2; sc++) {
    stages.push({
      id: `w${worldNum}_secret_${sc}`,
      worldNumber: worldNum,
      stageNumber: 30 + sc,
      name: `${worldName} - Hidden Chamber ${sc}`,
      stageType: 'secret',
      recommendedLevel: baseLevel + 32 + sc,
      recommendedPower: 38000 + (worldNum * 2300),
      firstClearExp: 10000,
      firstClearGold: 35000,
      environmentHazard: 'Dimensional Rift'
    });
  }

  // 1 Apex Trial Stage
  stages.push({
    id: `w${worldNum}_apex_trial`,
    worldNumber: worldNum,
    stageNumber: 33,
    name: `${worldName} - Apex Trial`,
    stageType: 'challenge',
    recommendedLevel: baseLevel + 34,
    recommendedPower: 42000 + (worldNum * 2400),
    firstClearExp: 12500,
    firstClearGold: 45000,
    environmentHazard: `${hazard} (Apex Incursion)`
  });

  // 1 Mythic Rift Encounter
  stages.push({
    id: `w${worldNum}_mythic_rift`,
    worldNumber: worldNum,
    stageNumber: 34,
    name: `${worldName} - Mythic Rift`,
    stageType: 'secret',
    recommendedLevel: baseLevel + 35,
    recommendedPower: 44000 + (worldNum * 2450),
    firstClearExp: 14000,
    firstClearGold: 48000,
    environmentHazard: 'Void Rift Resonance'
  });

  // 1 World Guardian Encounter
  stages.push({
    id: `w${worldNum}_guardian`,
    worldNumber: worldNum,
    stageNumber: 35,
    name: `${worldName} - Guardian: ${guardianName}`,
    stageType: 'guardian',
    recommendedLevel: baseLevel + 36,
    recommendedPower: 45000 + (worldNum * 2500),
    firstClearExp: 15000,
    firstClearGold: 50000,
    environmentHazard: hazard,
    bossName: guardianName
  });

  // 1 Final World Boss
  stages.push({
    id: `w${worldNum}_final_boss`,
    worldNumber: worldNum,
    stageNumber: 36,
    name: `${worldName} - Final Boss: ${bossName}`,
    stageType: 'final_boss',
    recommendedLevel: baseLevel + 40,
    recommendedPower: 55000 + (worldNum * 3000),
    firstClearExp: 25000,
    firstClearGold: 80000,
    environmentHazard: `${hazard} (Boss Overdrive)`,
    bossName: bossName
  });

  // 1 Optional Legendary Encounter
  stages.push({
    id: `w${worldNum}_legendary`,
    worldNumber: worldNum,
    stageNumber: 37,
    name: `${worldName} - Legendary: ${legendaryName}`,
    stageType: 'legendary',
    recommendedLevel: baseLevel + 45,
    recommendedPower: 70000 + (worldNum * 3500),
    firstClearExp: 50000,
    firstClearGold: 150000,
    environmentHazard: 'Cataclysmic Superposition',
    bossName: legendaryName
  });

  return stages;
}

// --- 10 NEW WORLDS (WORLDS 19 TO 28) ---
export const CAMPAIGN_WORLDS_VI: Expansion6World[] = [
  {
    worldNumber: 19,
    id: 'world_19_verdant_expanse',
    name: 'Verdant Expanse',
    theme: 'Ancient enchanted forest',
    specialGameplay: 'Living roots, healing groves, hidden paths',
    ambientTrack: 'verdant_canopy_whispers.mp3',
    stages: generateStagesForWorld(19, 'Verdant Expanse', 'Elder Rootgoliath', 'Silvanus the Corrupted Heart', 'Gaea Primal Titan', 'Living Root Entanglement'),
    discoverableAreaIds: ['area_1', 'area_2', 'area_14'],
    worldGuardian: 'Elder Rootgoliath',
    finalWorldBoss: 'Silvanus the Corrupted Heart',
    legendaryEncounter: 'Gaea Primal Titan'
  },
  {
    worldNumber: 20,
    id: 'world_20_sunken_empire',
    name: 'Sunken Empire',
    theme: 'Forgotten underwater kingdom',
    specialGameplay: 'Water currents, flooded routes, pressure gates',
    ambientTrack: 'abyssal_trench_depths.mp3',
    stages: generateStagesForWorld(20, 'Sunken Empire', 'Nautilus Leviathan', 'Queen Thalassa of the Depths', 'Kraken World-Eater', 'Hydrothermal Pressure Waves'),
    discoverableAreaIds: ['area_3', 'area_4'],
    worldGuardian: 'Nautilus Leviathan',
    finalWorldBoss: 'Queen Thalassa of the Depths',
    legendaryEncounter: 'Kraken World-Eater'
  },
  {
    worldNumber: 21,
    id: 'world_21_skyreach_dominion',
    name: 'Skyreach Dominion',
    theme: 'Floating islands',
    specialGameplay: 'Wind currents, aerial enemies, moving bridges',
    ambientTrack: 'celestial_skybridge.mp3',
    stages: generateStagesForWorld(21, 'Skyreach Dominion', 'Zephyr Colossus', 'Archon Aethelgard of the Skies', 'Boreas Wind-God', 'Gale Force Crosswinds'),
    discoverableAreaIds: ['area_5', 'area_10'],
    worldGuardian: 'Zephyr Colossus',
    finalWorldBoss: 'Archon Aethelgard of the Skies',
    legendaryEncounter: 'Boreas Wind-God'
  },
  {
    worldNumber: 22,
    id: 'world_22_frostfall_citadel',
    name: 'Frostfall Citadel',
    theme: 'Frozen fortress',
    specialGameplay: 'Slippery terrain, ice barriers, frozen lanes',
    ambientTrack: 'frostfall_howling_peaks.mp3',
    stages: generateStagesForWorld(22, 'Frostfall Citadel', 'Glacier Dreadnought', 'Cryomancer Lord Vane', 'Ymir Frost Primordial', 'Blizzard Deep Freeze'),
    discoverableAreaIds: ['area_6'],
    worldGuardian: 'Glacier Dreadnought',
    finalWorldBoss: 'Cryomancer Lord Vane',
    legendaryEncounter: 'Ymir Frost Primordial'
  },
  {
    worldNumber: 23,
    id: 'world_23_sands_of_avarra',
    name: 'Sands of Avarra',
    theme: 'Desert civilization',
    specialGameplay: 'Sandstorms, buried structures, shifting paths',
    ambientTrack: 'avarra_dune_whisper.mp3',
    stages: generateStagesForWorld(23, 'Sands of Avarra', 'Anubis Tomb Guard', 'Pharaoh Ramesses the Undying', 'Ouroboros Sand Leviathan', 'Blinding Sandstorm Mirage'),
    discoverableAreaIds: ['area_11'],
    worldGuardian: 'Anubis Tomb Guard',
    finalWorldBoss: 'Pharaoh Ramesses the Undying',
    legendaryEncounter: 'Ouroboros Sand Leviathan'
  },
  {
    worldNumber: 24,
    id: 'world_24_the_iron_wastes',
    name: 'The Iron Wastes',
    theme: 'Mechanical wasteland',
    specialGameplay: 'Moving machinery, conveyor routes, power nodes',
    ambientTrack: 'iron_forge_march.mp3',
    stages: generateStagesForWorld(24, 'The Iron Wastes', 'Clockwork Behemoth', 'The Grand Overseer Automaton', 'Titanus Mechanicus Zero', 'Superheated Steam Jets'),
    discoverableAreaIds: ['area_7', 'area_13'],
    worldGuardian: 'Clockwork Behemoth',
    finalWorldBoss: 'The Grand Overseer Automaton',
    legendaryEncounter: 'Titanus Mechanicus Zero'
  },
  {
    worldNumber: 25,
    id: 'world_25_emerald_abyss',
    name: 'Emerald Abyss',
    theme: 'Underground jungle',
    specialGameplay: 'Poisonous terrain effects, vines, cave creatures',
    ambientTrack: 'subterranean_canopy.mp3',
    stages: generateStagesForWorld(25, 'Emerald Abyss', 'Venomous Hive Queen', 'Chitinous Broodlord Rex', 'Hydra of the Cavern Lake', 'Neurotoxic Spore Clouds'),
    discoverableAreaIds: ['area_12'],
    worldGuardian: 'Venomous Hive Queen',
    finalWorldBoss: 'Chitinous Broodlord Rex',
    legendaryEncounter: 'Hydra of the Cavern Lake'
  },
  {
    worldNumber: 26,
    id: 'world_26_the_dreaming_vale',
    name: 'The Dreaming Vale',
    theme: 'Dreamlike realm',
    specialGameplay: 'Illusions, alternate routes, changing terrain',
    ambientTrack: 'somnium_dreamscape.mp3',
    stages: generateStagesForWorld(26, 'The Dreaming Vale', 'Nightmare Weaver', 'Somnus the Dream Eater', 'The Dreamer Unbound', 'Shifting Reality Mirages'),
    discoverableAreaIds: ['area_8'],
    worldGuardian: 'Nightmare Weaver',
    finalWorldBoss: 'Somnus the Dream Eater',
    legendaryEncounter: 'The Dreamer Unbound'
  },
  {
    worldNumber: 27,
    id: 'world_27_dragonfall_highlands',
    name: 'Dragonfall Highlands',
    theme: 'Ancient dragon territory',
    specialGameplay: 'Fire zones, aerial attacks, ancient ruins',
    ambientTrack: 'dragonfall_roars.mp3',
    stages: generateStagesForWorld(27, 'Dragonfall Highlands', 'Pyre Drake Matron', 'Ignis Dragon Sovereign', 'Bahamut Sky-Render', 'Scorched Magma Ground'),
    discoverableAreaIds: ['area_9'],
    worldGuardian: 'Pyre Drake Matron',
    finalWorldBoss: 'Ignis Dragon Sovereign',
    legendaryEncounter: 'Bahamut Sky-Render'
  },
  {
    worldNumber: 28,
    id: 'world_28_the_last_horizon',
    name: 'The Last Horizon',
    theme: 'Endgame celestial realm',
    specialGameplay: 'Reality gates, multi-stage encounters, extreme challenges',
    ambientTrack: 'omega_eternity_anthem.mp3',
    stages: generateStagesForWorld(28, 'The Last Horizon', 'Chronos Eternity Gatekeeper', 'Oblivion the Void Emperor', 'The Prime Sovereign of Eternia', 'Reality Shatter Collapse'),
    discoverableAreaIds: ['area_15'],
    worldGuardian: 'Chronos Eternity Gatekeeper',
    finalWorldBoss: 'Oblivion the Void Emperor',
    legendaryEncounter: 'The Prime Sovereign of Eternia'
  }
];

export function getTotalExpansion6StagesCount(): number {
  return CAMPAIGN_WORLDS_VI.reduce((acc, w) => acc + w.stages.length, 0);
}

import { CampaignWorld, CampaignWorldStage } from '../types/game';

export const EXPANSION_6_CAMPAIGN_WORLDS: CampaignWorld[] = CAMPAIGN_WORLDS_VI.map(w => {
  const stages: CampaignWorldStage[] = w.stages.map(s => ({
    id: s.id,
    worldId: w.id,
    stageNumber: s.stageNumber,
    name: s.name,
    description: 'Encounter ' + s.stageNumber + ' in ' + w.name + '. Hazard: ' + s.environmentHazard,
    wavesCount: s.stageType === 'survival' ? 25 : s.stageType === 'final_boss' ? 20 : 15,
    mapId: 'map_w' + w.worldNumber,
    modifier: s.environmentHazard,
    bossEnemyId: s.bossName,
    rewards: {
      silver: s.firstClearGold,
      gems: s.stageType === 'final_boss' ? 100 : s.stageType === 'guardian' ? 60 : 25,
      exp: s.firstClearExp,
      tokens: s.stageType === 'final_boss' ? 50 : 20
    }
  }));

  const icons = ['🌿', '🌊', '🦅', '❄️', '🏜️', '⚙️', '🍃', '🌙', '🐉', '🌌'];
  const colors = ['#15803d', '#0284c7', '#38bdf8', '#06b6d4', '#eab308', '#71717a', '#059669', '#a855f7', '#dc2626', '#f43f5e'];
  const wIdx = w.worldNumber - 19;

  return {
    id: w.id,
    worldNumber: w.worldNumber,
    name: w.name,
    subtitle: w.theme,
    themeColor: colors[wIdx % colors.length],
    icon: icons[wIdx % icons.length],
    stagesCount: stages.length,
    stages,
    lore: w.name + ': ' + w.specialGameplay + '. Soundtrack: ' + w.ambientTrack
  };
});
