import { CampaignWorld, CampaignWorldStage, SecretLevelDefinition, StageMechanicDefinition } from '../types/game';

// ==============================================================================
// MASTERPLAN EXPANSION V: 6 NEW CAMPAIGN WORLDS (WORLDS 13 - 18)
// Total 60 new stages -> 204 stages across 18 worlds!
// ==============================================================================

const EXP5_WORLDS_CONFIG: {
  id: string;
  name: string;
  subtitle: string;
  color: string;
  icon: string;
  bossId: string;
  lore: string;
}[] = [
  {
    id: 'world_13_obsidian',
    name: 'The Obsidian Kingdom',
    subtitle: 'Molten Caverns & Ash Fields',
    color: '#b91c1c',
    icon: '🌋',
    bossId: 'boss_varkhaz',
    lore: 'A subterranean empire built of volcanic glass and rivers of burning magma. Ancient forge masters crafted legendary armor here before the eruption corrupted the heart of the mountain.'
  },
  {
    id: 'world_14_crystalheim',
    name: 'Crystalheim',
    subtitle: 'Prismatic Glaciers & Spire Peaks',
    color: '#0284c7',
    icon: '💎',
    bossId: 'boss_crystalheart_titan',
    lore: 'A towering mountain range composed entirely of crystalline minerals that channel raw arcane energy. Resonating singing crystals shatter unwary invaders into light shards.'
  },
  {
    id: 'world_15_drowned',
    name: 'The Drowned Dominion',
    subtitle: 'Sunken Cities & Trench of the Abyss',
    color: '#0f766e',
    icon: '🌊',
    bossId: 'boss_nymara',
    lore: 'An ancient maritime civilisation dragged beneath ocean waters by leviathans of the abyssal deep. Pressurized currents and bioluminescent abyssal flora guard lost sea crowns.'
  },
  {
    id: 'world_16_hollow',
    name: 'Hollow Sanctuary',
    subtitle: 'Forgotten Catacombs & Ghost Temples',
    color: '#6b21a8',
    icon: '🏛️',
    bossId: 'boss_hollow_saint',
    lore: 'Silent limestone sanctums and consecrated crypts where departed warrior souls linger. Ethereal bells ring through misty corridors, warning that mortal trespassers will be judged.'
  },
  {
    id: 'world_17_mechanical',
    name: 'The Mechanical Age',
    subtitle: 'Clockwork Citadels & Steam Forges',
    color: '#d97706',
    icon: '⚙️',
    bossId: 'boss_mechanus_prime',
    lore: 'A continent-sized brass automaton engine driven by steam pressure and clockwork precision. Sentient machines refine raw brass and eliminate biological anomalies with calculating logic.'
  },
  {
    id: 'world_18_crown',
    name: "Eternity's Crown",
    subtitle: 'The Astral Apex & Sovereign Core',
    color: '#f59e0b',
    icon: '👑',
    bossId: 'boss_aetherion',
    lore: 'The celestial pinnacle where time, space, and magic converge. The ancient First Sovereigns watch from their cosmic thrones, guarding the primordial spark of Eternia itself.'
  }
];

const EXP5_MODIFIERS = [
  'Obsidian Shards (Enemies deal 20% thorns reflection)',
  'Prismatic Resonance (Magic towers gain +30% spell power)',
  'Crushing Depths (Towers attack 15% slower due to high pressure)',
  'Spectral Mist (Non-boss enemies gain 25% dodge chance)',
  'Overclocked Cogwheels (Mechanical units move +35% faster)',
  'Astral Alignment (Critical strike chance increased by 25%)',
  'Mana Storm Surge (Active spell cooldowns reduced by 30%)',
  'Rift Leakage (Defeated elites spawn miniature rift wisps)',
  'Molten Ground (Ground towers gain burn aura against nearby foes)',
  'Sovereign Radiance (Bosses cast celestial barrier every 20s)'
];

export const EXPANSION_5_CAMPAIGN_WORLDS: CampaignWorld[] = EXP5_WORLDS_CONFIG.map((w, wIdx) => {
  const worldNum = 13 + wIdx;
  const stages: CampaignWorldStage[] = [];

  for (let s = 1; s <= 10; s++) {
    const isBossStage = s === 10;
    const isMidBoss = s === 5;
    const modifier = EXP5_MODIFIERS[(s - 1) % EXP5_MODIFIERS.length];

    stages.push({
      id: `${w.id}_stage_${s}`,
      worldId: w.id,
      stageNumber: s,
      name: isBossStage ? `${w.name} Sovereign Apex: ${w.bossId}` : `${w.name} - Stage ${worldNum}-${s}`,
      description: isBossStage
        ? `Supreme Sovereign Trial against the ultimate ruler of ${w.name}: ${w.bossId}!`
        : `Defend the sector against sovereign forces with battlefield modifier: ${modifier}`,
      wavesCount: isBossStage ? 25 : isMidBoss ? 18 : 12 + s,
      mapId: `map_w${worldNum}_s${s}`,
      modifier,
      bossEnemyId: isBossStage ? w.bossId : undefined,
      rewards: {
        silver: 800 + worldNum * 100 + s * 40,
        gems: isBossStage ? 150 + worldNum * 15 : 20 + worldNum * 3,
        exp: 1000 + worldNum * 120 + s * 30,
        tokens: isBossStage ? 80 + worldNum * 10 : 15
      }
    });
  }

  return {
    id: w.id,
    worldNumber: worldNum,
    name: w.name,
    subtitle: w.subtitle,
    themeColor: w.color,
    icon: w.icon,
    stagesCount: 10,
    stages,
    lore: w.lore
  };
});

// ==============================================================================
// 10 SECRET LEVELS WITH UNIQUE UNLOCK CONDITIONS & REWARDS
// ==============================================================================

export const SECRET_LEVELS_DATA: SecretLevelDefinition[] = [
  {
    id: 'secret_level_1',
    worldId: 'world_13_obsidian',
    name: 'The Obsidian Vault',
    icon: '🗝️',
    unlockCondition: 'Clear World 13 Stage 10 with 3 Stars and zero tower losses',
    rewardSummary: '500 Obsidian Cores, Legendary Volcanic Forge Blueprint',
    mapId: 'map_secret_obsidian_vault',
    description: 'An ancient subterranean treasury filled with pure molten obsidian cores guarded by volcanic automations.',
    rewardCurrencies: {
      obsidianCore: 500,
      gems: 200,
      silver: 15000
    }
  },
  {
    id: 'secret_level_2',
    worldId: 'world_14_crystalheim',
    name: 'The Singing Geode',
    icon: '🔮',
    unlockCondition: 'Trigger 100 Prismatic Shatters in World 14',
    rewardSummary: '400 Prism Shards, Crystalline Prism Skin',
    mapId: 'map_secret_singing_geode',
    description: 'A subterranean cavern resonating with pure harmonic frequencies that amplify all magic towers tenfold.',
    rewardCurrencies: {
      prismShards: 400,
      gems: 250,
      silver: 18000
    }
  },
  {
    id: 'secret_level_3',
    worldId: 'world_15_drowned',
    name: 'Trench of the Forgotten Leviathan',
    icon: '🔱',
    unlockCondition: 'Defeat Nymara with only Water and Abyssal towers deployed',
    rewardSummary: '350 Abyssal Pearls, Relic: Trident of the Sovereign',
    mapId: 'map_secret_abyssal_trench',
    description: 'The deepest ocean trench in Eternia where the primordial Leviathan rests beneath titanic pressure.',
    rewardCurrencies: {
      abyssalPearls: 350,
      gems: 300,
      silver: 20000
    }
  },
  {
    id: 'secret_level_4',
    worldId: 'world_16_hollow',
    name: 'Sanctum of the Pale Bell',
    icon: '🔔',
    unlockCondition: 'Ring all 4 ancient catacomb bells in Stage 16-5 without pausing',
    rewardSummary: '600 Spirit Fragments, Bellkeeper Soul Vestige',
    mapId: 'map_secret_pale_bell',
    description: 'A hidden bell chamber in the catacombs where ghostly spirits chant praises to the departed sovereign.',
    rewardCurrencies: {
      spiritFragments: 600,
      gems: 220,
      silver: 16000
    }
  },
  {
    id: 'secret_level_5',
    worldId: 'world_17_mechanical',
    name: 'The Overclocked Core',
    icon: '⚡',
    unlockCondition: 'Build 5 Tier-5 Mechanical Towers in a single match in World 17',
    rewardSummary: '450 Gear Tokens, Clockwork Automaton Pet',
    mapId: 'map_secret_overclocked_core',
    description: 'The central power reactor of the Clockwork Citadel humming at dangerous thermodynamic frequencies.',
    rewardCurrencies: {
      gearTokens: 450,
      gems: 280,
      silver: 22000
    }
  },
  {
    id: 'secret_level_6',
    worldId: 'world_18_crown',
    name: "Aetherion's Celestial Observatory",
    icon: '🔭',
    unlockCondition: "Survive wave 25 of Eternity's Crown on Nightmare or Eternal difficulty",
    rewardSummary: '500 Astral Medallions, 200 Crown Tokens',
    mapId: 'map_secret_astral_observatory',
    description: 'A floating ring platform high above the atmosphere overlooking the spinning galaxies of the cosmos.',
    rewardCurrencies: {
      astralMedallions: 500,
      crownTokens: 200,
      gems: 400
    }
  },
  {
    id: 'secret_level_7',
    worldId: 'world_13_obsidian',
    name: 'The Molten Foundry',
    icon: '⚒️',
    unlockCondition: 'Fuse 3 Volcanic and Fire towers during combat',
    rewardSummary: '300 Mastery Seals, Obsidian Core Cache',
    mapId: 'map_secret_molten_foundry',
    description: 'An active forge bubbling with molten iron, enabling extreme rapid fire for all heat-based weapons.',
    rewardCurrencies: {
      masterySeals: 300,
      obsidianCore: 300,
      silver: 14000
    }
  },
  {
    id: 'secret_level_8',
    worldId: 'world_14_crystalheim',
    name: 'The Shattered Prisms',
    icon: '✨',
    unlockCondition: 'Complete Stage 14-8 without using any active consumables',
    rewardSummary: '350 Hero Insignias, Prism Shard Cluster',
    mapId: 'map_secret_shattered_prisms',
    description: 'A maze of rotating quartz mirrors that reflect laser beams across the entire battlefield.',
    rewardCurrencies: {
      heroInsignias: 350,
      prismShards: 350,
      gems: 250
    }
  },
  {
    id: 'secret_level_9',
    worldId: 'world_17_mechanical',
    name: 'The Steamwork Labyrinth',
    icon: '🌀',
    unlockCondition: 'Achieve 100% path efficiency with zero creeps leaking in World 17',
    rewardSummary: '400 Gear Tokens, 100 Crown Tokens',
    mapId: 'map_secret_steamwork_labyrinth',
    description: 'A maze of shifting iron gears and steam exhausts that dynamically redirect creeping invaders.',
    rewardCurrencies: {
      gearTokens: 400,
      crownTokens: 100,
      silver: 25000
    }
  },
  {
    id: 'secret_level_10',
    worldId: 'world_18_crown',
    name: 'The Throne of the First Sovereign',
    icon: '👑',
    unlockCondition: 'Reach Account Level 120 and unlock all 18 Campaign Worlds',
    rewardSummary: '1000 Crown Tokens, First Sovereign Master Title, 1000 Gems',
    mapId: 'map_secret_throne_first_sovereign',
    description: 'The ultimate sacred summit where the eternal laws of Bastion of Eternia were first inscribed.',
    rewardCurrencies: {
      crownTokens: 1000,
      gems: 1000,
      masterySeals: 500,
      silver: 50000
    }
  }
];

// ==============================================================================
// 10 STAGE MECHANICS DEFINITIONS
// ==============================================================================

export const STAGE_MECHANICS_DATA: StageMechanicDefinition[] = [
  {
    id: 'mech_moving_path',
    type: 'moving_path',
    name: 'Moving Path (Conveyor Platforms)',
    description: 'Shifting stone platforms and mechanical conveyors alter the creep path every 5 waves, forcing adaptive defense.',
    icon: '🛤️',
    environmentEffect: 'Path waypoints translate dynamically based on sector clock cycles.',
    playerInteraction: 'Players can build directional gates to steer creeps into tower crossfire.'
  },
  {
    id: 'mech_ancient_switches',
    type: 'ancient_switches',
    name: 'Ancient Switches',
    description: 'Interactive ground pressure switches that activate spike traps, flamethrowers, or barrier gates when clicked.',
    icon: '🔘',
    environmentEffect: 'Switches recharge every 20 seconds after activation.',
    playerInteraction: 'Clicking switches triggers area traps dealing 1500 true damage to walking creeps.'
  },
  {
    id: 'mech_mana_storm',
    type: 'mana_storm',
    name: 'Mana Storm',
    description: 'Turbulent celestial storms sweeping across the battlefield, periodically boosting spell power and speeding spell cooldowns.',
    icon: '⚡',
    environmentEffect: 'Mana storms cycle every 30 seconds, reducing spell cooldowns by 50% for 10 seconds.',
    playerInteraction: 'Timing tower spells during the storm triples their projectile output.'
  },
  {
    id: 'mech_frozen_ground',
    type: 'frozen_ground',
    name: 'Frozen Ground',
    description: 'Permafrost sheet covering sections of the path. Creeps slide with increased velocity but suffer 50% higher freeze vulnerability.',
    icon: '❄️',
    environmentEffect: 'Path friction is reduced by 60%, causing sliding and drifting.',
    playerInteraction: 'Ice and Frost towers turn sliding creeps into shatterable crystal statues.'
  },
  {
    id: 'mech_ruined_bridges',
    type: 'ruined_bridges',
    name: 'Ruined Bridges',
    description: 'Fragile stone bridges across chasms that collapse under heavy boss weight, rerouting subsequent waves.',
    icon: '🌉',
    environmentEffect: 'Bridges support 50 small units or 1 titan before crumbling into the chasm.',
    playerInteraction: 'Engineers can spend 200 gold to rebuild or reinforce damaged bridges.'
  },
  {
    id: 'mech_crystal_barriers',
    type: 'crystal_barriers',
    name: 'Crystal Barriers',
    description: 'Resonating quartz pillars that shield nearby towers and reflect enemy projectiles back towards bosses.',
    icon: '💎',
    environmentEffect: 'Barriers absorb 5000 ranged damage before entering 15s recharge state.',
    playerInteraction: 'Channeling hero abilities into the barrier creates an overcharged shockwave.'
  },
  {
    id: 'mech_portal_network',
    type: 'portal_network',
    name: 'Portal Network',
    description: 'Twin spatial rifts that teleport walking creeps from one quadrant of the map directly across into another.',
    icon: '🌀',
    environmentEffect: 'Entry rift transports creeps instantaneously to exit rift.',
    playerInteraction: 'Players can deploy Rift Sentry towers to intercept emerging teleported creeps.'
  },
  {
    id: 'mech_ancient_guardian',
    type: 'ancient_guardian',
    name: 'Ancient Guardian (Sleeping Colossus)',
    description: 'A dormant stone behemoth stationed at the crossroads that awakens when fed 1000 gold or arcane energy.',
    icon: '🗿',
    environmentEffect: 'Guardian sweeps stone fists dealing massive physical damage to all lane invaders.',
    playerInteraction: 'Click to channel hero energy into the guardian to trigger Colossus Stomp.'
  },
  {
    id: 'mech_resource_wells',
    type: 'resource_wells',
    name: 'Resource Wells (Mana Springs)',
    description: 'Natural geysers emitting gold nuggets and mana essence at periodic intervals during the battle.',
    icon: '⛲',
    environmentEffect: 'Wells erupt every 25 seconds producing bonus silver and mana.',
    playerInteraction: 'Stationing a hero near the well extracts double resources.'
  },
  {
    id: 'mech_dark_zones',
    type: 'dark_zones',
    name: 'Dark Zones (Shadow Fog)',
    description: 'Dense patches of necrotic miasma obscuring creep sightlines and granting stealth to creeping units.',
    icon: '🌑',
    environmentEffect: 'Towers inside dark zones suffer -30% vision range unless illuminated.',
    playerInteraction: 'Scout flares, Holy towers, and Fire towers permanently purge dark zone shadows.'
  }
];
