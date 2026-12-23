import { GameMode, SeasonalEventDefinition } from '../types/game';

// ==============================================================================
// MASTERPLAN EXPANSION V: 10 NEW GAME MODES DEFINITIONS & REWARD TRACKS
// ==============================================================================

export interface GameModeInfo {
  id: GameMode;
  name: string;
  tagline: string;
  icon: string;
  color: string;
  description: string;
  rules: string[];
  rewardsSummary: string;
  requiredAccountLevel: number;
}

export const EXPANSION_5_GAME_MODES: GameModeInfo[] = [
  {
    id: 'eternal_siege',
    name: 'Eternal Siege',
    tagline: 'Infinite Wave Fortress Defense',
    icon: '🏰',
    color: '#ef4444',
    description: 'An unrelenting test of endurance. Hostile waves increase in power indefinitely with escalating boss affixes.',
    rules: [
      'Waves never stop spawning.',
      'Every 10 waves summons a dual Sovereign boss.',
      'Gold rewards decrease by 5% every 10 waves.'
    ],
    rewardsSummary: 'Obsidian Cores, Crown Tokens, Endless Glory Avatar Frame',
    requiredAccountLevel: 10
  },
  {
    id: 'sovereign_rush',
    name: 'Sovereign Rush',
    tagline: 'Continuous Major Boss Gauntlet',
    icon: '👑',
    color: '#f59e0b',
    description: 'Face all 54 Major Bosses back-to-back with minimal cooldown between encounters.',
    rules: [
      'Bosses spawn with 4-phase models active.',
      'Towers receive 300% starting gold.',
      'Hero cooldowns reset after each boss defeat.'
    ],
    rewardsSummary: 'Mastery Seals, Hero Insignias, Sovereign Slayer Title',
    requiredAccountLevel: 25
  },
  {
    id: 'tower_draft',
    name: 'Tower Draft',
    tagline: 'Tactical Rogue-lite Tower Selection',
    icon: '🃏',
    color: '#8b5cf6',
    description: 'Start with 0 towers. Draft 1 of 3 random towers every 3 waves to formulate an improvised defense.',
    rules: [
      'Pre-selected formations disabled.',
      'Towers receive randomized tier upgrades.',
      'Reroll drafts cost Arcane Dust.'
    ],
    rewardsSummary: 'Prism Shards, Arcane Dust, Draft Master Badge',
    requiredAccountLevel: 15
  },
  {
    id: 'hero_expedition',
    name: 'Hero Expedition',
    tagline: 'Commander-Only Dungeon Crawl',
    icon: '🧭',
    color: '#10b981',
    description: 'Deploy up to 10 heroes with zero towers allowed. Heroes must maneuver actively and use skill combinations.',
    rules: [
      'No towers can be constructed.',
      'Hero ability cooldowns reduced by 40%.',
      'Hero revival takes 10 seconds.'
    ],
    rewardsSummary: 'Hero Insignias, Rare Equipment Relics, Legendary Commander XP',
    requiredAccountLevel: 20
  },
  {
    id: 'crystal_defense',
    name: 'Crystal Defense',
    tagline: 'Protect the Resonating Core',
    icon: '💎',
    color: '#06b6d4',
    description: 'Defend a brittle Central Crystal at the intersection of 4 creep routes. The crystal can cast laser defenses.',
    rules: [
      'Central Crystal has 10,000 HP.',
      'Crystal emits periodic laser bursts when fed gold.',
      'Creeps focus attacks directly on the core.'
    ],
    rewardsSummary: 'Prism Shards, High Geode Blueprint, Diamond Crest',
    requiredAccountLevel: 30
  },
  {
    id: 'mechanical_survival',
    name: 'Mechanical Survival',
    tagline: 'Overclock Steam Engines Under Pressure',
    icon: '⚙️',
    color: '#d97706',
    description: 'Survive in the Clockwork Citadel where environmental hazard steam vents periodically disable quadrants.',
    rules: [
      'Steam vents erupt every 45 seconds.',
      'Mechanical towers gain +50% speed during vents.',
      'Repair kits can be scavenged from fallen creeps.'
    ],
    rewardsSummary: 'Gear Tokens, Clockwork Automaton Pet, Master Engineer Title',
    requiredAccountLevel: 35
  },
  {
    id: 'rift_marathon',
    name: 'Rift Marathon',
    tagline: 'High-Speed Creep Wave Sprints',
    icon: '🌀',
    color: '#a855f7',
    description: 'All creeps move at 200% speed and spawn through multiple portal networks across the map.',
    rules: [
      'Creep movement speed doubled.',
      'Tower projectile velocity tripled.',
      'Slowing towers are 50% more effective.'
    ],
    rewardsSummary: 'Astral Medallions, Chrono Hourglass Relic, Speedster Aura',
    requiredAccountLevel: 40
  },
  {
    id: 'ancient_trials',
    name: 'Ancient Trials',
    tagline: 'Specialized Combat Restrictions',
    icon: '📜',
    color: '#64748b',
    description: 'Overcome stages with extreme handicap rules (e.g. only Archer towers, no active spells, zero gold refunds).',
    rules: [
      'Daily rotating handicap conditions.',
      'Strict formation constraints.',
      'Score multiplier based on active challenge handicaps.'
    ],
    rewardsSummary: 'Mastery Seals, 1,000 Gems, Grand Trial Master Cloak',
    requiredAccountLevel: 45
  },
  {
    id: 'endless_eternia',
    name: 'Endless Eternia',
    tagline: 'The Apex Infinite Challenge',
    icon: '♾️',
    color: '#ec4899',
    description: 'The highest tier endurance mode featuring randomized worlds, dynamic weather, and Sovereign bosses.',
    rules: [
      'Full account formation active (all 12 hero slots).',
      'Persistent global leaderboards.',
      'Exclusive seasonal Sovereign cosmetic rewards.'
    ],
    rewardsSummary: 'Crown Tokens, Sovereign Throne Crest, Apex Champion Frame',
    requiredAccountLevel: 50
  },
  {
    id: 'formation_gauntlet',
    name: 'Formation Gauntlet',
    tagline: 'Test Your Presets Against Meta Waves',
    icon: '⚔️',
    color: '#3b82f6',
    description: 'Run your saved automated formations against 30 curated benchmark waves to evaluate efficiency and DPS.',
    rules: [
      'Automated AFK rules strictly simulated.',
      'DPS and crowd-control metrics displayed in real time.',
      'Benchmarking scores ranked across the community.'
    ],
    rewardsSummary: 'Arcane Dust, Silver, Formation Master Trophy',
    requiredAccountLevel: 12
  }
];

// ==============================================================================
// 7 SEASONAL EVENTS DEFINITIONS
// ==============================================================================

export const SEASONAL_EVENTS_DATA: SeasonalEventDefinition[] = [
  {
    id: 'event_molten_reckoning',
    name: 'The Molten Reckoning',
    description: 'Volcanoes of the Obsidian Kingdom rumble! Defeat Varkhaz forces to gather Obsidian Cores and unlock magma skins.',
    banner: 'banner_molten_reckoning.png',
    startDate: '2026-11-01',
    endDate: '2026-11-30',
    featuredMode: 'eternal_siege',
    eventCurrencyName: 'Obsidian Cores',
    exclusiveReward: 'Lord Varkhaz Volcanic Armor Skin',
    stagesCount: 15
  },
  {
    id: 'event_prismatic_solstice',
    name: 'The Prismatic Solstice',
    description: 'The twin suns align with the Crystalheim spires. Collect Prism Shards and construct the Grand Prism Tower.',
    banner: 'banner_prismatic_solstice.png',
    startDate: '2026-12-01',
    endDate: '2026-12-31',
    featuredMode: 'crystal_defense',
    eventCurrencyName: 'Prism Shards',
    exclusiveReward: 'Prismatic Wings of Crystalheim',
    stagesCount: 15
  },
  {
    id: 'event_abyssal_tide',
    name: 'Tides of the Sovereign Trench',
    description: 'Drowned Dominion leviathans rise to swallow coastal bastions. Harvest Abyssal Pearls from sunken shipwrecks.',
    banner: 'banner_abyssal_tide.png',
    startDate: '2027-01-01',
    endDate: '2027-01-31',
    featuredMode: 'hero_expedition',
    eventCurrencyName: 'Abyssal Pearls',
    exclusiveReward: 'Tidewalker Corsair Flagship Crest',
    stagesCount: 15
  },
  {
    id: 'event_clockwork_revolution',
    name: 'The Clockwork Revolution',
    description: 'Mechanus Prime awakens the brass automaton armies. Collect Gear Tokens to overhaul kingdom fortifications.',
    banner: 'banner_clockwork_revolution.png',
    startDate: '2027-02-01',
    endDate: '2027-02-28',
    featuredMode: 'mechanical_survival',
    eventCurrencyName: 'Gear Tokens',
    exclusiveReward: 'Overclocked Clockwork Dragon Pet',
    stagesCount: 15
  },
  {
    id: 'event_hallow_requiem',
    name: 'Hollow Soul Requiem',
    description: 'The silent bells of the catacombs toll for the departed. Gather Spirit Fragments to appease the Hollow Saint.',
    banner: 'banner_hallow_requiem.png',
    startDate: '2027-03-01',
    endDate: '2027-03-31',
    featuredMode: 'ancient_trials',
    eventCurrencyName: 'Spirit Fragments',
    exclusiveReward: 'Undying Sovereign Spectral Steed',
    stagesCount: 15
  },
  {
    id: 'event_celestial_eclipse',
    name: 'Celestial Apex Eclipse',
    description: 'Eternity Crown is eclipsed by a dying star. Compete in the Astral Apex to earn Astral Medallions.',
    banner: 'banner_celestial_eclipse.png',
    startDate: '2027-04-01',
    endDate: '2027-04-30',
    featuredMode: 'rift_marathon',
    eventCurrencyName: 'Astral Medallions',
    exclusiveReward: 'Aetherion Starlight Halo',
    stagesCount: 15
  },
  {
    id: 'event_eternia_championship',
    name: 'The Grand Eternia Sovereign Championship',
    description: 'The supreme annual tournament where commanders worldwide compete for the Throne of the First Sovereign.',
    banner: 'banner_sovereign_championship.png',
    startDate: '2027-05-01',
    endDate: '2027-05-31',
    featuredMode: 'sovereign_rush',
    eventCurrencyName: 'Crown Tokens',
    exclusiveReward: 'The First Sovereign Mythic Throne & Golden Title',
    stagesCount: 20
  }
];
