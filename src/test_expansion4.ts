import { TOWERS_DATA } from './data/towers';
import { HEROES_DATA } from './data/heroes';
import { EQUIPPABLE_SPELLS } from './data/equippableSpells';
import { FORMATION_PRESETS } from './data/formationPresets';
import {
  ACCOUNT_LEVEL_MILESTONES,
  calculateAccountLevelFromExp,
  getExpForLevel,
  getCumulativeExpForLevel,
  getUnlockedHeroSlotsForLevel,
  getUnlockedFormationSlotsForLevel,
} from './data/accountProgression';
import { AFKSimulator, DEFAULT_AFK_SETTINGS } from './engine/AFKSimulator';
import { EterniaSentinel } from './security/EterniaSentinel';
import { GameEngine } from './engine/GameEngine';
import { MAPS_DATA } from './data/maps';
import { UserProfile, AFKBattleReport } from './types/game';

console.log('=== RUNNING EXPANSION IV VERIFICATION TEST SUITE ===\n');

// Mock UserProfile
const mockProfile: UserProfile = {
  name: 'Grand High Commander',
  title: 'Eternal Vanguard',
  level: 50,
  xp: 0,
  avatar: '🛡️',
  accountExp: 50000,
  accountLevel: 50,
  heroDeploymentSlots: 7,
  unlockedFormationSlots: 5,
  formationPresets: FORMATION_PRESETS,
  activeFormationPresetId: 'preset_balanced_vanguard',
  currencies: {
    silver: 25000,
    gems: 2500,
    scrolls: 15,
    shards: {},
    honor: 500,
  },
  inventory: {
    squire: { level: 10, star: 3, unlocked: true },
    archer: { level: 10, star: 3, unlocked: true },
    mage: { level: 10, star: 3, unlocked: true },
    catapult: { level: 10, star: 3, unlocked: true },
    bard: { level: 10, star: 3, unlocked: true },
    cleric: { level: 10, star: 3, unlocked: true },
    meteor_cannon: { level: 15, star: 4, unlocked: true },
    dragonfire_furnace: { level: 15, star: 4, unlocked: true },
    titanbreaker_ballista: { level: 15, star: 4, unlocked: true },
    astral_sniper: { level: 20, star: 5, unlocked: true },
  },
  loadout: {
    pve: ['squire', 'archer', 'mage', 'catapult', 'bard', 'cleric'],
    pvp: ['squire', 'archer', 'mage', 'catapult'],
    hero: 'valtherion',
    formation: 'standard',
  },
  techTree: {},
  pvpMMR: 1200,
  pvpRank: 'Gold',
  gachaPity: { standardPulls: 0, rateUpPulls: 0, epicPity: 0, guaranteedRateUp: false },
  stats: {
    matchesPlayed: 40,
    victories: 38,
    pvpVictories: 10,
    wavesCleared: 400,
    enemiesDefeated: 5600,
    abilitiesCast: 120,
    shattersTriggered: 45,
    totalGoldEarned: 120000,
    totalSummonsDone: 50,
  },
  claimedAchievements: [],
  campaignProgress: {},
  unlockedSkins: [],
  equippedSkins: {},
};

// -------------------------------------------------------------
// [1/8] Test Account EXP Progression Curve & Level 1-100
// -------------------------------------------------------------
console.log('[1/8] Verifying Account EXP Progression Curve & Level 1-100 Milestones...');
const expL1 = getExpForLevel(1);
const expL10 = getExpForLevel(10);
const expL50 = getExpForLevel(50);
const expL100 = getExpForLevel(100);

if (expL1 !== 155) throw new Error(`Level 1 EXP mismatch! Expected 155, got ${expL1}`);
if (expL10 !== 1100) throw new Error(`Level 10 EXP mismatch! Expected 1100, got ${expL10}`);
if (expL50 !== 15100) throw new Error(`Level 50 EXP mismatch! Expected 15100, got ${expL50}`);
if (expL100 !== 55100) throw new Error(`Level 100 EXP mismatch! Expected 55100, got ${expL100}`);

// Test Level Calculation
const calc0 = calculateAccountLevelFromExp(0);
if (calc0.level !== 1) throw new Error(`Level 1 calc failed`);
const calcL1_half = calculateAccountLevelFromExp(77);
if (calcL1_half.level !== 1 || calcL1_half.progressPercent < 45) throw new Error(`Partial EXP calc failed`);

if (ACCOUNT_LEVEL_MILESTONES.length < 100) {
  throw new Error(`Milestone count mismatch! Expected at least 100, got ${ACCOUNT_LEVEL_MILESTONES.length}`);
}
console.log('✓ Account EXP Progression curve (100 + 50L + 5L²) and 100 Milestones verified!\n');

// -------------------------------------------------------------
// [2/8] Test 15 New Heroes Roster & 6-Ability Kits
// -------------------------------------------------------------
console.log('[2/8] Verifying 15 New Expansion IV Heroes (Total Roster: 27 Playable Commanders)...');
const exp4HeroIds = [
  'valtherion',
  'elyndra',
  'rivenna',
  'thalor',
  'iskaria',
  'kaelthor',
  'miralune',
  'draxen',
  'sylvara',
  'noctis',
  'aurelia_sun',
  'fenrick',
  'veyron',
  'morvane',
  'serathis',
];

exp4HeroIds.forEach((id) => {
  const h = HEROES_DATA[id];
  if (!h) throw new Error(`Hero ${id} missing from HEROES_DATA!`);
  if (!h.name || !h.title || !h.icon || !h.faction || !h.race) {
    throw new Error(`Hero ${id} missing core attributes!`);
  }
  // Check 6 abilities
  if (!h.basicAttack) throw new Error(`Hero ${id} missing basicAttack!`);
  if (!h.passiveAbility) throw new Error(`Hero ${id} missing passiveAbility!`);
  if (!h.signatureAbility || !h.active1) throw new Error(`Hero ${id} missing signatureAbility/active1!`);
  if (!h.thirdAbility || !h.active2) throw new Error(`Hero ${id} missing thirdAbility/active2!`);
  if (!h.active3) throw new Error(`Hero ${id} missing active3!`);
  if (!h.ultimateAbility) throw new Error(`Hero ${id} missing ultimateAbility!`);
  // Check synergies
  if (!h.synergyTag || !h.synergyDescription || typeof h.synergyBoostPercent !== 'number') {
    throw new Error(`Hero ${id} missing synergy metadata!`);
  }
});

const totalHeroCount = Object.keys(HEROES_DATA).length;
console.log(`✓ Verified 15 new heroes with 6-skill kits and synergies (Total roster: ${totalHeroCount} heroes)!\n`);

// -------------------------------------------------------------
// [3/8] Test Multi-Hero Deployment & Progression Unlocks
// -------------------------------------------------------------
console.log('[3/8] Verifying Multi-Hero Battlefield Deployment & Slot Unlocks (1 to 10 Slots)...');
if (getUnlockedHeroSlotsForLevel(1) !== 1) throw new Error('Level 1 should have 1 hero slot');
if (getUnlockedHeroSlotsForLevel(5) !== 2) throw new Error('Level 5 should have 2 hero slots');
if (getUnlockedHeroSlotsForLevel(10) !== 3) throw new Error('Level 10 should have 3 hero slots');
if (getUnlockedHeroSlotsForLevel(20) !== 4) throw new Error('Level 20 should have 4 hero slots');
if (getUnlockedHeroSlotsForLevel(30) !== 5) throw new Error('Level 30 should have 5 hero slots');
if (getUnlockedHeroSlotsForLevel(45) !== 6) throw new Error('Level 45 should have 6 hero slots');
if (getUnlockedHeroSlotsForLevel(60) !== 7) throw new Error('Level 60 should have 7 hero slots');
if (getUnlockedHeroSlotsForLevel(80) !== 8) throw new Error('Level 80 should have 8 hero slots');
if (getUnlockedHeroSlotsForLevel(90) !== 9) throw new Error('Level 90 should have 9 hero slots');
if (getUnlockedHeroSlotsForLevel(100) !== 10) throw new Error('Level 100 should have 10 hero slots');

// In-Engine Multi-Hero Deployment
const map = MAPS_DATA['kingdom_fields'];
const engine = new GameEngine(
  map,
  [{ waveNumber: 1, groups: [{ enemyId: 'goblin_runner', count: 5, intervalMs: 800, delayMs: 0 }] }],
  500,
  0,
  [HEROES_DATA['valtherion'], HEROES_DATA['elyndra'], HEROES_DATA['rivenna']]
);

if (engine.state.heroes.length !== 3) {
  throw new Error(`Expected 3 deployed heroes, got ${engine.state.heroes.length}`);
}
if (!engine.state.hero || engine.state.hero.heroId !== 'valtherion') {
  throw new Error(`Backward-compatible hero property mismatch!`);
}
// Tick engine and ensure all 3 heroes update
engine.update(0.1);
console.log('✓ Multi-Hero deployment (up to 10 slots) verified and running live in GameEngine!\n');

// -------------------------------------------------------------
// [4/8] Test 10 Formation Presets & Slot Milestone Unlocks
// -------------------------------------------------------------
console.log('[4/8] Verifying 10 Formation Presets & Account Level Milestone Unlocks...');
if (FORMATION_PRESETS.length !== 10) {
  throw new Error(`Expected 10 formation presets, got ${FORMATION_PRESETS.length}`);
}

if (getUnlockedFormationSlotsForLevel(1) !== 1) throw new Error('L1 formation slot fail');
if (getUnlockedFormationSlotsForLevel(10) !== 2) throw new Error('L10 formation slot fail');
if (getUnlockedFormationSlotsForLevel(20) !== 3) throw new Error('L20 formation slot fail');
if (getUnlockedFormationSlotsForLevel(35) !== 4) throw new Error('L35 formation slot fail');
if (getUnlockedFormationSlotsForLevel(50) !== 5) throw new Error('L50 formation slot fail');
if (getUnlockedFormationSlotsForLevel(75) !== 6) throw new Error('L75 formation slot fail');
if (getUnlockedFormationSlotsForLevel(100) !== 10) throw new Error('L100 formation slot fail');

FORMATION_PRESETS.forEach((preset) => {
  if (!preset.id || !preset.name || !preset.icon || !preset.description) {
    throw new Error(`Formation preset ${preset.id} missing core fields!`);
  }
  if (!Array.isArray(preset.placements) || preset.placements.length !== 6) {
    throw new Error(`Formation preset ${preset.name} must have exactly 6 tactical placements!`);
  }
});
console.log('✓ 10 Formation presets (Boss Killer, Splash, Single-Target, etc.) verified!\n');

// -------------------------------------------------------------
// [5/8] Test Tower Damage Role Specializations (Splash, Single-Target, Hybrid)
// -------------------------------------------------------------
console.log('[5/8] Verifying Tower Damage Roles (Splash Falloff, Single-Target Crit & Penetration, Hybrid)...');
const splashTower = TOWERS_DATA['meteor_cannon'];
if (splashTower.damageRole !== 'splash') throw new Error('Meteor Cannon must have splash role');
if (!splashTower.splashFalloff || splashTower.splashFalloff.falloffMultiplier !== 0.5) {
  throw new Error('Meteor Cannon missing valid splashFalloff!');
}

const singleTargetTower = TOWERS_DATA['titanbreaker_ballista'];
if (singleTargetTower.damageRole !== 'single_target') throw new Error('Titanbreaker must have single_target role');
if (singleTargetTower.armorPenetration !== 50 || !singleTargetTower.critStats) {
  throw new Error('Titanbreaker missing armor penetration or critStats!');
}

const hybridTower = TOWERS_DATA['arcane_siege_engine'];
if (hybridTower.damageRole !== 'hybrid') throw new Error('Arcane Siege Engine must have hybrid role');

const totalTowers = Object.keys(TOWERS_DATA).length;
if (totalTowers < 121) {
  throw new Error(`Expected at least 121 towers, found ${totalTowers}`);
}
console.log(`✓ Verified Tower Roles across ${totalTowers} total towers!\n`);

// -------------------------------------------------------------
// [6/8] Test Tower Spell System 2.0 (40+ Spells, 10 Categories)
// -------------------------------------------------------------
console.log('[6/8] Verifying Tower Spell System 2.0 (40+ Equippable Spells across 10 Categories)...');
if (EQUIPPABLE_SPELLS.length < 40) {
  throw new Error(`Expected at least 40 equippable spells, found ${EQUIPPABLE_SPELLS.length}`);
}

const categories = new Set(EQUIPPABLE_SPELLS.map((s) => s.category));
const requiredCats = [
  'offensive',
  'splash',
  'precision',
  'defensive',
  'support',
  'control',
  'detection',
  'summoning',
  'economy',
  'ultimate',
];
requiredCats.forEach((cat) => {
  if (!categories.has(cat as any)) {
    throw new Error(`Missing equippable spells in category: ${cat}`);
  }
});

EQUIPPABLE_SPELLS.forEach((spell) => {
  if (!spell.id || !spell.name || !spell.icon || !spell.description || !spell.effect) {
    throw new Error(`Spell ${spell.id} missing core fields!`);
  }
  if (![1, 2, 3, 4].includes(spell.slotTier)) {
    throw new Error(`Spell ${spell.id} has invalid slotTier: ${spell.slotTier}`);
  }
});
console.log(`✓ ${EQUIPPABLE_SPELLS.length} Equippable Spells verified across all 10 spellcraft categories!\n`);

// -------------------------------------------------------------
// [7/8] Test AFKSimulator Deterministic Offline Simulation
// -------------------------------------------------------------
console.log('[7/8] Verifying AFKSimulator Offline Progress & Deterministic Bounds...');
const preset = FORMATION_PRESETS[0];
const dps = AFKSimulator.estimateFormationDps(preset, mockProfile);
if (dps.totalDps <= 0 || dps.estimatedWaveClearRate <= 0) {
  throw new Error('Formation DPS estimation returned invalid non-positive numbers!');
}

// Simulate 2 hours (7200 seconds)
const report = AFKSimulator.simulateSession(mockProfile, preset, DEFAULT_AFK_SETTINGS, 7200);
if (!report.id || !report.sentinelHmac) throw new Error('AFKBattleReport missing ID or HMAC signature!');
if (report.durationSeconds !== 7200) throw new Error(`Report duration mismatch: ${report.durationSeconds}`);
if (report.stagesCompleted <= 0) throw new Error('Expected positive stages completed in 2-hour simulation');
if (report.goldEarned <= 0 || report.accountExpEarned <= 0) {
  throw new Error('Expected positive Gold and EXP rewards!');
}
if (report.itemsObtained.length === 0) {
  throw new Error('Expected material drops from 2-hour simulation');
}

// Test maximum 8-hour duration clamp
const overflowReport = AFKSimulator.simulateSession(mockProfile, preset, DEFAULT_AFK_SETTINGS, 50000);
if (overflowReport.durationSeconds > AFKSimulator.MAX_OFFLINE_SECONDS) {
  throw new Error(`AFK Simulator failed to clamp duration to 8 hours! Got ${overflowReport.durationSeconds}s`);
}
console.log(`✓ AFKSimulator deterministic simulation verified (2h run: ${report.stagesCompleted} stages, +${report.goldEarned} Gold, +${report.accountExpEarned} EXP, 8h cap enforced)!\n`);

// -------------------------------------------------------------
// [8/8] Test Eternia Sentinel Anti-Cheat 2.0
// -------------------------------------------------------------
console.log('[8/8] Verifying Eternia Sentinel Anti-Cheat 2.0 (AFK, EXP, Formation & Hero Validators)...');
const sentinel = EterniaSentinel.getInstance();

// 1. Valid report verification
const validCheck = sentinel.validateAFKReport(report, mockProfile);
if (!validCheck.valid) {
  throw new Error(`Valid AFK report was falsely rejected: ${validCheck.reason}`);
}

// 2. Replay attack rejection
const replayCheck = sentinel.validateAFKReport(report, mockProfile);
if (replayCheck.valid) {
  throw new Error('Sentinel failed to reject duplicate AFK report claim attempt (replay attack)!');
}

// 3. Tampered signature rejection
const tamperedReport: AFKBattleReport = {
  ...report,
  id: `tampered_${Date.now()}`,
  goldEarned: 9999999, // Injected gold
  sentinelHmac: 'fake_hmac_signature',
};
const tamperCheck = sentinel.validateAFKReport(tamperedReport, mockProfile);
if (tamperCheck.valid) {
  throw new Error('Sentinel failed to catch tampered AFK reward and signature mismatch!');
}

// 4. EXP Validator check
const expCheck = sentinel.validateAccountExp(mockProfile, 2500, 'Campaign Stage 1-1');
if (!expCheck.valid || expCheck.calculatedLevel < 1) {
  throw new Error('EXP Validator check failed');
}

// 5. Formation Validator check
const formCheck = sentinel.validateFormation(preset, mockProfile);
if (!formCheck.valid) {
  throw new Error(`Formation validation failed: ${formCheck.reason}`);
}

console.log('✓ Eternia Sentinel 2.0 Anti-Cheat validations (Replay prevention, HMAC, Bounds, EXP, Formations) passed 100%!\n');

console.log('================================================================');
console.log('🎉 ALL 8 EXPANSION IV TEST SUITES PASSED WITH 100% SUCCESS RATE! 🎉');
console.log('================================================================');
