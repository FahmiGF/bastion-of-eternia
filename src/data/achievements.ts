import { Achievement } from '../types/game';

export const ACHIEVEMENTS_DATA: Achievement[] = [
  {
    id: 'ach_first_blood',
    title: 'Baptism of Fire',
    description: 'Claim victory in any match mode (Campaign or Endless).',
    category: 'battle',
    icon: '⚔️',
    targetCount: 1,
    reward: { silver: 250, gems: 80, title: 'Cadet Defender' }
  },
  {
    id: 'ach_victor_10',
    title: 'Veteran Commander',
    description: 'Win 10 total matches defending the Citadel.',
    category: 'battle',
    icon: '🏆',
    targetCount: 10,
    reward: { silver: 1200, gems: 250, scrolls: 2, title: 'Citadel Veteran' }
  },
  {
    id: 'ach_monster_100',
    title: 'Goblin Sweeper',
    description: 'Defeat 100 marching monsters across all modes.',
    category: 'battle',
    icon: '👺',
    targetCount: 100,
    reward: { silver: 200, gems: 50 }
  },
  {
    id: 'ach_monster_1000',
    title: 'Bane of the Horde',
    description: 'Decimate 1,000 invading monster forces.',
    category: 'battle',
    icon: '💀',
    targetCount: 1000,
    reward: { silver: 1000, gems: 300, scrolls: 2, title: 'Horde Bane' }
  },
  {
    id: 'ach_shatter_25',
    title: 'Frostfire Crucible',
    description: 'Trigger 25 Elemental Shatter Combos (Frost + Fire).',
    category: 'tactics',
    icon: '🧊',
    targetCount: 25,
    reward: { silver: 500, gems: 120, title: 'Frostfire Master' }
  },
  {
    id: 'ach_ability_50',
    title: 'Grand Spellweaver',
    description: 'Activate 50 active hero or tower signature abilities.',
    category: 'tactics',
    icon: '⚡',
    targetCount: 50,
    reward: { silver: 600, gems: 150, title: 'Grand Tactician' }
  },
  {
    id: 'ach_gold_10k',
    title: 'Prosperous Realm',
    description: 'Accumulate 10,000 total Gold in defensive matches.',
    category: 'economy',
    icon: '💰',
    targetCount: 10000,
    reward: { silver: 500, gems: 120, title: 'Gold Merchant' }
  },
  {
    id: 'ach_gold_50k',
    title: 'Treasury of Kings',
    description: 'Accumulate 50,000 total Gold in defensive matches.',
    category: 'economy',
    icon: '👑',
    targetCount: 50000,
    reward: { silver: 2000, gems: 400, scrolls: 3, title: 'Kingdom Treasurer' }
  },
  {
    id: 'ach_summon_10',
    title: 'Covenant of Heroes',
    description: 'Perform 10 summons at the Royal Summon Portal.',
    category: 'collection',
    icon: '✨',
    targetCount: 10,
    reward: { silver: 400, scrolls: 2, title: 'Fate Seeker' }
  },
  {
    id: 'ach_summon_50',
    title: 'Legendary Recruiter',
    description: 'Perform 50 summons at the Royal Summon Portal.',
    category: 'collection',
    icon: '📜',
    targetCount: 50,
    reward: { silver: 1800, gems: 500, scrolls: 5, title: 'Sovereign Summoner' }
  },
  {
    id: 'ach_pvp_1',
    title: 'Siege Duelist',
    description: 'Defeat an opponent in a 1v1 Siege Duel.',
    category: 'battle',
    icon: '🛡️',
    targetCount: 1,
    reward: { silver: 350, gems: 100, title: 'Siege Duelist' }
  },
  {
    id: 'ach_pvp_10',
    title: 'Grand Warlord',
    description: 'Claim 10 victories in 1v1 Siege Duels.',
    category: 'battle',
    icon: '🔥',
    targetCount: 10,
    reward: { silver: 2000, gems: 500, scrolls: 4, title: 'Warlord of Eternia' }
  },
  {
    id: 'ach_level_10',
    title: 'High Marshal of the Crown',
    description: 'Advance your player account level to Level 10.',
    category: 'collection',
    icon: '🎖️',
    targetCount: 10,
    reward: { silver: 1500, gems: 350, scrolls: 3, title: 'High Marshal' }
  }
];
