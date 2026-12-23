/**
 * BASTION OF ETERNIA — MASTERPLAN EXPANSION VI
 * Data: 16 New Replayable Game Modes & Year-Round Event System 4.0 (12 Annual Events)
 */

export interface GameModeDefinitionVI {
  id: string;
  name: string;
  category: 'campaign' | 'challenge' | 'endless' | 'trials' | 'community';
  description: string;
  entryRequirementLevel: number;
  maxWaves: number;
  rewardMultiplier: number;
  specialRules: string[];
  hasLeaderboard: boolean;
}

export const GAME_MODES_VI: GameModeDefinitionVI[] = [
  { id: 'mode_eternal_expedition', name: 'Eternal Expedition', category: 'campaign', description: 'Multi-stage campaign expedition across shifting world hazards.', entryRequirementLevel: 150, maxWaves: 30, rewardMultiplier: 2.0, specialRules: ['No tower selling', 'Carried-over health'], hasLeaderboard: true },
  { id: 'mode_world_conquest', name: 'World Conquest', category: 'campaign', description: 'Clear a sequential gauntlet of all 28 realm apex encounters.', entryRequirementLevel: 200, maxWaves: 28, rewardMultiplier: 3.5, specialRules: ['Single lives pool', 'Boss every stage'], hasLeaderboard: true },
  { id: 'mode_tower_master_trials', name: 'Tower Master Trials', category: 'trials', description: 'Challenges restricted strictly to specified tower families.', entryRequirementLevel: 120, maxWaves: 25, rewardMultiplier: 2.2, specialRules: ['Verdant & Frostfall Only', 'Bonus mastery EXP'], hasLeaderboard: true },
  { id: 'mode_heroic_gauntlet', name: 'Heroic Gauntlet', category: 'trials', description: 'Hero-focused encounter where commanders fight on the frontline without towers.', entryRequirementLevel: 140, maxWaves: 20, rewardMultiplier: 2.5, specialRules: ['Hero cooldowns -50%', 'Hero damage +200%'], hasLeaderboard: true },
  { id: 'mode_boss_rush', name: 'Boss Rush', category: 'challenge', description: 'Consecutive major world bosses spawning with escalating frenzy.', entryRequirementLevel: 180, maxWaves: 15, rewardMultiplier: 4.0, specialRules: ['15 World Bosses', 'Zero regular mobs'], hasLeaderboard: true },
  { id: 'mode_endless_frontier', name: 'Endless Frontier', category: 'endless', description: 'Infinite waves scaling dynamically in armor, speed, and health.', entryRequirementLevel: 100, maxWaves: 999, rewardMultiplier: 1.5, specialRules: ['Exponential mob scaling', 'Every 10 waves elite spawn'], hasLeaderboard: true },
  { id: 'mode_forgotten_vault', name: 'Forgotten Vault', category: 'challenge', description: 'Environmental puzzles requiring targeted elemental detonations.', entryRequirementLevel: 160, maxWaves: 10, rewardMultiplier: 2.8, specialRules: ['Elemental puzzle gates', 'Bonus relic drops'], hasLeaderboard: false },
  { id: 'mode_randomized_kingdom', name: 'Randomized Kingdom', category: 'challenge', description: 'Randomly generated path layouts, obstacles, and enemy compositions.', entryRequirementLevel: 130, maxWaves: 20, rewardMultiplier: 2.0, specialRules: ['Procedural map generation', 'Unpredictable spawns'], hasLeaderboard: true },
  { id: 'mode_ancient_defense', name: 'Ancient Defense', category: 'challenge', description: 'Protect a stationary Worldtree relic positioned at the center of 4 converging lanes.', entryRequirementLevel: 170, maxWaves: 25, rewardMultiplier: 2.6, specialRules: ['Central relic health', 'Quad-directional lanes'], hasLeaderboard: true },
  { id: 'mode_elemental_trials', name: 'Elemental Trials', category: 'trials', description: 'Combat under extreme environmental modifiers (Blizzard + Sandstorm + Magma).', entryRequirementLevel: 190, maxWaves: 20, rewardMultiplier: 3.0, specialRules: ['Extreme weather active', 'Elemental immunities'], hasLeaderboard: true },
  { id: 'mode_tower_draft', name: 'Tower Draft', category: 'trials', description: 'Draft 5 random towers from an unpredictable randomized pool before battle starts.', entryRequirementLevel: 110, maxWaves: 20, rewardMultiplier: 2.4, specialRules: ['Randomized draft pool', 'Zero pre-purchased towers'], hasLeaderboard: true },
  { id: 'mode_formation_challenge', name: 'Formation Challenge', category: 'challenge', description: 'Complete stages using strict preset formations authored by grandmasters.', entryRequirementLevel: 150, maxWaves: 15, rewardMultiplier: 2.0, specialRules: ['Preset grid placements', 'Fixed upgrade paths'], hasLeaderboard: true },
  { id: 'mode_legendary_hunts', name: 'Legendary Hunts', category: 'challenge', description: 'Track down roaming mythical beasts for one-of-a-kind trophy rewards.', entryRequirementLevel: 220, maxWaves: 10, rewardMultiplier: 5.0, specialRules: ['Encounter mythical beasts', 'Guaranteed trophy drop'], hasLeaderboard: true },
  { id: 'mode_world_guardian_trials', name: 'World Guardian Trials', category: 'trials', description: 'Repeatable time-attack encounters against the 10 World Guardians.', entryRequirementLevel: 160, maxWaves: 10, rewardMultiplier: 2.5, specialRules: ['Time attack scoring', 'Speed rewards'], hasLeaderboard: true },
  { id: 'mode_afk_expedition', name: 'AFK Expedition', category: 'endless', description: 'Automated formation-based background progression running up to 8 hours.', entryRequirementLevel: 50, maxWaves: 100, rewardMultiplier: 1.0, specialRules: ['Deterministic background simulation', 'Safe offline rewards'], hasLeaderboard: false },
  { id: 'mode_community_maps', name: 'Community Maps', category: 'community', description: 'Play vetted and approved custom battlegrounds authored by players.', entryRequirementLevel: 80, maxWaves: 30, rewardMultiplier: 1.8, specialRules: ['Player created content', 'Map ratings & reviews'], hasLeaderboard: true }
];

export interface AnnualEventDefinitionVI {
  id: string;
  name: string;
  durationDays: number;
  specialContent: string;
  eventTheme: string;
  eventCurrency: string;
  exclusiveSkinCollectionId: string;
  eventBossName: string;
  loginRewardItem: string;
}

export const ANNUAL_EVENTS_VI: AnnualEventDefinitionVI[] = [
  { id: 'evt_halloween', name: 'Halloween Madness', durationDays: 21, specialContent: 'Haunted world, spectral gates, and pumpkin bombs', eventTheme: 'Cursed Citadel', eventCurrency: 'Spooky Candies', exclusiveSkinCollectionId: 'evt_cursed_citadel', eventBossName: 'The Headless Horseman of Eternia', loginRewardItem: 'Lantern of Spirits' },
  { id: 'evt_winterfall', name: 'Winterfall Festival', durationDays: 21, specialContent: 'Frozen stages, snowball catapults, and ice sculptures', eventTheme: 'Frost Monarch', eventCurrency: 'Snowflake Embers', exclusiveSkinCollectionId: 'evt_frost_monarch', eventBossName: 'Yule Lord Frostbeard', loginRewardItem: 'Glacial Sleigh Mount' },
  { id: 'evt_spring', name: 'Spring Awakening', durationDays: 14, specialContent: 'Verdant stages, floral regeneration, and butterfly auras', eventTheme: 'Blooming Eternity', eventCurrency: 'Petal Badges', exclusiveSkinCollectionId: 'evt_blooming_eternity', eventBossName: 'Fauna the Vernal Empress', loginRewardItem: 'Garland of Rebirth' },
  { id: 'evt_dragon_week', name: 'Dragon Sovereign Week', durationDays: 10, specialContent: 'Dragon bosses, volcanic rain, and roasted loot chests', eventTheme: 'Dragon Emperor', eventCurrency: 'Drake Scales', exclusiveSkinCollectionId: 'evt_dragon_emperor', eventBossName: 'Vermithrax the Red Sovereign', loginRewardItem: 'Dragonling Companion' },
  { id: 'evt_abyssal_tide', name: 'Abyssal Tide Festival', durationDays: 14, specialContent: 'Underwater campaign, bubble shields, and tidal waves', eventTheme: 'Drowned Royalty', eventCurrency: 'Nautilus Shells', exclusiveSkinCollectionId: 'evt_drowned_royalty', eventBossName: 'Abyssal Charybdis', loginRewardItem: 'Triton\'s Horn' },
  { id: 'evt_mechanical', name: 'Mechanical Awakening', durationDays: 14, specialContent: 'Mechanical survival, clockwork assembly, and laser traps', eventTheme: 'Clockwork Overlord', eventCurrency: 'Gilded Cogwheels', exclusiveSkinCollectionId: 'evt_clockwork_overlord', eventBossName: 'Omega Mechanoid Prime', loginRewardItem: 'Pocket Clockwork Familiar' },
  { id: 'evt_astral', name: 'Astral Celebration', durationDays: 14, specialContent: 'Celestial stages, gravity wells, and falling stars', eventTheme: 'Starborn Dynasty', eventCurrency: 'Stardust Motes', exclusiveSkinCollectionId: 'evt_starborn_dynasty', eventBossName: 'Cosmic Archon Sol Invictus', loginRewardItem: 'Astrolabe of the Heavens' },
  { id: 'evt_crystalheart', name: 'Crystalheart Festival', durationDays: 10, specialContent: 'Crystal challenges, beam refraction, and glass walls', eventTheme: 'Prism Monarch', eventCurrency: 'Prismatic Shards', exclusiveSkinCollectionId: 'evt_prism_monarch', eventBossName: 'The Crystalheart Golem', loginRewardItem: 'Prism Diadem' },
  { id: 'evt_skyreach', name: 'Skyreach Carnival', durationDays: 10, specialContent: 'Aerial challenges, floating platforms, and storm gusts', eventTheme: 'Storm Emperor', eventCurrency: 'Zephyr Feathers', exclusiveSkinCollectionId: 'evt_storm_emperor', eventBossName: 'Thunderlord Raijin', loginRewardItem: 'Cloudsurfer Glider' },
  { id: 'evt_anniversary', name: 'Anniversary of Eternia', durationDays: 30, specialContent: 'Legacy campaign, historical boss rematches, and double gold', eventTheme: 'First Kingdom', eventCurrency: 'Golden Medallions', exclusiveSkinCollectionId: 'evt_first_kingdom', eventBossName: 'Eternia Grandmaster Prime', loginRewardItem: 'Anniversary Sovereign Banner' },
  { id: 'evt_dreamers', name: 'Dreamer\'s Carnival', durationDays: 14, specialContent: 'Illusion maps, mirror clones, and floating dream tents', eventTheme: 'Reverie Collection', eventCurrency: 'Dream Catchers', exclusiveSkinCollectionId: 'evt_reverie_col', eventBossName: 'The Jester of Illusions', loginRewardItem: 'Harlequin Mask' },
  { id: 'evt_desert', name: 'Desert Ascension', durationDays: 14, specialContent: 'Desert bosses, dune racing, and solar obelisks', eventTheme: 'Pharaoh\'s Legacy', eventCurrency: 'Sun Scarabs', exclusiveSkinCollectionId: 'evt_pharaohs_legacy', eventBossName: 'Pharaoh Akhenaten the Solar', loginRewardItem: 'Golden Ankh Scepter' }
];

export function getExpansion6ModesAndEventsCount(): { modes: number; events: number } {
  return {
    modes: GAME_MODES_VI.length,
    events: ANNUAL_EVENTS_VI.length
  };
}
