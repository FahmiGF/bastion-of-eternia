import { Difficulty } from '../types/game';

export interface GameEvent {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  badge: string;
  icon: string;
  gradient: string;
  mapId: string;
  difficulty: Difficulty;
  wavesCount: number;
  startingGold?: number;
  modifiers: string[];
  rewards: {
    silver: number;
    gems: number;
    scrolls: number;
    title?: string;
  };
}

export const GAME_EVENTS: GameEvent[] = [
  {
    id: 'event_blood_moon',
    title: 'Blood Moon Eclipse',
    subtitle: 'Horde Speed Frenzy & Crimson Night',
    description: 'A cursed crimson moon empowers monster swarms with +35% movement speed and frenzy waves. Defend against 20 relentless waves to earn summon scrolls!',
    badge: 'LIMITED TIME EVENT',
    icon: '🩸',
    gradient: 'from-red-950 via-rose-900 to-black',
    mapId: 'whispering_forest',
    difficulty: 'hard',
    wavesCount: 20,
    modifiers: [
      'Monster Movement Speed +35%',
      'Double Enemy Spawn Density',
      'Allied Fire & Holy Damage +50%',
    ],
    rewards: {
      silver: 1200,
      gems: 150,
      scrolls: 3,
      title: 'Blood Moon Champion',
    },
  },
  {
    id: 'event_titan_rush',
    title: 'Titan Boss Gauntlet',
    subtitle: 'Sequential Boss Marathon of Calamity',
    description: 'Survive an unrelenting boss gauntlet: Troll King Grendel, Blighted Treant, Lich Lord Malakor, Ignis Dragon Tyrant, Tiamat Leviathan, and Baalor Archdemon!',
    badge: 'EXTREME RAID',
    icon: '👑',
    gradient: 'from-purple-950 via-indigo-900 to-black',
    mapId: 'throne_of_eternia',
    difficulty: 'nightmare',
    wavesCount: 30,
    startingGold: 1500,
    modifiers: [
      'Boss Enters Every 5 Waves',
      'Boss Durability & HP +25%',
      'Starting Royal Treasury: 1,500 Gold',
    ],
    rewards: {
      silver: 2500,
      gems: 300,
      scrolls: 5,
      title: 'Titan Slayer Prime',
    },
  },
  {
    id: 'event_golden_midas',
    title: 'Trial of King Midas',
    subtitle: 'Hyper-Inflation & Golden Swarms',
    description: 'Creeps are encased in solid gold and drop 4x gold upon defeat! However, you start with only 120 gold and must manage rapid tactical investments.',
    badge: 'ECONOMIC FEAST',
    icon: '💰',
    gradient: 'from-amber-950 via-yellow-900 to-black',
    mapId: 'kingdom_fields',
    difficulty: 'medium',
    wavesCount: 25,
    startingGold: 120,
    modifiers: [
      'Starting Gold restricted to 120 Gold',
      'All Creep Pops award 4x Gold',
      'Tower Sells refund 90% invested cost',
    ],
    rewards: {
      silver: 1800,
      gems: 200,
      scrolls: 2,
      title: 'Disciple of Midas',
    },
  },
  {
    id: 'event_valkyrie_ascent',
    title: 'Ascent of the Valkyrie',
    subtitle: 'Dawn of Celestial Solaris',
    description: 'Waves of ethereal Wraiths and Shadow Rogues attempt to drown the realm in eternal twilight. Channel radiant solar lasers to cleanse the encroaching dark!',
    badge: 'NEW MYTHIC TRIAL',
    icon: '👼',
    gradient: 'from-amber-950 via-orange-950 to-slate-950',
    mapId: 'frozen_keep',
    difficulty: 'hard',
    wavesCount: 25,
    modifiers: [
      'Ethereal Wraiths & Camo Infiltrators',
      'Flash, Radiant & Holy Damage +100%',
      'Celestial Valkyrie automatically available in loadout',
    ],
    rewards: {
      silver: 1500,
      gems: 250,
      scrolls: 4,
      title: 'Seraphim Sentinel',
    },
  },
];
