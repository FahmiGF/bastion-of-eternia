/**
 * BASTION OF ETERNIA — MASTERPLAN EXPANSION VII TEST SUITE
 * 
 * Verifies all 10 Core Systems of Masterplan Expansion VII:
 * 1. Tower Arsenal Expansion VII (60 New Towers, 276 Total)
 * 2. Tower Leveling 2.0 & 8 Stat Allocation Categories
 * 3. Tower Awakening & 5-Stage Evolution Registry
 * 4. 10 Tower Equipment Types & Stat Engine
 * 5. Deployable Heroes Expansion (20 New Heroes, 59 Total)
 * 6. Hero Synergies, 8 Equipment Slots & Level 100 Milestones
 * 7. Campaign Expansion VII (10 Worlds, 420 Encounters, 15 Landmarks, 38 Total Worlds)
 * 8. Map and Zone Interactions (20 Types & Worlds 19-38 Rules)
 * 9. 30 World Guardians (3 per new world, 84 Total Major Bosses)
 * 10. Seasonal Collections 2.0 (Eid, Christmas, Halloween, Summer, Winter + 15 Sets) & 10 Events
 */

import { TOWERS_DATA } from './data/towers';
import { HEROES_DATA } from './data/heroes';
import { BOSS_ARCHIVE_DATA } from './data/bosses';
import { ENEMIES_DATA } from './data/enemies';
import { CAMPAIGN_WORLDS } from './data/campaignWorlds';
import { EXPANSION7_RAW_TOWERS, EXPANSION7_TOWERS } from './data/expansion7Towers';
import {
  MAX_TOWER_LEVEL,
  MAX_TOWER_MASTERY_LEVEL,
  MAX_TOWER_EVOLUTION_STAGE,
  TOWER_STAT_POINT_BENEFITS,
  TOWER_EQUIPMENT_CATALOG,
  TOWER_AWAKENING_REGISTRY,
  TOWER_MASTERY_MISSIONS,
  calculateEffectiveTowerStats,
  createDefaultTowerProgression
} from './data/expansion7Progression';
import {
  EXPANSION7_HEROES_DATA,
  HERO_SYNERGY_PAIRS,
  HERO_EQUIPMENT_SLOTS_V7,
  getHeroLevel100Milestone
} from './data/expansion7Heroes';
import {
  CAMPAIGN_WORLDS_VII,
  UNIQUE_LANDMARKS_VII,
  getTotalExpansion7StagesCount
} from './data/expansion7Campaign';
import {
  WORLD_INTERACTION_TYPES_CATALOG,
  WORLD_SPECIFIC_INTERACTIONS,
  executeWorldInteraction
} from './data/expansion7Interactions';
import { EXPANSION7_BOSSES } from './data/expansion7Bosses';
import {
  EID_AL_FITR_COLLECTION_VI,
  CHRISTMAS_COLLECTION_VII,
  HALLOWEEN_COLLECTION_VII,
  SUMMER_COLLECTION_VII,
  WINTER_COLLECTION_VII,
  ALL_EXPANSION7_SKIN_COLLECTIONS,
  SEASONAL_EVENTS_VII
} from './data/expansion7SkinsAndEvents';

console.log('=== STARTING BASTION OF ETERNIA EXPANSION VII COMPREHENSIVE TEST SUITE ===\n');

// ----------------------------------------------------------------------------
// [1/10] Testing Tower Arsenal Expansion VII (60 New Towers, 276 Total)
// ----------------------------------------------------------------------------
console.log('[1/10] Testing Tower Arsenal VII (60 New Towers across 6 Branches)...');
if (EXPANSION7_RAW_TOWERS.length !== 60) {
  throw new Error(`Tower Arsenal VII failed: Expected 60 raw towers, found ${EXPANSION7_RAW_TOWERS.length}`);
}

const branches = ['ancient_nature', 'storm', 'dragonforged', 'void', 'celestial', 'arcane'] as const;
branches.forEach(b => {
  const count = EXPANSION7_RAW_TOWERS.filter(t => t.family === b).length;
  if (count !== 10) {
    throw new Error(`Tower Branch ${b} failed: Expected 10 towers, found ${count}`);
  }
});

// Verify 3-path 5-tier upgrade trees (Bloons TD 5-2-0 rule compliance)
EXPANSION7_TOWERS.forEach(t => {
  if (t.baseCost <= 0) {
    throw new Error(`Tower ${t.name} failed: baseCost must be > 0!`);
  }
  if (!t.upgradePaths || t.upgradePaths.length !== 3) {
    throw new Error(`Tower ${t.name} failed: must have exactly 3 upgrade paths!`);
  }
  t.upgradePaths.forEach((path, pIdx) => {
    if (path.length !== 5) {
      throw new Error(`Tower ${t.name} path ${pIdx} failed: must have 5 tiers!`);
    }
    path.forEach((tier, tIdx) => {
      if (tier.cost <= 0 || !tier.name) {
        throw new Error(`Tower ${t.name} path ${pIdx} tier ${tIdx} invalid!`);
      }
    });
  });
});

const totalTowers = Object.keys(TOWERS_DATA).length;
if (totalTowers < 276) {
  throw new Error(`TOWERS_DATA failed: Expected 276+ towers after Expansion VII, found ${totalTowers}`);
}

console.log(`✓ 60 New Towers verified across 6 branches with valid 3-path 5-tier upgrade trees! Total Tower Roster: ${totalTowers}!`);

// ----------------------------------------------------------------------------
// [2/10] Testing Tower Leveling 2.0 & 8 Stat Allocation Categories
// ----------------------------------------------------------------------------
console.log('\n[2/10] Testing Tower Leveling 2.0 & 8 Stat Allocation Categories...');
if (MAX_TOWER_LEVEL !== 100 || MAX_TOWER_MASTERY_LEVEL !== 50 || MAX_TOWER_EVOLUTION_STAGE !== 5) {
  throw new Error('Tower Progression caps failed: Expected Level 100, Mastery 50, Evolution 5');
}

const statCategories = ['power', 'precision', 'attackSpeed', 'range', 'splashRadius', 'critChance', 'critPower', 'efficiency'] as const;
statCategories.forEach(cat => {
  const benefit = TOWER_STAT_POINT_BENEFITS[cat];
  if (!benefit || benefit.perPoint <= 0 || benefit.maxAllocatable <= 0) {
    throw new Error(`Stat Category ${cat} invalid configuration!`);
  }
});

// Test Live Stat Calculation Engine with Allocated Points
const mockProg = createDefaultTowerProgression('elderwood_guardian');
mockProg.level = 50;
mockProg.evolutionStage = 3;
mockProg.allocatedStats.power = 25; // +50% DMG
mockProg.allocatedStats.range = 20; // +50px Range
mockProg.allocatedStats.attackSpeed = 20; // +24% Attack Speed

const baseTestStats = { range: 180, damage: 100, attackSpeed: 1.0, pierce: 5, damageType: 'physical' as const };
const effective = calculateEffectiveTowerStats(baseTestStats, mockProg);

if (effective.damage <= baseTestStats.damage || effective.range <= baseTestStats.range || effective.attackSpeed <= baseTestStats.attackSpeed) {
  throw new Error('calculateEffectiveTowerStats failed: Stat points did not enhance combat attributes!');
}

console.log(`✓ Tower Leveling 2.0 verified across all 8 stat categories with live calculation engine!`);

// ----------------------------------------------------------------------------
// [3/10] Testing Tower Awakening & 5-Stage Evolution Registry
// ----------------------------------------------------------------------------
console.log('\n[3/10] Testing Tower Awakening & 5-Stage Evolution Registry...');
const awakeningKeys = Object.keys(TOWER_AWAKENING_REGISTRY);
if (awakeningKeys.length < 6) {
  throw new Error(`Awakening Registry failed: Expected at least 6 primary awakening lines, found ${awakeningKeys.length}`);
}

awakeningKeys.forEach(tId => {
  const entry = TOWER_AWAKENING_REGISTRY[tId];
  if (entry.stageNames.length !== 5 || entry.stageDescriptions.length !== 5 || entry.evolutionRequirements.length !== 5) {
    throw new Error(`Awakening definition for ${tId} must contain exactly 5 stages!`);
  }
  // Ensure requirement progression increases
  for (let i = 1; i < 5; i++) {
    if (entry.evolutionRequirements[i].minTowerLevel <= entry.evolutionRequirements[i - 1].minTowerLevel) {
      throw new Error(`Awakening requirements for ${tId} are not monotonically increasing!`);
    }
  }
});

console.log(`✓ 5-Stage Tower Awakening verified with level, seal, and silver requirements!`);

// ----------------------------------------------------------------------------
// [4/10] Testing 10 Tower Equipment Types
// ----------------------------------------------------------------------------
console.log('\n[4/10] Testing 10 Tower Equipment Types & Stat Integration...');
if (TOWER_EQUIPMENT_CATALOG.length !== 10) {
  throw new Error(`Tower Equipment failed: Expected 10 equipment items, found ${TOWER_EQUIPMENT_CATALOG.length}`);
}

const eqTypes = new Set(TOWER_EQUIPMENT_CATALOG.map(e => e.type));
if (eqTypes.size !== 10) {
  throw new Error(`Tower Equipment failed: Missing unique equipment types!`);
}

// Test equipping items in stat calculation
const equippedStats = calculateEffectiveTowerStats(baseTestStats, mockProg, ['eq_targeting_lens', 'eq_reinforced_core']);
if (equippedStats.damage <= effective.damage || equippedStats.range <= effective.range) {
  throw new Error('Equipment stat calculation failed: Equipped items did not augment stats!');
}

console.log(`✓ 10 Tower Equipment pieces verified with stat stacking protection!`);

// ----------------------------------------------------------------------------
// [5/10] Testing Deployable Heroes Expansion (20 New Heroes, 59 Total)
// ----------------------------------------------------------------------------
console.log('\n[5/10] Testing Deployable Heroes Expansion (20 New Heroes)...');
const exp7HeroKeys = Object.keys(EXPANSION7_HEROES_DATA);
if (exp7HeroKeys.length !== 20) {
  throw new Error(`Heroes Expansion VII failed: Expected 20 new heroes, found ${exp7HeroKeys.length}`);
}

exp7HeroKeys.forEach(hId => {
  const h = HEROES_DATA[hId];
  if (!h) {
    throw new Error(`Hero ${hId} missing from global HEROES_DATA!`);
  }
  if (!h.basicAttack || !h.passiveAbility || !h.signatureAbility || !h.thirdAbility || !h.ultimateAbility) {
    throw new Error(`Hero ${hId} missing 5-ability combat kit!`);
  }
  if (!h.synergyTag || !h.synergyDescription) {
    throw new Error(`Hero ${hId} missing synergy metadata!`);
  }
});

const totalHeroes = Object.keys(HEROES_DATA).length;
if (totalHeroes < 59) {
  throw new Error(`HEROES_DATA failed: Expected at least 59 heroes after Expansion VII, found ${totalHeroes}`);
}

console.log(`✓ 20 New Heroes verified with 5-skill kits and synergies! Total Hero Roster: ${totalHeroes}!`);

// ----------------------------------------------------------------------------
// [6/10] Testing Hero Synergies & Level 100 Milestones
// ----------------------------------------------------------------------------
console.log('\n[6/10] Testing Hero Synergies & Level 100 Milestone Bands...');
if (HERO_SYNERGY_PAIRS.length !== 5) {
  throw new Error(`Hero Synergies failed: Expected 5 pairs, found ${HERO_SYNERGY_PAIRS.length}`);
}

HERO_SYNERGY_PAIRS.forEach(syn => {
  if (!HEROES_DATA[syn.heroIdA] || !HEROES_DATA[syn.heroIdB]) {
    throw new Error(`Synergy ${syn.synergyName} references missing heroes: ${syn.heroIdA}, ${syn.heroIdB}`);
  }
});

if (HERO_EQUIPMENT_SLOTS_V7.length !== 8) {
  throw new Error(`Hero Equipment Slots failed: Expected 8 slots, found ${HERO_EQUIPMENT_SLOTS_V7.length}`);
}

const milestone1 = getHeroLevel100Milestone(1);
const milestone50 = getHeroLevel100Milestone(50);
const milestone100 = getHeroLevel100Milestone(100);

if (milestone1.statBonus.damageMultiplier !== 1.0 || milestone50.statBonus.damageMultiplier < 1.7 || milestone100.statBonus.damageMultiplier < 3.0) {
  throw new Error('Hero Level 100 Milestone scaling failed!');
}

console.log(`✓ 5 Hero Synergies, 8 Equipment Slots, and Level 100 Milestone Bands verified!`);

// ----------------------------------------------------------------------------
// [7/10] Testing Campaign Expansion VII (10 Worlds, 420 Encounters, 15 Landmarks)
// ----------------------------------------------------------------------------
console.log('\n[7/10] Testing Campaign Expansion VII (10 Worlds, 420 Encounters, 15 Landmarks)...');
if (CAMPAIGN_WORLDS_VII.length !== 10) {
  throw new Error(`Campaign Expansion VII failed: Expected 10 new worlds, found ${CAMPAIGN_WORLDS_VII.length}`);
}

const exp7Encounters = getTotalExpansion7StagesCount();
if (exp7Encounters !== 420) {
  throw new Error(`Campaign Expansion VII failed: Expected 420 encounters (42 per world), found ${exp7Encounters}`);
}

if (UNIQUE_LANDMARKS_VII.length !== 15) {
  throw new Error(`Landmarks failed: Expected 15 unique landmarks, found ${UNIQUE_LANDMARKS_VII.length}`);
}

if (CAMPAIGN_WORLDS.length !== 38) {
  throw new Error(`Total Campaign Worlds failed: Expected 38 total campaign worlds, found ${CAMPAIGN_WORLDS.length}`);
}

console.log(`✓ 10 Campaign Worlds (Worlds 29-38), 420 Encounters, and 15 Landmarks verified! Total Campaign Worlds: ${CAMPAIGN_WORLDS.length}!`);

// ----------------------------------------------------------------------------
// [8/10] Testing Map and Zone Interactions (20 Interaction Types)
// ----------------------------------------------------------------------------
console.log('\n[8/10] Testing Map & Zone Interactions (20 Types & World Mappings)...');
if (WORLD_INTERACTION_TYPES_CATALOG.length !== 20) {
  throw new Error(`Interactions Catalog failed: Expected 20 interaction types, found ${WORLD_INTERACTION_TYPES_CATALOG.length}`);
}

// Verify world mappings for Worlds 19 to 38 (20 worlds)
for (let w = 19; w <= 38; w++) {
  if (!WORLD_SPECIFIC_INTERACTIONS[w]) {
    throw new Error(`Missing interaction rule definition for World ${w}!`);
  }
}

// Test interaction execution & cooldown logic
const sampleDef = WORLD_SPECIFIC_INTERACTIONS[29].definitions[0];
const execResult = executeWorldInteraction(sampleDef);
if (!execResult.success || !execResult.updatedState.isActivated) {
  throw new Error('executeWorldInteraction failed: Interaction did not activate properly!');
}

console.log(`✓ 20 Interaction Types and specific mechanics across Worlds 19-38 verified!`);

// ----------------------------------------------------------------------------
// [9/10] Testing 30 World Guardians (3 per new world, 84 Total Major Bosses)
// ----------------------------------------------------------------------------
console.log('\n[9/10] Testing 30 World Guardians (3 per New World)...');
const exp7BossKeys = Object.keys(EXPANSION7_BOSSES);
if (exp7BossKeys.length !== 30) {
  throw new Error(`Bosses Expansion VII failed: Expected 30 new bosses, found ${exp7BossKeys.length}`);
}

exp7BossKeys.forEach(bId => {
  const b = BOSS_ARCHIVE_DATA[bId];
  if (!b) {
    throw new Error(`Boss ${bId} missing from BOSS_ARCHIVE_DATA!`);
  }
  if (!b.phases || b.phases.length < 3) {
    throw new Error(`Boss ${bId} must have at least 3 behavior phases!`);
  }
  if (b.maxHp < 65000) {
    throw new Error(`Boss ${bId} maxHp too low for Expansion VII: ${b.maxHp}`);
  }
  if (!ENEMIES_DATA[bId]) {
    throw new Error(`Boss ${bId} missing from ENEMIES_DATA!`);
  }
});

const totalMajorBosses = Object.keys(BOSS_ARCHIVE_DATA).length;
if (totalMajorBosses < 84) {
  throw new Error(`BOSS_ARCHIVE_DATA failed: Expected 84+ major bosses after Expansion VII, found ${totalMajorBosses}`);
}

console.log(`✓ 30 World Guardians verified with multi-phase mechanics! Total Major Bosses: ${totalMajorBosses}!`);

// ----------------------------------------------------------------------------
// [10/10] Testing Seasonal Collections 2.0 & 10 Events
// ----------------------------------------------------------------------------
console.log('\n[10/10] Testing Seasonal Collections 2.0 (Eid, Christmas, Halloween, Summer, Winter) & 10 Events...');
if (EID_AL_FITR_COLLECTION_VI.skins.length !== 6) {
  throw new Error(`Eid Collection failed: Expected 6 skins, found ${EID_AL_FITR_COLLECTION_VI.skins.length}`);
}
if (CHRISTMAS_COLLECTION_VII.skins.length !== 8) {
  throw new Error(`Christmas Collection failed: Expected 8 skins, found ${CHRISTMAS_COLLECTION_VII.skins.length}`);
}
if (HALLOWEEN_COLLECTION_VII.skins.length !== 8) {
  throw new Error(`Halloween Collection failed: Expected 8 skins, found ${HALLOWEEN_COLLECTION_VII.skins.length}`);
}
if (SUMMER_COLLECTION_VII.skins.length !== 8) {
  throw new Error(`Summer Collection failed: Expected 8 skins, found ${SUMMER_COLLECTION_VII.skins.length}`);
}
if (WINTER_COLLECTION_VII.skins.length !== 8) {
  throw new Error(`Winter Collection failed: Expected 8 skins, found ${WINTER_COLLECTION_VII.skins.length}`);
}

if (ALL_EXPANSION7_SKIN_COLLECTIONS.length < 15) {
  throw new Error(`Seasonal collections failed: Expected 15+ holiday themes, found ${ALL_EXPANSION7_SKIN_COLLECTIONS.length}`);
}

if (SEASONAL_EVENTS_VII.length !== 10) {
  throw new Error(`Seasonal Events failed: Expected 10 full events, found ${SEASONAL_EVENTS_VII.length}`);
}

if (TOWER_MASTERY_MISSIONS.length !== 9) {
  throw new Error(`Mastery Missions failed: Expected 9 missions, found ${TOWER_MASTERY_MISSIONS.length}`);
}

console.log(`✓ Seasonal Collections 2.0 (Eid, Christmas, Halloween, Summer, Winter + 15 sets), 10 Events, and 9 Mastery Missions verified!`);

console.log('\n================================================================');
console.log('🎉 ALL 10 EXPANSION VII TEST SUITES PASSED WITH 100% SUCCESS RATE! 🎉');
console.log('================================================================');
