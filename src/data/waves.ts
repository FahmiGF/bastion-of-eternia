import { WaveDefinition } from '../types/game';

export function generateWaves(totalWaves: number, difficulty: string = 'medium'): WaveDefinition[] {
  const waves: WaveDefinition[] = [];

  for (let w = 1; w <= totalWaves; w++) {
    const groups: WaveDefinition['groups'] = [];

    // Scaling factors based on difficulty
    const countMult = difficulty === 'easy' ? 0.8 : difficulty === 'hard' ? 1.25 : difficulty === 'nightmare' ? 1.5 : 1.0;

    // Wave 1-2: Pure Goblins
    if (w <= 2) {
      groups.push({
        enemyId: 'goblin',
        count: Math.round((8 + w * 4) * countMult),
        intervalMs: 800,
        delayMs: 0
      });
    }
    // Wave 3-5: Introduce Skeletons
    else if (w <= 5) {
      groups.push({
        enemyId: 'goblin',
        count: Math.round((10 + w * 2) * countMult),
        intervalMs: 650,
        delayMs: 0
      });
      groups.push({
        enemyId: 'skeleton',
        count: Math.round((4 + w * 2) * countMult),
        intervalMs: 900,
        delayMs: 3000
      });
    }
    // Wave 6-7: Introduce Orcs
    else if (w <= 7) {
      groups.push({
        enemyId: 'skeleton',
        count: Math.round((8 + w) * countMult),
        intervalMs: 600,
        delayMs: 0
      });
      groups.push({
        enemyId: 'orc',
        count: Math.round((3 + (w - 5) * 2) * countMult),
        intervalMs: 1200,
        delayMs: 2500
      });
    }
    // Wave 8-9: Introduce Shadow Rogue (Camo test!)
    else if (w <= 9) {
      groups.push({
        enemyId: 'orc',
        count: Math.round(6 * countMult),
        intervalMs: 1000,
        delayMs: 0
      });
      groups.push({
        enemyId: 'shadow_rogue',
        count: Math.round((4 + (w - 7) * 2) * countMult),
        intervalMs: 700,
        delayMs: 2000
      });
    }
    // Wave 10: BOSS Wave - Troll King
    else if (w === 10) {
      groups.push({
        enemyId: 'orc',
        count: Math.round(8 * countMult),
        intervalMs: 800,
        delayMs: 0
      });
      groups.push({
        enemyId: 'troll_king',
        count: 1,
        intervalMs: 2000,
        delayMs: 4000
      });
    }
    // Wave 11-13: Introduce Wyverns (Flying units test!)
    else if (w <= 13) {
      groups.push({
        enemyId: 'orc',
        count: Math.round(8 * countMult),
        intervalMs: 700,
        delayMs: 0
      });
      groups.push({
        enemyId: 'wyvern',
        count: Math.round((4 + (w - 10) * 2) * countMult),
        intervalMs: 900,
        delayMs: 2500
      });
      groups.push({
        enemyId: 'shadow_rogue',
        count: Math.round(4 * countMult),
        intervalMs: 600,
        delayMs: 5000
      });
    }
    // Wave 14-16: Introduce Dark Knights (Armor physical reduction)
    else if (w <= 16) {
      groups.push({
        enemyId: 'shieldbearer',
        count: Math.round(3 * countMult),
        intervalMs: 1500,
        delayMs: 0
      });
      groups.push({
        enemyId: 'dark_knight',
        count: Math.round((4 + (w - 13) * 2) * countMult),
        intervalMs: 1100,
        delayMs: 2000
      });
      groups.push({
        enemyId: 'wyvern',
        count: Math.round(6 * countMult),
        intervalMs: 800,
        delayMs: 4500
      });
    }
    // Wave 17-19: Introduce Wraiths (Ghost / Physical immune!)
    else if (w <= 19) {
      groups.push({
        enemyId: 'necromancer',
        count: Math.round(3 * countMult),
        intervalMs: 1400,
        delayMs: 0
      });
      groups.push({
        enemyId: 'wraith',
        count: Math.round((3 + (w - 16) * 2) * countMult),
        intervalMs: 1200,
        delayMs: 2500
      });
      groups.push({
        enemyId: 'dark_knight',
        count: Math.round(5 * countMult),
        intervalMs: 900,
        delayMs: 5000
      });
    }
    // Wave 20: BOSS Wave - Lich Lord
    else if (w === 20) {
      groups.push({
        enemyId: 'dark_knight',
        count: Math.round(6 * countMult),
        intervalMs: 800,
        delayMs: 0
      });
      groups.push({
        enemyId: 'lich_lord',
        count: 1,
        intervalMs: 2000,
        delayMs: 3500
      });
      groups.push({
        enemyId: 'wraith',
        count: Math.round(4 * countMult),
        intervalMs: 1000,
        delayMs: 6000
      });
    }
    // Wave 21-29: High Intensity Mixed Hordes
    else if (w < 30) {
      groups.push({
        enemyId: 'dark_knight',
        count: Math.round((6 + (w - 20)) * countMult),
        intervalMs: 600,
        delayMs: 0
      });
      groups.push({
        enemyId: 'wraith',
        count: Math.round((4 + Math.floor((w - 20) / 2)) * countMult),
        intervalMs: 800,
        delayMs: 2000
      });
      groups.push({
        enemyId: 'wyvern',
        count: Math.round((8 + (w - 20)) * countMult),
        intervalMs: 500,
        delayMs: 4000
      });
      groups.push({
        enemyId: 'shadow_rogue',
        count: Math.round(8 * countMult),
        intervalMs: 400,
        delayMs: 6000
      });
    }
    // Wave 30: BOSS Wave - Dragon Tyrant
    else if (w === 30) {
      groups.push({
        enemyId: 'wraith',
        count: Math.round(8 * countMult),
        intervalMs: 600,
        delayMs: 0
      });
      groups.push({
        enemyId: 'dragon_tyrant',
        count: 1,
        intervalMs: 2000,
        delayMs: 3000
      });
      groups.push({
        enemyId: 'wyvern',
        count: Math.round(12 * countMult),
        intervalMs: 500,
        delayMs: 5000
      });
    }
    // Wave 31-39: Hellfire Siege
    else if (w < 40) {
      groups.push({
        enemyId: 'dark_knight',
        count: Math.round(12 * countMult),
        intervalMs: 500,
        delayMs: 0
      });
      groups.push({
        enemyId: 'wraith',
        count: Math.round(10 * countMult),
        intervalMs: 600,
        delayMs: 2000
      });
      groups.push({
        enemyId: 'troll_king',
        count: 1,
        intervalMs: 1500,
        delayMs: 4000
      });
    }
    // Wave 40: APEX BOSS - Archdemon
    else {
      groups.push({
        enemyId: 'dark_knight',
        count: Math.round(15 * countMult),
        intervalMs: 400,
        delayMs: 0
      });
      groups.push({
        enemyId: 'archdemon',
        count: 1,
        intervalMs: 2000,
        delayMs: 3000
      });
      groups.push({
        enemyId: 'dragon_tyrant',
        count: 1,
        intervalMs: 2000,
        delayMs: 7000
      });
    }

    waves.push({
      waveNumber: w,
      groups,
      rewardBonus: 100 + w * 15
    });
  }

  return waves;
}
