export interface TechNode {
  id: string;
  name: string;
  branch: 'defense' | 'offense' | 'magic' | 'economy';
  maxRank: number;
  costSilver: number[]; // cost per rank
  description: string;
  icon: string;
}

export const TECH_TREE_NODES: TechNode[] = [
  {
    id: 'castle_fort',
    name: 'Citadel Masonry',
    branch: 'defense',
    maxRank: 3,
    costSilver: [200, 500, 1200],
    description: '+15 Castle Lives at match start per rank',
    icon: '🏰'
  },
  {
    id: 'soldier_training',
    name: 'Veteran Drills',
    branch: 'defense',
    maxRank: 3,
    costSilver: [250, 600, 1500],
    description: '+15% Barracks Soldier Max HP and +3 Armor per rank',
    icon: '🛡️'
  },
  {
    id: 'keen_bows',
    name: 'Fletching Mastery',
    branch: 'offense',
    maxRank: 3,
    costSilver: [220, 550, 1300],
    description: '+8% Attack speed and +10 Range to all Ranged towers',
    icon: '🏹'
  },
  {
    id: 'heavy_artillery',
    name: 'Siege Engineering',
    branch: 'offense',
    maxRank: 3,
    costSilver: [300, 700, 1600],
    description: '+15% Splash radius and +15% damage to Catapults & Siege',
    icon: '☄️'
  },
  {
    id: 'mana_surge',
    name: 'Leyline Alignment',
    branch: 'magic',
    maxRank: 3,
    costSilver: [250, 600, 1400],
    description: '+10% Magic damage and reduces ability cooldowns by 10%',
    icon: '🔮'
  },
  {
    id: 'elemental_synergy',
    name: 'Frost-Fire Crucible',
    branch: 'magic',
    maxRank: 3,
    costSilver: [350, 800, 1800],
    description: 'Increases Shatter combo bonus damage by +25% per rank',
    icon: '⚡'
  },
  {
    id: 'royal_coffers',
    name: 'Royal Coffers',
    branch: 'economy',
    maxRank: 3,
    costSilver: [200, 500, 1200],
    description: '+100 Starting Gold at the beginning of each match per rank',
    icon: '💰'
  },
  {
    id: 'tax_inspector',
    name: 'Crown Tax Toll',
    branch: 'economy',
    maxRank: 3,
    costSilver: [300, 750, 1700],
    description: '+25 Bonus Gold awarded at the end of every wave per rank',
    icon: '🪙'
  },
  {
    id: 'blade_honing',
    name: 'Honed Steel Mastery',
    branch: 'defense',
    maxRank: 3,
    costSilver: [220, 550, 1400],
    description: '+12% Barracks soldier melee strike damage per rank',
    icon: '⚔️'
  },
  {
    id: 'guardian_aegis',
    name: 'Bastion Divine Shield',
    branch: 'defense',
    maxRank: 3,
    costSilver: [350, 850, 2000],
    description: '+10% chance to completely negate incoming damage when castle loses lives',
    icon: '🛡️'
  },
  {
    id: 'sniper_optics',
    name: 'Hawkeye Optics',
    branch: 'offense',
    maxRank: 3,
    costSilver: [260, 650, 1500],
    description: '+15% Ranged critical strike chance and expands camo detection radius',
    icon: '🎯'
  },
  {
    id: 'titanslayer_creed',
    name: 'Titanslayer Creed',
    branch: 'offense',
    maxRank: 3,
    costSilver: [400, 950, 2400],
    description: '+20% Damage dealt to all Bosses and Titans per rank',
    icon: '👑'
  },
  {
    id: 'storm_conduit',
    name: 'Storm Conduit',
    branch: 'magic',
    maxRank: 3,
    costSilver: [300, 750, 1700],
    description: '+25% Electrocute combo damage and +0.6s stun duration per rank',
    icon: '⚡'
  },
  {
    id: 'astral_focus',
    name: 'Solar & Holy Luminance',
    branch: 'magic',
    maxRank: 3,
    costSilver: [320, 800, 1900],
    description: '+15% Flash & Holy damage; deals 2x damage to Undead & Wraiths',
    icon: '☀️'
  },
  {
    id: 'midas_touch',
    name: 'Touch of Midas',
    branch: 'economy',
    maxRank: 3,
    costSilver: [280, 700, 1800],
    description: '+1 Bonus Gold earned directly into match treasury per creep popped',
    icon: '✨'
  },
  {
    id: 'bounty_contracts',
    name: 'Royal Bounty Charter',
    branch: 'economy',
    maxRank: 3,
    costSilver: [350, 900, 2200],
    description: '+15% Silver and Account XP earned from all matches per rank',
    icon: '📜'
  }
];
