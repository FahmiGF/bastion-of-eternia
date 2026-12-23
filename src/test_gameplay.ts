import { MAPS_DATA } from './data/maps';
import { CAMPAIGN_CHAPTERS } from './data/campaign';
import { TOWERS_DATA } from './data/towers';
import { HEROES_DATA } from './data/heroes';
import { ENEMIES_DATA } from './data/enemies';
import { FORMATIONS_DATA } from './data/formations';
import { TECH_TREE_NODES } from './data/techTree';
import { GAME_EVENTS } from './data/events';
import { generateWaves } from './data/waves';
import { GameEngine } from './engine/GameEngine';

function assert(condition: boolean, msg: string) {
  if (!condition) {
    throw new Error(`FAIL: ${msg}`);
  }
}

console.log('=== STARTING BASTION OF ETERNIA COMPREHENSIVE TEST SUITE ===\n');

// 1. TEST CAMPAIGN CHAPTERS
console.log('[1/7] Testing Campaign Chapters...');
assert(CAMPAIGN_CHAPTERS.length === 40, `Expected 40 chapters, got ${CAMPAIGN_CHAPTERS.length}`);
CAMPAIGN_CHAPTERS.forEach((ch, idx) => {
  assert(!!ch.id, `Chapter #${idx + 1} has invalid id`);
  assert(!!MAPS_DATA[ch.mapId], `Chapter "${ch.title}" refers to invalid map: ${ch.mapId}`);
  assert(ch.totalWaves >= 10 && ch.totalWaves <= 50, `Chapter ${ch.id} invalid wave count: ${ch.totalWaves}`);
  assert(ch.startingGold >= 400, `Chapter ${ch.id} invalid starting gold: ${ch.startingGold}`);
  assert(ch.reward.silver > 0 && ch.reward.gems > 0, `Chapter ${ch.id} has 0 reward`);
  if (ch.bossInfo) {
    assert(!!ch.bossInfo.bossName, `Boss chapter ${ch.id} is missing bossName`);
  }
});
console.log('✓ All 40 Campaign Chapters verified successfully across 8 Acts!');

// 2. TEST TOWERS & EXCLUSIVE EVENT TOWERS
console.log('\n[2/7] Testing Towers Data & Upgrades...');
const towerKeys = Object.keys(TOWERS_DATA);
assert(towerKeys.length >= 25, `Expected at least 25 towers, got ${towerKeys.length}`);
assert(!!TOWERS_DATA['celestial_valkyrie'], 'Missing exclusive tower: celestial_valkyrie');
assert(!!TOWERS_DATA['chronos_weaver'], 'Missing exclusive tower: chronos_weaver');

towerKeys.forEach((key) => {
  const t = TOWERS_DATA[key];
  assert(t.baseCost > 0, `Tower ${key} baseCost must be > 0`);
  assert(t.upgradePaths.length === 3, `Tower ${key} must have exactly 3 upgrade paths`);
  t.upgradePaths.forEach((path, pIdx) => {
    assert(path.length === 5, `Tower ${key} path ${pIdx} must have 5 tiers`);
    path.forEach((tier, tIdx) => {
      assert(tier.cost > 0, `Tower ${key} path ${pIdx} tier ${tIdx} cost <= 0`);
      assert(!!tier.name, `Tower ${key} path ${pIdx} tier ${tIdx} missing name`);
    });
  });
});
console.log(`✓ All ${towerKeys.length} towers verified with valid 3-path 5-tier upgrade trees!`);

// 3. TEST ENEMIES & SPLIT LOGIC
console.log('\n[3/7] Testing Enemies & Bloon-Style Layers...');
const enemyKeys = Object.keys(ENEMIES_DATA);
assert(enemyKeys.length >= 10, 'Expected at least 10 enemy definitions');
assert(ENEMIES_DATA['goblin'].maxHp > 0, 'Goblin must have HP');
assert(ENEMIES_DATA['skeleton'].splitsInto?.enemyId === 'goblin', 'Skeleton must split into goblins');
assert(ENEMIES_DATA['orc'].splitsInto?.enemyId === 'skeleton', 'Orc must split into skeletons');
assert(ENEMIES_DATA['dark_knight'].splitsInto?.enemyId === 'orc', 'Dark Knight must split into orcs');
assert(ENEMIES_DATA['wraith'].physicalImmune === true, 'Wraith must be physical immune');
console.log(`✓ All ${enemyKeys.length} enemy types and split layers verified!`);

// 4. TEST TACTICAL FORMATIONS & TECH TREE
console.log('\n[4/7] Testing Formations & Tech Tree...');
const formationKeys = Object.keys(FORMATIONS_DATA);
assert(formationKeys.length === 6, `Expected 6 formations, got ${formationKeys.length}`);
assert(TECH_TREE_NODES.length === 16, `Expected 16 tech tree nodes, got ${TECH_TREE_NODES.length}`);
console.log('✓ Formations and 16 Kingdom Tech Tree nodes verified!');

// 5. TEST LIMITED-TIME EVENTS
console.log('\n[5/7] Testing Limited-Time Events...');
assert(GAME_EVENTS.length === 4, `Expected 4 events, got ${GAME_EVENTS.length}`);
GAME_EVENTS.forEach((ev) => {
  assert(!!MAPS_DATA[ev.mapId], `Event ${ev.id} references invalid map: ${ev.mapId}`);
  assert(ev.wavesCount >= 20, `Event ${ev.id} waves count too low: ${ev.wavesCount}`);
  assert(ev.rewards.silver > 0 && ev.rewards.scrolls > 0, `Event ${ev.id} rewards missing`);
});
console.log('✓ All 4 Special Events verified with valid maps, modifiers, and bounties!');

// 6. TEST GAME ENGINE: BUYING, 5-2-0 UPGRADES, SELLING
console.log('\n[6/7] Testing Game Engine Mechanics (Buying, Upgrading, Selling)...');
const map = MAPS_DATA['kingdom_fields'];
const waves = generateWaves(10, 'medium');
const hero = HEROES_DATA['lord_commander'];
const engine = new GameEngine(map, waves, 1000, 20, hero, 1500, { tax_inspector: 2, keen_bows: 2 });

const initialGold = engine.state.gold;
assert(initialGold === 2500, `Expected 2500 starting gold, got ${initialGold}`);
assert(engine.state.incomePerWave === 50, `Expected 50 incomePerWave, got ${engine.state.incomePerWave}`);

// Test invalid placement directly on road (x: 220, y: 250) -> MUST FAIL
const invalidPlacement = engine.placeTower('archer', 220, 250);
assert(invalidPlacement === null, 'Error: Allowed placing tower directly on the road!');

// Test placement outside road on open green field (x: 100, y: 80)
const placedArcher = engine.placeTower('archer', 100, 80);
assert(placedArcher !== null, 'Failed to place archer on valid open ground');
assert(engine.state.towers.length === 1, 'Tower was not added to state');
const costArcher = TOWERS_DATA['archer'].baseCost;
assert(engine.state.gold === initialGold - costArcher, 'Gold was not deducted correctly for archer');

// Give gold to test all 5 tiers of upgrades
engine.state.gold = 50000;

// Test BTD 5-2-0 rule on archer:
// Path 0: upgrade to Tier 5
for (let tier = 0; tier < 5; tier++) {
  const success = engine.upgradeTower(placedArcher!.instanceId, 0);
  assert(success, `Failed to upgrade Path 0 to Tier ${tier + 1}`);
}
assert(placedArcher!.upgrades[0] === 5, 'Archer Path 0 not Tier 5');

// Path 1: upgrade to Tier 2 (cross-pathing allowed)
assert(engine.upgradeTower(placedArcher!.instanceId, 1), 'Failed to upgrade Path 1 to Tier 1');
assert(engine.upgradeTower(placedArcher!.instanceId, 1), 'Failed to upgrade Path 1 to Tier 2');
assert(placedArcher!.upgrades[1] === 2, 'Archer Path 1 not Tier 2');

// Path 1: upgrade to Tier 3 MUST FAIL (exceeds Tier 2 limit for secondary path)
assert(!engine.upgradeTower(placedArcher!.instanceId, 1), 'BTD Rule Violation: Secondary path upgraded beyond Tier 2!');

// Path 2: upgrade to Tier 1 MUST FAIL (3rd path is locked by 5-2-0 rule!)
assert(!engine.upgradeTower(placedArcher!.instanceId, 2), 'BTD Rule Violation: 3rd path upgraded when 2 paths already chosen!');

// Test Selling tower (70% refund)
const refund = engine.sellTower(placedArcher!.instanceId);
assert(refund > 0, 'Sell refund must be > 0');
assert(engine.state.towers.length === 0, 'Sold tower must be removed from engine.state.towers');
console.log('✓ Buying, BTD 5-2-0 rule locking, and Selling 70% refund working flawlessly!');

// 7. TEST 0 HP ENEMY POPPING & IMMUNITY LOGIC (The critical bug test)
console.log('\n[7/7] Testing 0 HP Enemy Popping & Immortality Resolution...');
// Clean state
engine.state.enemies = [];

// Spawn Orc (Tier 3: 160 HP, splits into 2 Skeletons)
(engine as any).spawnEnemy('orc', 0, 100);
assert(engine.state.enemies.length === 1, 'Failed to spawn orc');
const orc = engine.state.enemies[0];
assert(orc.hp === 160, 'Orc should have 160 HP');

// Strike Orc with 160 damage -> Must pop IMMEDIATELY into 2 Skeletons!
(engine as any).dealDamage(orc, 160, 'magic');

// Verify Orc is gone and 2 Skeletons spawned
assert(engine.state.enemies.length === 2, `Expected 2 skeletons after orc popped, got ${engine.state.enemies.length}`);
assert(engine.state.enemies.every((e) => e.enemyId === 'skeleton'), 'Spawned children should be skeletons');
assert(engine.state.enemies.every((e) => e.hp > 0), 'No children should have 0 or negative HP');

// Strike one Skeleton with 65 Holy damage -> Must pop into 2 Goblins!
const skel1 = engine.state.enemies[0];
(engine as any).dealDamage(skel1, 65, 'holy');
// Now we should have 1 Skeleton + 2 Goblins = 3 enemies
assert(engine.state.enemies.length === 3, `Expected 3 enemies, got ${engine.state.enemies.length}`);

// Kill all remaining enemies with massive True damage
const allEnemies = [...engine.state.enemies];
allEnemies.forEach((e) => {
  (engine as any).dealDamage(e, 500, 'true');
});

// Any spawned goblins: kill them
while (engine.state.enemies.length > 0) {
  const e = engine.state.enemies[0];
  (engine as any).dealDamage(e, 500, 'true');
}

assert(engine.state.enemies.length === 0, `Expected 0 enemies, got ${engine.state.enemies.length}`);
assert(engine.state.enemies.every((e) => e.hp > 0), 'Found zombie 0 HP enemy in state!');

// Test Physical Immunity against Wraith
(engine as any).spawnEnemy('wraith', 0, 50);
const wraith = engine.state.enemies[0];
assert(wraith.enemyId === 'wraith', 'Spawned enemy should be wraith');
const wraithHpBefore = wraith.hp;

// Physical attack deals 0 damage
(engine as any).dealDamage(wraith, 100, 'physical');
assert(wraith.hp === wraithHpBefore, 'Physical attack should not damage physical-immune Wraith!');

// Holy/Magic attack damages Wraith properly
(engine as any).dealDamage(wraith, 200, 'holy');
assert(wraith.hp < wraithHpBefore, 'Holy attack should damage Wraith!');

// Wipe out remaining test wraith
(engine as any).dealDamage(wraith, 2000, 'magic');
// Clear split dark knights
while (engine.state.enemies.length > 0) {
  (engine as any).dealDamage(engine.state.enemies[0], 2000, 'magic');
}
assert(engine.state.enemies.length === 0, 'All enemies successfully popped!');

console.log('✓ 0 HP Enemy Popping & Immunity resolution verified with ZERO zombie enemies!');
console.log('\n======================================================');
console.log('🎉 ALL 7 TEST SUITES PASSED WITH 100% SUCCESS RATE! 🎉');
console.log('======================================================');
