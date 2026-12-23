import { RaiderOption } from '../types/game';

export const RAIDER_OPTIONS: RaiderOption[] = [
  {
    id: 'raid_goblin',
    name: 'Goblin Rush',
    enemyId: 'goblin',
    cost: 50,
    count: 5,
    incomeBoost: 12,
    icon: '👺',
    minWave: 1
  },
  {
    id: 'raid_skeleton',
    name: 'Skeleton Cohort',
    enemyId: 'skeleton',
    cost: 110,
    count: 3,
    incomeBoost: 22,
    icon: '💀',
    minWave: 3
  },
  {
    id: 'raid_orc',
    name: 'Orc Bruisers',
    enemyId: 'orc',
    cost: 220,
    count: 2,
    incomeBoost: 45,
    icon: '👹',
    minWave: 6
  },
  {
    id: 'raid_stealth',
    name: 'Shadow Rogues (Camo)',
    enemyId: 'shadow_rogue',
    cost: 290,
    count: 3,
    incomeBoost: 60,
    icon: '🥷',
    minWave: 8
  },
  {
    id: 'raid_wyvern',
    name: 'Wyvern Flight (Air)',
    enemyId: 'wyvern',
    cost: 390,
    count: 2,
    incomeBoost: 80,
    icon: '🐉',
    minWave: 10
  },
  {
    id: 'raid_knight',
    name: 'Dark Knight Platoon',
    enemyId: 'dark_knight',
    cost: 580,
    count: 2,
    incomeBoost: 120,
    icon: '🛡️',
    minWave: 13
  },
  {
    id: 'raid_wraith',
    name: 'Ghostly Wraiths (Magic Only)',
    enemyId: 'wraith',
    cost: 850,
    count: 2,
    incomeBoost: 175,
    icon: '👻',
    minWave: 16
  },
  {
    id: 'raid_boss',
    name: 'Siege Titan Assault',
    enemyId: 'troll_king',
    cost: 2200,
    count: 1,
    incomeBoost: 400,
    icon: '👑',
    minWave: 20
  }
];
