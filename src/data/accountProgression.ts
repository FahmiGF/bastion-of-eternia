import { AccountLevelMilestone } from '../types/game';

// Formula: EXP_next = 100 + 50L + 5L^2
export function getExpForLevel(level: number): number {
  if (level < 1) return 100;
  return Math.round(100 + 50 * level + 5 * level * level);
}

export function getCumulativeExpForLevel(level: number): number {
  let total = 0;
  for (let l = 1; l < level; l++) {
    total += getExpForLevel(l);
  }
  return total;
}

export function calculateAccountLevelFromExp(totalExp: number): {
  level: number;
  currentExp: number;
  expToNext: number;
  progressPercent: number;
} {
  if (totalExp <= 0) {
    const expNext = getExpForLevel(1);
    return { level: 1, currentExp: 0, expToNext: expNext, progressPercent: 0 };
  }

  let level = 1;
  let remaining = totalExp;

  while (level < 500) {
    const cost = getExpForLevel(level);
    if (remaining < cost) {
      break;
    }
    remaining -= cost;
    level++;
  }

  if (level >= 500) {
    return { level: 500, currentExp: 0, expToNext: 0, progressPercent: 100 };
  }

  const expToNext = getExpForLevel(level);
  const progressPercent = Math.min(100, Math.floor((remaining / expToNext) * 100));

  return {
    level,
    currentExp: remaining,
    expToNext,
    progressPercent,
  };
}

export function calculateStageExp(
  worldNumber: number,
  stageNumber: number,
  difficulty: string = 'easy',
  isBoss: boolean = false,
  isSecret: boolean = false,
  isFirstClear: boolean = false
): number {
  const base = 80 + worldNumber * 30 + stageNumber * 10;
  let multiplier = 1.0;

  if (difficulty === 'medium') multiplier = 1.35;
  if (difficulty === 'hard') multiplier = 1.8;
  if (difficulty === 'nightmare') multiplier = 2.5;

  let total = base * multiplier;
  if (isBoss) total *= 1.75;
  if (isSecret) total *= 1.5;
  if (isFirstClear) total *= 2.0;

  return Math.round(total);
}

export function getUnlockedHeroSlotsForLevel(level: number): number {
  if (level >= 450) return 20;
  if (level >= 400) return 19;
  if (level >= 350) return 18;
  if (level >= 300) return 17;
  if (level >= 250) return 16;
  if (level >= 200) return 14;
  if (level >= 150) return 13;
  if (level >= 120) return 12;
  if (level >= 100) return 10;
  if (level >= 90) return 9;
  if (level >= 80) return 8;
  if (level >= 60) return 7;
  if (level >= 45) return 6;
  if (level >= 30) return 5;
  if (level >= 20) return 4;
  if (level >= 10) return 3;
  if (level >= 5) return 2;
  return 1;
}

export function getUnlockedFormationSlotsForLevel(level: number): number {
  if (level >= 450) return 20;
  if (level >= 400) return 19;
  if (level >= 350) return 18;
  if (level >= 300) return 17;
  if (level >= 250) return 16;
  if (level >= 200) return 14;
  if (level >= 150) return 13;
  if (level >= 120) return 12;
  if (level >= 100) return 10;
  if (level >= 75) return 6;
  if (level >= 50) return 5;
  if (level >= 35) return 4;
  if (level >= 20) return 3;
  if (level >= 10) return 2;
  return 1;
}

// Generate the 500 milestones (Expansion VI expanded from 150 to 500!)
export const ACCOUNT_LEVEL_MILESTONES: AccountLevelMilestone[] = [];

let runningCumulative = 0;
for (let lvl = 1; lvl <= 500; lvl++) {
  const req = getExpForLevel(lvl);
  const cum = runningCumulative;
  runningCumulative += req;

  let title = 'Kingdom Initiate';
  if (lvl >= 451) title = "Eternia's First Sovereign";
  else if (lvl >= 401) title = 'Transcendent Guardian';
  else if (lvl >= 351) title = 'Eternal Monarch';
  else if (lvl >= 301) title = 'Ancient Ascendant';
  else if (lvl >= 251) title = 'Legendary Sovereign';
  else if (lvl >= 201) title = 'Celestial Commander';
  else if (lvl >= 151) title = 'World Conqueror';
  else if (lvl >= 101) title = 'Eternal Guardian';
  else if (lvl >= 51) title = 'Royal Defender';
  else title = 'Kingdom Initiate';

  const goldReward = lvl * 250;
  const arcaneDustReward = Math.floor(lvl * 15);
  const gemsReward = lvl % 5 === 0 ? lvl * 10 : 0;
  const scrollsReward = lvl % 10 === 0 ? Math.floor(lvl / 10) * 2 : 0;

  const milestone: AccountLevelMilestone = {
    level: lvl,
    expRequired: req,
    cumulativeExp: cum,
    title,
    reward: {
      gold: goldReward,
      arcaneDust: arcaneDustReward,
      gems: gemsReward > 0 ? gemsReward : undefined,
      scrolls: scrollsReward > 0 ? scrollsReward : undefined,
      heroSlotUnlocked: getUnlockedHeroSlotsForLevel(lvl),
      formationSlotUnlocked: getUnlockedFormationSlotsForLevel(lvl),
    },
    description: `Level ${lvl} milestone: Unlocks ${getUnlockedHeroSlotsForLevel(lvl)} Hero Slots & ${getUnlockedFormationSlotsForLevel(lvl)} Formation Presets!`,
  };

  ACCOUNT_LEVEL_MILESTONES.push(milestone);
}
