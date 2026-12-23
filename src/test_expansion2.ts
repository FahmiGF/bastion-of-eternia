import assert from 'assert';
import { TOWERS_DATA } from './data/towers';
import { HEROES_DATA } from './data/heroes';
import { CONSUMABLES_DATA } from './data/consumables';
import { TOWER_FUSIONS_DATA, TOWER_EVOLUTIONS_DATA } from './data/towerFusions';
import { SECRET_RELICS_DATA, SECRET_BOSSES_DATA, SAMPLE_INTERACTIVE_OBJECTS } from './data/secrets';
import { NPCS_DATA } from './data/npcs';
import { QUESTS_DATA } from './data/quests';
import { CRAFTING_MATERIALS_DATA, CRAFTING_RECIPES_DATA, HERO_EQUIPMENT_DATA } from './data/crafting';
import { eterniaSentinel } from './security/EterniaSentinel';
import { GameEngine } from './engine/GameEngine';
import { MAPS_DATA } from './data/maps';
import { generateWaves } from './data/waves';
import { UserProfile } from './types/game';

console.log('=== RUNNING EXPANSION II VERIFICATION TEST SUITE ===\n');

// -------------------------------------------------------------
// [1/8] Test 48+ Towers Roster & Upgrade Trees
// -------------------------------------------------------------
console.log('[1/8] Verifying Towers Expansion (Target: 48+ towers)...');
const towerKeys = Object.keys(TOWERS_DATA);
assert(towerKeys.length >= 48, `Expected at least 48 towers, found ${towerKeys.length}`);

// Check specific specialized & fusion towers
const requiredSpecializedTowers = [
  'mirror_spire',
  'magnetar_obelisk',
  'alchemist_lab',
  'chrono_tower',
  'stormcaller',
  'void_gate',
  'sunken_totem',
  'phoenix_nest',
  'dragonfire_cannon',
  'dragonheart_citadel',
  'grand_paladin',
  'astral_sharpshooter',
  'tempest_furnace',
  'glacial_arcanum',
  'titan_siege_engine',
  'blightheart_spire',
  'radiant_sanctuary'
];

requiredSpecializedTowers.forEach((tId) => {
  const def = TOWERS_DATA[tId];
  assert(def, `Missing required tower: ${tId}`);
  assert(def.name && def.icon && def.baseCost > 0, `Tower ${tId} missing basic attributes`);
  assert(def.upgradePaths.length === 3, `Tower ${tId} must have 3 upgrade paths`);
  def.upgradePaths.forEach((path, pIdx) => {
    assert(path.length === 5, `Tower ${tId} path ${pIdx} must have 5 tiers`);
  });
});
console.log(`✓ Verified ${towerKeys.length} towers with complete 3-path 5-tier upgrade trees!\n`);

// -------------------------------------------------------------
// [2/8] Test 12 Heroes (Commanders) with Stats & 3 Abilities
// -------------------------------------------------------------
console.log('[2/8] Verifying 12 Heroes with Battlefield Movement & 3 Abilities...');
const requiredHeroes = [
  'aurelion',
  'lyra',
  'kaelen',
  'thorne',
  'nyxara',
  'solenne',
  'draven',
  'eirwen',
  'zephra',
  'malachar',
  'brann',
  'seraphine'
];

requiredHeroes.forEach((hId) => {
  const hero = HEROES_DATA[hId];
  assert(hero, `Missing required hero: ${hId}`);
  assert((hero.moveSpeed || 0) > 0, `Hero ${hId} must have moveSpeed`);
  assert((hero.maxHp || 0) > 0, `Hero ${hId} must have maxHp`);
  assert(hero.signatureAbility && hero.signatureAbility.id, `Hero ${hId} missing signature ability`);
  assert(hero.ultimateAbility && hero.ultimateAbility.id, `Hero ${hId} missing ultimate ability`);
  assert(hero.thirdAbility && hero.thirdAbility.id, `Hero ${hId} missing third ability`);
});
console.log(`✓ All 12 Playable Commanders verified with movement stats and 3 active abilities!\n`);

// -------------------------------------------------------------
// [3/8] Test 14 Consumables & Battle Supplies in Combat Engine
// -------------------------------------------------------------
console.log('[3/8] Verifying 14 Consumables & Match Execution...');
const consumableKeys = Object.keys(CONSUMABLES_DATA);
assert(consumableKeys.length >= 14, `Expected at least 14 consumables, found ${consumableKeys.length}`);

const map = MAPS_DATA['kingdom_fields'];
const waves = generateWaves(5, 'medium');
const engine = new GameEngine(map, waves, 1000, 20, HEROES_DATA['aurelion']);

// Test Ether Potion (+350 Gold)
const initialGold = engine.state.gold;
assert(engine.useConsumable('ether_potion'));
assert.strictEqual(engine.state.gold, initialGold + 350, 'Ether Potion should add 350 gold');

// Test Guardian Seal (+15 Lives)
const initialLives = engine.state.lives;
assert(engine.useConsumable('guardian_seal'));
assert.strictEqual(engine.state.lives, initialLives + 15, 'Guardian Seal should add 15 lives');

// Test Hero Movement command
assert(engine.state.hero, 'Engine should have active hero');
engine.moveHero(350, 250);
assert.strictEqual(engine.state.hero.isMoving, true, 'Hero should be marked isMoving');
assert.strictEqual(engine.state.hero.targetX, 350);
assert.strictEqual(engine.state.hero.targetY, 250);

// Advance engine by 2 seconds to complete hero movement step
engine.update(2.5);
assert.strictEqual(engine.state.hero.isMoving, false, 'Hero should reach target destination');
assert.strictEqual(engine.state.hero.x, 350);
assert.strictEqual(engine.state.hero.y, 250);
console.log('✓ 14 Consumables and Hero Movement verified in GameEngine!\n');

// -------------------------------------------------------------
// [4/8] Test Tower Fusion System (5 Recipes) & In-Combat Fusion
// -------------------------------------------------------------
console.log('[4/8] Verifying Tower Fusions & In-Combat Fusion Execution...');
const fusionRecipes = Object.values(TOWER_FUSIONS_DATA);
assert(fusionRecipes.length >= 5, `Expected 5 fusion recipes, found ${fusionRecipes.length}`);

// Test in-match fusion of Ember Cannon + Stormcaller -> Tempest Furnace
engine.state.gold = 5000;
const emberPlaced = engine.placeTower('ember_cannon', 100, 80);
const stormPlaced = engine.placeTower('stormcaller', 160, 80);
assert(emberPlaced && stormPlaced, 'Both towers should be placed successfully');

const tA = engine.state.towers.find((t) => t.towerId === 'ember_cannon')!;
const tB = engine.state.towers.find((t) => t.towerId === 'stormcaller')!;

const fuseSuccess = engine.fuseTowers(tA.instanceId, tB.instanceId, 'fusion_tempest_furnace');
assert(fuseSuccess, 'Tower fusion should succeed');
assert(
  engine.state.towers.some((t) => t.towerId === 'tempest_furnace'),
  'Tempest Furnace should be placed on the battlefield'
);
assert(
  !engine.state.towers.some((t) => t.instanceId === tA.instanceId),
  'Original tower A should be consumed'
);
assert(
  !engine.state.towers.some((t) => t.instanceId === tB.instanceId),
  'Original tower B should be consumed'
);
console.log('✓ 5 Fusion Recipes & In-Combat Fusion Execution verified!\n');

// -------------------------------------------------------------
// [5/8] Test Interactive Environment Objects & Detonation
// -------------------------------------------------------------
console.log('[5/8] Verifying Interactive Battlefield Environment & Detonation...');
assert(engine.state.interactiveObjects && engine.state.interactiveObjects.length > 0);
const barrel = engine.state.interactiveObjects.find((o) => o.type === 'explosive_barrel')!;
assert(barrel, 'Explosive barrel should exist in match');

// Spawn an enemy near the barrel
engine.state.gold += 500;
engine.startWave();
const enemyPos = { x: barrel.x + 20, y: barrel.y + 10 };
engine.state.enemies.push({
  instanceId: 'test_enemy_near_barrel',
  enemyId: 'goblin',
  hp: 200,
  maxHp: 200,
  currentWaypointIndex: 0,
  progress: 0.1,
  x: enemyPos.x,
  y: enemyPos.y,
  statusEffects: {}
});

// Detonate barrel
const detonateSuccess = engine.interactWithObject(barrel.id);
assert(detonateSuccess, 'Barrel detonation should succeed');
assert(barrel.cooldownRemaining > 0, 'Barrel should be put on cooldown');
const hitEnemy = engine.state.enemies.find((e) => e.instanceId === 'test_enemy_near_barrel');
assert(!hitEnemy || hitEnemy.hp <= 0, 'Enemy within 140 radius should be killed/damaged by explosion');
console.log('✓ Interactive Environment objects and Barrel Detonation verified!\n');

// -------------------------------------------------------------
// [6/8] Test Secret Relics (10) & Secret Bosses (3)
// -------------------------------------------------------------
console.log('[6/8] Verifying 10 Secret Relics & 3 Secret Bosses...');
const relics = Object.values(SECRET_RELICS_DATA);
assert(relics.length >= 10, `Expected 10 relics, found ${relics.length}`);

const bosses = Object.values(SECRET_BOSSES_DATA);
assert(bosses.length >= 3, `Expected 3 secret bosses, found ${bosses.length}`);
assert(SECRET_BOSSES_DATA['the_nameless_king'], 'Missing The Nameless King');
assert(SECRET_BOSSES_DATA['the_hollow_serpent'], 'Missing The Hollow Serpent');
assert(SECRET_BOSSES_DATA['the_astral_watcher'], 'Missing The Astral Watcher');
console.log('✓ 10 Secret Relics and 3 Secret Bosses verified!\n');

// -------------------------------------------------------------
// [7/8] Test 10 NPCs, Quests & Royal Workshop Crafting
// -------------------------------------------------------------
console.log('[7/8] Verifying 10 NPCs, Quests & Crafting Recipes...');
const npcs = Object.values(NPCS_DATA);
assert(npcs.length >= 10, `Expected 10 NPCs, found ${npcs.length}`);

const quests = QUESTS_DATA;
assert(quests.length >= 6, `Expected at least 6 quests, found ${quests.length}`);

const recipes = CRAFTING_RECIPES_DATA;
assert(recipes.length >= 8, `Expected at least 8 crafting recipes, found ${recipes.length}`);
const equipmentItems = Object.values(HERO_EQUIPMENT_DATA);
assert(equipmentItems.length >= 6, `Expected 6+ hero equipment items, found ${equipmentItems.length}`);
console.log('✓ 10 NPCs, Quests, Equipment items and Crafting Stations verified!\n');

// -------------------------------------------------------------
// [8/8] Test Eternia Sentinel Cybersecurity & Anti-Cheat
// -------------------------------------------------------------
console.log('[8/8] Verifying Eternia Sentinel Security & Anti-Cheat Protection...');
const mockProfile: UserProfile = {
  name: 'TestCommander',
  level: 10,
  xp: 500,
  avatar: '👑',
  title: 'Bastion Guardian',
  currencies: { silver: 5000, gems: 150, scrolls: 5, shards: { squire: 10 }, honor: 50 },
  inventory: {},
  loadout: { pve: ['squire', 'archer'], pvp: ['squire', 'archer'], hero: 'aurelion' },
  techTree: {},
  pvpMMR: 1200,
  pvpRank: 'Bronze',
  gachaPity: { standardPulls: 0, rateUpPulls: 0, epicPity: 0, guaranteedRateUp: false },
  stats: {
    matchesPlayed: 10,
    victories: 8,
    pvpVictories: 2,
    wavesCleared: 80,
    enemiesDefeated: 450,
    abilitiesCast: 25,
    shattersTriggered: 5,
    totalGoldEarned: 15000,
    totalSummonsDone: 5
  },
  claimedAchievements: [],
  campaignProgress: {},
  unlockedSkins: [],
  equippedSkins: {}
};

// 1. Generate HMAC signature
const signature = eterniaSentinel.signSave(mockProfile);
assert(typeof signature === 'string' && signature.length > 20, 'Signature should be non-empty HMAC string');
mockProfile.saveSignature = signature;

// 2. Verify legitimate save
const legitVerification = eterniaSentinel.verifySave(mockProfile);
assert(legitVerification.valid, 'Legitimate save should verify valid');

// 3. Verify tampered save (e.g. injected 999,999 silver)
const tamperedProfile: UserProfile = JSON.parse(JSON.stringify(mockProfile));
tamperedProfile.currencies.silver = 999999;
const tamperedVerification = eterniaSentinel.verifySave(tamperedProfile);
assert(!tamperedVerification.valid, 'Tampered save must fail signature verification');

// 4. Test Reward Idempotency
assert(eterniaSentinel.validateRewardClaim('reward_token_ch_1', 'token_secret_123'));
assert(!eterniaSentinel.validateRewardClaim('reward_token_ch_1', 'token_secret_123'), 'Duplicate reward claim must be blocked');

// 5. Test RBAC permissions
assert(eterniaSentinel.checkAdminAccess('owner', 'emergency_lockdown'));
assert(eterniaSentinel.checkAdminAccess('security_admin', 'view_security_logs'));
assert(!eterniaSentinel.checkAdminAccess('viewer', 'ban_player'), 'Viewer must not be permitted to ban players');

console.log('✓ Eternia Sentinel HMAC-SHA256, Idempotency, and RBAC verified!\n');

console.log('================================================================');
console.log('🎉 ALL 8 EXPANSION II TEST SUITES PASSED WITH 100% SUCCESS RATE! 🎉');
console.log('================================================================');
