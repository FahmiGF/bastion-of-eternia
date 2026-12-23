import { TowerDefinition, TowerSpecializationBranch, TowerMasteryChallenge, UpgradeNode } from '../types/game';

// Helper to create 3-path 5-tier upgrades adhering to Bloons TD 5-2-0 rule
function makeUpgradeTree(prefix: string, towerName: string, element: string): [UpgradeNode[], UpgradeNode[], UpgradeNode[]] {
  return [
    [
      { id: `${prefix}_1_1`, name: `${element} Focus`, tier: 1 as const, cost: 120, description: `+20% ${towerName} attack damage`, statBoosts: { damage: 15 } },
      { id: `${prefix}_1_2`, name: `${element} Potency`, tier: 2 as const, cost: 260, description: `+35% damage and +1 Pierce`, statBoosts: { damage: 35, pierce: 1 } },
      { id: `${prefix}_1_3`, name: `${element} Overload`, tier: 3 as const, cost: 650, description: `Attacks detonate in secondary ${element.toLowerCase()} shockwaves`, statBoosts: { damage: 85, splashRadius: 25 } },
      { id: `${prefix}_1_4`, name: `${element} Apex`, tier: 4 as const, cost: 1800, description: `Massive damage surge and 35% armor shred`, statBoosts: { damage: 220, pierce: 2 } },
      { id: `${prefix}_1_5`, name: `Sovereign ${element} Cataclysm`, tier: 5 as const, cost: 5500, description: `Unleashes catastrophic ${element.toLowerCase()} energy destroying waves`, statBoosts: { damage: 650, splashRadius: 40, attackSpeed: 0.4 } }
    ],
    [
      { id: `${prefix}_2_1`, name: 'Rapid Modulation', tier: 1 as const, cost: 110, description: '+25% Attack Speed', statBoosts: { attackSpeed: 0.25 } },
      { id: `${prefix}_2_2`, name: 'High Frequency', tier: 2 as const, cost: 240, description: '+40% Attack Speed and +15 Range', statBoosts: { attackSpeed: 0.4, range: 15 } },
      { id: `${prefix}_2_3`, name: 'Kinetic Accelerator', tier: 3 as const, cost: 620, description: 'Every third shot triggers a double burst', statBoosts: { attackSpeed: 0.6, damage: 45 } },
      { id: `${prefix}_2_4`, name: 'Hyper-Drive System', tier: 4 as const, cost: 1750, description: 'Continuous uninterrupted stream of projectiles', statBoosts: { attackSpeed: 1.0, range: 25 } },
      { id: `${prefix}_2_5`, name: `Omni-Velocity Overdrive`, tier: 5 as const, cost: 5200, description: 'Fires at near light-speed with continuous armor-piercing barrages', statBoosts: { attackSpeed: 1.8, damage: 320, pierce: 3 } }
    ],
    [
      { id: `${prefix}_3_1`, name: 'Long Sight Optics', tier: 1 as const, cost: 90, description: '+30 Attack Range and reveals stealth/camo creeps', statBoosts: { range: 30, camoDetection: true } },
      { id: `${prefix}_3_2`, name: 'Tactical Trajectory', tier: 2 as const, cost: 210, description: '+45 Range and +2 Pierce', statBoosts: { range: 45, pierce: 2 } },
      { id: `${prefix}_3_3`, name: 'Support Resonance', tier: 3 as const, cost: 580, description: 'Grants +15% damage aura to adjacent allied towers', statBoosts: { range: 30, damage: 50 } },
      { id: `${prefix}_3_4`, name: 'Sovereign Beacon', tier: 4 as const, cost: 1600, description: 'Generates 250 bonus gold per wave and slows nearby creeps by 30%', statBoosts: { range: 40, goldPerWave: 250 } },
      { id: `${prefix}_3_5`, name: `Grand Sovereign Bastion`, tier: 5 as const, cost: 4900, description: 'Massive battlefield presence granting global range buffs and heavy economic tithes', statBoosts: { range: 80, damage: 400, goldPerWave: 750 } }
    ]
  ];
}

export const EXPANSION_5_TOWERS: Record<string, TowerDefinition> = {
  // ============================================================================
  // 1. VOLCANIC FAMILY (6)
  // ============================================================================
  volcanic_mortar: {
    id: 'volcanic_mortar',
    name: 'Volcanic Mortar',
    title: 'Slag Launcher',
    class: 'artillery',
    faction: 'ignis',
    race: 'elemental',
    rarity: 'rare',
    baseCost: 240,
    description: 'Hurls superheated volcanic boulders that shatter on impact, leaving molten pools of slag on the path.',
    color: '#dc2626',
    accentColor: '#991b1b',
    icon: '🌋',
    damageRole: 'splash',
    baseStats: { range: 170, damage: 75, attackSpeed: 0.6, pierce: 10, splashRadius: 65, damageType: 'fire' },
    upgradePaths: makeUpgradeTree('vmor', 'Volcanic Mortar', 'Magma')
  },
  magma_spire: {
    id: 'magma_spire',
    name: 'Magma Spire',
    title: 'Caldera Monolith',
    class: 'mage',
    faction: 'ignis',
    race: 'elemental',
    rarity: 'epic',
    baseCost: 320,
    description: 'Channels subterranean thermal heat into continuous magma fissures beneath creeping enemies.',
    color: '#b91c1c',
    accentColor: '#7f1d1d',
    icon: '🔥',
    damageRole: 'hybrid',
    baseStats: { range: 140, damage: 45, attackSpeed: 1.5, pierce: 4, damageType: 'fire' },
    upgradePaths: makeUpgradeTree('mspire', 'Magma Spire', 'Thermal')
  },
  pyroclastic_sentry: {
    id: 'pyroclastic_sentry',
    name: 'Pyroclastic Sentry',
    title: 'Basalt Vanguard',
    class: 'barracks',
    faction: 'ignis',
    race: 'elemental',
    rarity: 'uncommon',
    baseCost: 190,
    description: 'Stationary obsidian soldiers coated in glowing embers that immolate creeps blocking their path.',
    color: '#ea580c',
    accentColor: '#c2410c',
    icon: '🗿',
    damageRole: 'support',
    baseStats: { range: 90, damage: 25, attackSpeed: 1.3, pierce: 3, damageType: 'physical' },
    upgradePaths: makeUpgradeTree('pyrosen', 'Pyroclastic Sentry', 'Basalt')
  },
  lava_catapult: {
    id: 'lava_catapult',
    name: 'Lava Catapult',
    title: 'Obsidian Siege Engine',
    class: 'artillery',
    faction: 'ignis',
    race: 'dwarf',
    rarity: 'epic',
    baseCost: 360,
    description: 'Heavy dwarven catapult flinging cauldrons of pressurized liquid obsidian across great distances.',
    color: '#ef4444',
    accentColor: '#b91c1c',
    icon: '💣',
    damageRole: 'splash',
    baseStats: { range: 210, damage: 95, attackSpeed: 0.5, pierce: 12, splashRadius: 75, damageType: 'fire' },
    upgradePaths: makeUpgradeTree('lvacat', 'Lava Catapult', 'Obsidian')
  },
  obsidian_obelisk: {
    id: 'obsidian_obelisk',
    name: 'Obsidian Obelisk',
    title: 'Pyrium Resonator',
    class: 'support',
    faction: 'ignis',
    race: 'elemental',
    rarity: 'legendary',
    baseCost: 450,
    description: 'Pulsates heat waves that amplify fire damage of all allied towers and strip enemy armor.',
    color: '#7f1d1d',
    accentColor: '#450a0a',
    icon: '🏮',
    damageRole: 'support',
    baseStats: { range: 160, damage: 20, attackSpeed: 1.0, pierce: 8, damageType: 'fire' },
    upgradePaths: makeUpgradeTree('obsobel', 'Obsidian Obelisk', 'Pyrium')
  },
  infernal_foundry: {
    id: 'infernal_foundry',
    name: 'Infernal Foundry',
    title: 'Magma Smelter',
    class: 'support',
    faction: 'ignis',
    race: 'dwarf',
    rarity: 'rare',
    baseCost: 280,
    description: 'Smelts volcanic slag into trade ingots, generating steady bonus gold every wave while reinforcing nearby towers.',
    color: '#f97316',
    accentColor: '#ea580c',
    icon: '⚒️',
    damageRole: 'support',
    baseStats: { range: 110, damage: 10, attackSpeed: 0.8, pierce: 1, goldPerWave: 150, damageType: 'physical' },
    upgradePaths: makeUpgradeTree('inffnd', 'Infernal Foundry', 'Smelting')
  },

  // ============================================================================
  // 2. CRYSTAL FAMILY (6)
  // ============================================================================
  prismatic_prism: {
    id: 'prismatic_prism',
    name: 'Prismatic Prism',
    title: 'Focusing Crystal',
    class: 'mage',
    faction: 'arcana',
    race: 'construct',
    rarity: 'epic',
    baseCost: 310,
    description: 'Channels concentrated beams of refracted hard light that ramp in damage against single tough targets.',
    color: '#06b6d4',
    accentColor: '#0891b2',
    icon: '💎',
    damageRole: 'single_target',
    baseStats: { range: 180, damage: 65, attackSpeed: 1.6, pierce: 2, damageType: 'magical' },
    upgradePaths: makeUpgradeTree('prismp', 'Prismatic Prism', 'Refraction')
  },
  crystal_repeater: {
    id: 'crystal_repeater',
    name: 'Crystal Repeater',
    title: 'Hard-Light Crossbow',
    class: 'archer',
    faction: 'arcana',
    race: 'elf',
    rarity: 'rare',
    baseCost: 220,
    description: 'Rapidly discharges crystalline quartz flechettes that shatter upon striking armor.',
    color: '#38bdf8',
    accentColor: '#0284c7',
    icon: '🏹',
    damageRole: 'single_target',
    baseStats: { range: 175, damage: 32, attackSpeed: 2.2, pierce: 3, damageType: 'physical' },
    upgradePaths: makeUpgradeTree('crysrep', 'Crystal Repeater', 'Quartz')
  },
  quartz_reflector: {
    id: 'quartz_reflector',
    name: 'Quartz Reflector',
    title: 'Mirror Ward',
    class: 'support',
    faction: 'arcana',
    race: 'construct',
    rarity: 'uncommon',
    baseCost: 180,
    description: 'Reflective crystal facets that shield nearby towers and bounce enemy spell projectiles backwards.',
    color: '#a5f3fc',
    accentColor: '#67e8f9',
    icon: '🪞',
    damageRole: 'support',
    baseStats: { range: 130, damage: 15, attackSpeed: 1.0, pierce: 4, damageType: 'magical' },
    upgradePaths: makeUpgradeTree('qtzref', 'Quartz Reflector', 'Mirror')
  },
  geode_mortar: {
    id: 'geode_mortar',
    name: 'Geode Mortar',
    title: 'Cluster Sunderer',
    class: 'artillery',
    faction: 'arcana',
    race: 'construct',
    rarity: 'epic',
    baseCost: 340,
    description: 'Launches brittle hollow geodes packed with amethyst crystal shards that explode into shrapnel.',
    color: '#818cf8',
    accentColor: '#6366f1',
    icon: '🔮',
    damageRole: 'splash',
    baseStats: { range: 190, damage: 70, attackSpeed: 0.7, pierce: 8, splashRadius: 60, damageType: 'magical' },
    upgradePaths: makeUpgradeTree('geodmor', 'Geode Mortar', 'Geode')
  },
  gem_channeler: {
    id: 'gem_channeler',
    name: 'Gem Channeler',
    title: 'Arcane Conduit',
    class: 'mage',
    faction: 'arcana',
    race: 'elf',
    rarity: 'legendary',
    baseCost: 460,
    description: 'Channels high-frequency arcane harmonics that jump across up to 5 consecutive enemies.',
    color: '#c084fc',
    accentColor: '#a855f7',
    icon: '💠',
    damageRole: 'hybrid',
    baseStats: { range: 165, damage: 55, attackSpeed: 1.4, pierce: 5, damageType: 'magical' },
    upgradePaths: makeUpgradeTree('gemchn', 'Gem Channeler', 'Harmonic')
  },
  singing_spire: {
    id: 'singing_spire',
    name: 'Singing Spire',
    title: 'Acoustic Monolith',
    class: 'support',
    faction: 'arcana',
    race: 'construct',
    rarity: 'rare',
    baseCost: 260,
    description: 'Emits continuous harmonic vibrations that disorient marching creeps, reducing their movement speed by 40%.',
    color: '#e0e7ff',
    accentColor: '#c7d2fe',
    icon: '🔔',
    damageRole: 'support',
    baseStats: { range: 150, damage: 18, attackSpeed: 1.2, pierce: 8, damageType: 'magical' },
    upgradePaths: makeUpgradeTree('singspr', 'Singing Spire', 'Acoustic')
  },

  // ============================================================================
  // 3. ABYSSAL FAMILY (6)
  // ============================================================================
  trench_harpooner: {
    id: 'trench_harpooner',
    name: 'Trench Harpooner',
    title: 'Deepsea Ballista',
    class: 'archer',
    faction: 'abyssal',
    race: 'merfolk',
    rarity: 'rare',
    baseCost: 230,
    description: 'Fires heavy barbed steel harpoons that impale deep monsters and tether them in place.',
    color: '#0f766e',
    accentColor: '#115e59',
    icon: '🔱',
    damageRole: 'single_target',
    baseStats: { range: 195, damage: 68, attackSpeed: 1.1, pierce: 2, damageType: 'physical' },
    upgradePaths: makeUpgradeTree('trnhrp', 'Trench Harpooner', 'Harpoon')
  },
  tidal_monolith: {
    id: 'tidal_monolith',
    name: 'Tidal Monolith',
    title: 'Oceanic Pillar',
    class: 'mage',
    faction: 'abyssal',
    race: 'merfolk',
    rarity: 'epic',
    baseCost: 330,
    description: 'Summons crushing tidal surges that knock marching enemies backward along the road.',
    color: '#0e7490',
    accentColor: '#155e75',
    icon: '🌊',
    damageRole: 'hybrid',
    baseStats: { range: 155, damage: 50, attackSpeed: 1.2, pierce: 6, splashRadius: 40, damageType: 'water' },
    upgradePaths: makeUpgradeTree('tidmono', 'Tidal Monolith', 'Tidal')
  },
  coral_barricade: {
    id: 'coral_barricade',
    name: 'Coral Barricade',
    title: 'Living Reef Barrier',
    class: 'barracks',
    faction: 'abyssal',
    race: 'elemental',
    rarity: 'uncommon',
    baseCost: 175,
    description: 'Deploys sturdy coral sentinels that regenerate HP rapidly and reflect thorn damage.',
    color: '#f43f5e',
    accentColor: '#e11d48',
    icon: '🪸',
    damageRole: 'support',
    baseStats: { range: 85, damage: 22, attackSpeed: 1.2, pierce: 3, damageType: 'physical' },
    upgradePaths: makeUpgradeTree('crlbar', 'Coral Barricade', 'Reef')
  },
  depth_charge_cannon: {
    id: 'depth_charge_cannon',
    name: 'Depth Charge Cannon',
    title: 'Sub-Surface Mortar',
    class: 'artillery',
    faction: 'abyssal',
    race: 'merfolk',
    rarity: 'epic',
    baseCost: 350,
    description: 'Launches delayed hydraulic depth charges that detonate with massive shockwaves under enemy groups.',
    color: '#065f46',
    accentColor: '#064e3b',
    icon: '💣',
    damageRole: 'splash',
    baseStats: { range: 185, damage: 88, attackSpeed: 0.6, pierce: 10, splashRadius: 70, damageType: 'water' },
    upgradePaths: makeUpgradeTree('dchgcan', 'Depth Charge Cannon', 'Hydraulic')
  },
  siren_sanctuary: {
    id: 'siren_sanctuary',
    name: 'Siren Sanctuary',
    title: 'Voice of the Depths',
    class: 'support',
    faction: 'abyssal',
    race: 'merfolk',
    rarity: 'legendary',
    baseCost: 470,
    description: 'Chants haunting sea melodies that pacify incoming creeps, halting their movement for 2.5s.',
    color: '#2dd4bf',
    accentColor: '#14b8a6',
    icon: '🧜‍♀️',
    damageRole: 'support',
    baseStats: { range: 160, damage: 25, attackSpeed: 0.9, pierce: 8, damageType: 'magical' },
    upgradePaths: makeUpgradeTree('sirsnc', 'Siren Sanctuary', 'Siren')
  },
  abyssal_well: {
    id: 'abyssal_well',
    name: 'Abyssal Well',
    title: 'Brine Siphon',
    class: 'support',
    faction: 'abyssal',
    race: 'merfolk',
    rarity: 'rare',
    baseCost: 270,
    description: 'Siphons deep ocean pearls and brine minerals to yield bonus income and grant life regeneration to heroes.',
    color: '#1e293b',
    accentColor: '#0f172a',
    icon: '⛲',
    damageRole: 'support',
    baseStats: { range: 120, damage: 12, attackSpeed: 0.8, pierce: 1, goldPerWave: 160, damageType: 'water' },
    upgradePaths: makeUpgradeTree('abswell', 'Abyssal Well', 'Brine')
  },

  // ============================================================================
  // 4. MECHANICAL FAMILY (6)
  // ============================================================================
  brass_gatling: {
    id: 'brass_gatling',
    name: 'Brass Gatling',
    title: 'Rotary Automaton Cannon',
    class: 'archer',
    faction: 'machina',
    race: 'construct',
    rarity: 'rare',
    baseCost: 250,
    description: 'Six rotating brass barrels that spin up to maximum cadence, shredding single targets with kinetic rounds.',
    color: '#d97706',
    accentColor: '#b45309',
    icon: '⚙️',
    damageRole: 'single_target',
    baseStats: { range: 165, damage: 18, attackSpeed: 3.5, pierce: 2, damageType: 'physical' },
    upgradePaths: makeUpgradeTree('brsgat', 'Brass Gatling', 'Rotary')
  },
  steam_catapult: {
    id: 'steam_catapult',
    name: 'Steam Catapult',
    title: 'Pressure Launcher',
    class: 'artillery',
    faction: 'machina',
    race: 'construct',
    rarity: 'rare',
    baseCost: 290,
    description: 'Harnesses high-pressure steam boilers to fling shrapnel-filled iron casings into marching clusters.',
    color: '#b45309',
    accentColor: '#92400e',
    icon: '🚂',
    damageRole: 'splash',
    baseStats: { range: 180, damage: 72, attackSpeed: 0.8, pierce: 8, splashRadius: 55, damageType: 'physical' },
    upgradePaths: makeUpgradeTree('stmpcat', 'Steam Catapult', 'Pressure')
  },
  clockwork_automaton: {
    id: 'clockwork_automaton',
    name: 'Clockwork Automaton',
    title: 'Brass Sentinel',
    class: 'barracks',
    faction: 'machina',
    race: 'construct',
    rarity: 'uncommon',
    baseCost: 200,
    description: 'Self-winding mechanical soldiers clad in heavy brass plating that block elite enemies with ease.',
    color: '#78350f',
    accentColor: '#451a03',
    icon: '🤖',
    damageRole: 'support',
    baseStats: { range: 90, damage: 28, attackSpeed: 1.1, pierce: 4, damageType: 'physical' },
    upgradePaths: makeUpgradeTree('clkatm', 'Clockwork Automaton', 'Brass')
  },
  tesla_dynamo: {
    id: 'tesla_dynamo',
    name: 'Tesla Dynamo',
    title: 'Arc Generator',
    class: 'mage',
    faction: 'machina',
    race: 'construct',
    rarity: 'epic',
    baseCost: 370,
    description: 'Discharges high-voltage lightning arcs that leap between up to 6 targets, shocking and stunning them.',
    color: '#38bdf8',
    accentColor: '#0284c7',
    icon: '⚡',
    damageRole: 'hybrid',
    baseStats: { range: 160, damage: 52, attackSpeed: 1.4, pierce: 6, damageType: 'lightning' },
    upgradePaths: makeUpgradeTree('tsldyn', 'Tesla Dynamo', 'Voltage')
  },
  cogwheel_workshop: {
    id: 'cogwheel_workshop',
    name: 'Cogwheel Workshop',
    title: 'Overclock Station',
    class: 'support',
    faction: 'machina',
    race: 'construct',
    rarity: 'epic',
    baseCost: 320,
    description: 'Engineers overclock kits for all adjacent mechanical and physical towers, boosting attack rate by 30%.',
    color: '#f59e0b',
    accentColor: '#d97706',
    icon: '🛠️',
    damageRole: 'support',
    baseStats: { range: 135, damage: 15, attackSpeed: 1.0, pierce: 4, damageType: 'physical' },
    upgradePaths: makeUpgradeTree('cogwrk', 'Cogwheel Workshop', 'Overclock')
  },
  gear_refinery: {
    id: 'gear_refinery',
    name: 'Gear Refinery',
    title: 'Automated Coin Press',
    class: 'support',
    faction: 'machina',
    race: 'construct',
    rarity: 'rare',
    baseCost: 260,
    description: 'Stamps out gold coins and gear tokens each wave, maximizing player income while reinforcing walls.',
    color: '#fbbf24',
    accentColor: '#f59e0b',
    icon: '🪙',
    damageRole: 'support',
    baseStats: { range: 110, damage: 10, attackSpeed: 0.8, pierce: 1, goldPerWave: 180, damageType: 'physical' },
    upgradePaths: makeUpgradeTree('gearref', 'Gear Refinery', 'Coinage')
  },

  // ============================================================================
  // 5. SPECTRAL FAMILY (6)
  // ============================================================================
  phantom_ballista: {
    id: 'phantom_ballista',
    name: 'Phantom Ballista',
    title: 'Soul Piercer',
    class: 'archer',
    faction: 'umbra',
    race: 'undead',
    rarity: 'rare',
    baseCost: 240,
    description: 'Fires spectral arrows that phase through armor and magical shields, damaging the life essence beneath.',
    color: '#c084fc',
    accentColor: '#9333ea',
    icon: '🏹',
    damageRole: 'single_target',
    baseStats: { range: 190, damage: 62, attackSpeed: 1.2, pierce: 4, damageType: 'shadow' },
    upgradePaths: makeUpgradeTree('phntbal', 'Phantom Ballista', 'Spectral')
  },
  soul_urn: {
    id: 'soul_urn',
    name: 'Soul Urn',
    title: 'Necrotic Siphon',
    class: 'mage',
    faction: 'umbra',
    race: 'undead',
    rarity: 'epic',
    baseCost: 330,
    description: 'Harvests departed souls of defeated creeps, releasing seeking spirit bolts that hunt the strongest foe.',
    color: '#a855f7',
    accentColor: '#7e22ce',
    icon: '🏺',
    damageRole: 'hybrid',
    baseStats: { range: 160, damage: 58, attackSpeed: 1.3, pierce: 4, damageType: 'shadow' },
    upgradePaths: makeUpgradeTree('soulurn', 'Soul Urn', 'Necrotic')
  },
  crypt_vanguard: {
    id: 'crypt_vanguard',
    name: 'Crypt Vanguard',
    title: 'Deathless Knights',
    class: 'barracks',
    faction: 'umbra',
    race: 'undead',
    rarity: 'uncommon',
    baseCost: 185,
    description: 'Resurrected spectral knights that rise again 3 seconds after falling in battle, stalling tough bosses.',
    color: '#6b21a8',
    accentColor: '#581c87',
    icon: '🛡️',
    damageRole: 'support',
    baseStats: { range: 85, damage: 24, attackSpeed: 1.2, pierce: 3, damageType: 'physical' },
    upgradePaths: makeUpgradeTree('crpvng', 'Crypt Vanguard', 'Deathless')
  },
  bell_of_lament: {
    id: 'bell_of_lament',
    name: 'Bell of Lament',
    title: 'Crypt Chime',
    class: 'support',
    faction: 'umbra',
    race: 'undead',
    rarity: 'rare',
    baseCost: 260,
    description: 'Tolls a somber ghostly chime that weakens enemy armor and increases magic damage taken by 25%.',
    color: '#7c3aed',
    accentColor: '#6d28d9',
    icon: '🔔',
    damageRole: 'support',
    baseStats: { range: 145, damage: 20, attackSpeed: 1.1, pierce: 6, damageType: 'shadow' },
    upgradePaths: makeUpgradeTree('bellam', 'Bell of Lament', 'Lament')
  },
  ghost_mortar: {
    id: 'ghost_mortar',
    name: 'Ghost Mortar',
    title: 'Ectoplasm Howitzer',
    class: 'artillery',
    faction: 'umbra',
    race: 'undead',
    rarity: 'epic',
    baseCost: 350,
    description: 'Fires pressurized ectoplasm bombs that burst into ghostly fire, inflicting persistent curse damage.',
    color: '#8b5cf6',
    accentColor: '#7c3aed',
    icon: '💣',
    damageRole: 'splash',
    baseStats: { range: 185, damage: 78, attackSpeed: 0.7, pierce: 10, splashRadius: 65, damageType: 'shadow' },
    upgradePaths: makeUpgradeTree('ghstmor', 'Ghost Mortar', 'Ectoplasm')
  },
  ossuary_shrine: {
    id: 'ossuary_shrine',
    name: 'Ossuary Shrine',
    title: 'Catacomb Reliquary',
    class: 'support',
    faction: 'umbra',
    race: 'undead',
    rarity: 'legendary',
    baseCost: 480,
    description: 'Converts spirit fragments into silver and arcane dust while generating a fear aura that slows creeps.',
    color: '#4c1d95',
    accentColor: '#3b0764',
    icon: '🏛️',
    damageRole: 'support',
    baseStats: { range: 150, damage: 18, attackSpeed: 0.9, pierce: 8, goldPerWave: 170, damageType: 'shadow' },
    upgradePaths: makeUpgradeTree('ossushr', 'Ossuary Shrine', 'Reliquary')
  },

  // ============================================================================
  // 6. CELESTIAL FAMILY (6)
  // ============================================================================
  solar_lance: {
    id: 'solar_lance',
    name: 'Solar Lance',
    title: 'Sunfire Projector',
    class: 'archer',
    faction: 'solaris',
    race: 'angel',
    rarity: 'rare',
    baseCost: 260,
    description: 'Focuses pure sunlight into hyper-velocity energy lances dealing true damage that ignores armor.',
    color: '#eab308',
    accentColor: '#ca8a04',
    icon: '☀️',
    damageRole: 'single_target',
    baseStats: { range: 200, damage: 72, attackSpeed: 1.3, pierce: 2, damageType: 'holy' },
    upgradePaths: makeUpgradeTree('sollnc', 'Solar Lance', 'Sunfire')
  },
  astral_beacon: {
    id: 'astral_beacon',
    name: 'Astral Beacon',
    title: 'Cosmic Lighthouse',
    class: 'support',
    faction: 'solaris',
    race: 'angel',
    rarity: 'epic',
    baseCost: 310,
    description: 'Illuminates the entire quadrant of the battlefield, stripping camo stealth and granting +25% range.',
    color: '#facc15',
    accentColor: '#eab308',
    icon: '🌟',
    damageRole: 'support',
    baseStats: { range: 220, damage: 15, attackSpeed: 1.0, pierce: 10, camoDetection: true, damageType: 'holy' },
    upgradePaths: makeUpgradeTree('astbcn', 'Astral Beacon', 'Illumination')
  },
  seraphic_bastion: {
    id: 'seraphic_bastion',
    name: 'Seraphic Bastion',
    title: 'Divine Paladins',
    class: 'barracks',
    faction: 'solaris',
    race: 'angel',
    rarity: 'uncommon',
    baseCost: 210,
    description: 'Golden winged defenders who hold the line, generating divine shields that absorb 400 damage.',
    color: '#fef08a',
    accentColor: '#fde047',
    icon: '🕊️',
    damageRole: 'support',
    baseStats: { range: 95, damage: 30, attackSpeed: 1.2, pierce: 3, damageType: 'holy' },
    upgradePaths: makeUpgradeTree('srphbst', 'Seraphic Bastion', 'Seraphic')
  },
  supernova_cannon: {
    id: 'supernova_cannon',
    name: 'Supernova Cannon',
    title: 'Cosmic Collapse Engine',
    class: 'artillery',
    faction: 'solaris',
    race: 'angel',
    rarity: 'legendary',
    baseCost: 490,
    description: 'Compresses stellar plasma into a miniature supernova, vaporizing wave clusters in blinding white heat.',
    color: '#f59e0b',
    accentColor: '#d97706',
    icon: '💥',
    damageRole: 'splash',
    baseStats: { range: 200, damage: 110, attackSpeed: 0.5, pierce: 12, splashRadius: 80, damageType: 'holy' },
    upgradePaths: makeUpgradeTree('spncann', 'Supernova Cannon', 'Supernova')
  },
  zodiac_resonator: {
    id: 'zodiac_resonator',
    name: 'Zodiac Resonator',
    title: 'Star Alignment Ring',
    class: 'mage',
    faction: 'solaris',
    race: 'angel',
    rarity: 'epic',
    baseCost: 380,
    description: 'Draws on 12 stellar constellations to cast rotating elemental rays matching the target weakness.',
    color: '#6366f1',
    accentColor: '#4f46e5',
    icon: '✨',
    damageRole: 'hybrid',
    baseStats: { range: 175, damage: 60, attackSpeed: 1.5, pierce: 4, damageType: 'holy' },
    upgradePaths: makeUpgradeTree('zodres', 'Zodiac Resonator', 'Zodiac')
  },
  stellar_observatory: {
    id: 'stellar_observatory',
    name: 'Stellar Observatory',
    title: 'Astral Scriptorium',
    class: 'support',
    faction: 'solaris',
    race: 'angel',
    rarity: 'rare',
    baseCost: 290,
    description: 'Charts celestial alignments each wave to earn astral medallions and provide +20% critical chance.',
    color: '#818cf8',
    accentColor: '#6366f1',
    icon: '🔭',
    damageRole: 'support',
    baseStats: { range: 130, damage: 14, attackSpeed: 0.8, pierce: 1, goldPerWave: 190, damageType: 'holy' },
    upgradePaths: makeUpgradeTree('stlobs', 'Stellar Observatory', 'Stellar')
  }
};

// ==============================================================================
// 3 SPECIALIZATION BRANCHES DEFINITIONS & BUFFS
// ==============================================================================

export const TOWER_SPECIALIZATIONS_CONFIG: Record<
  TowerSpecializationBranch,
  {
    name: string;
    description: string;
    icon: string;
    statMultiplier: {
      damage: number;
      range: number;
      attackSpeed: number;
      critMultiplier: number;
      auraBonus: number;
    };
  }
> = {
  destruction: {
    name: 'Branch of Destruction',
    description: 'Sacrifices attack cadence for overwhelming, catastrophic strike damage and critical bursts.',
    icon: '💥',
    statMultiplier: {
      damage: 1.3,
      range: 1.0,
      attackSpeed: 0.9,
      critMultiplier: 1.5,
      auraBonus: 1.0
    }
  },
  precision: {
    name: 'Branch of Precision',
    description: 'Maximizes target acquisition range, firing velocity, and piercing armor-penetration.',
    icon: '🎯',
    statMultiplier: {
      damage: 1.0,
      range: 1.35,
      attackSpeed: 1.25,
      critMultiplier: 1.2,
      auraBonus: 1.0
    }
  },
  utility: {
    name: 'Branch of Utility',
    description: 'Expands support auras, reduces cooldown of tower spells, and boosts gold generation.',
    icon: '🛠️',
    statMultiplier: {
      damage: 0.95,
      range: 1.15,
      attackSpeed: 1.1,
      critMultiplier: 1.0,
      auraBonus: 1.4
    }
  }
};

// ==============================================================================
// TOWER MASTERY CHALLENGES (Board of Masteries)
// ==============================================================================

export const TOWER_MASTERY_CHALLENGES: TowerMasteryChallenge[] = [
  {
    id: 'mast_volcanic_1',
    towerId: 'volcanic_mortar',
    branch: 'destruction',
    name: 'Volcanic Eradication',
    description: 'Defeat 500 enemies using Volcanic Mortar under the Branch of Destruction.',
    targetKills: 500,
    targetDamage: 50000,
    targetWaves: 15,
    rewardCurrency: { masterySeals: 150, gems: 50 },
    rewardTitle: 'Lord of Molten Slag'
  },
  {
    id: 'mast_prismatic_1',
    towerId: 'prismatic_prism',
    branch: 'precision',
    name: 'Crystal Focus',
    description: 'Deal 100,000 damage with Prismatic Prism using the Branch of Precision.',
    targetKills: 350,
    targetDamage: 100000,
    targetWaves: 20,
    rewardCurrency: { masterySeals: 180, gems: 60 },
    rewardTitle: 'Flawless Facet'
  },
  {
    id: 'mast_gatling_1',
    towerId: 'brass_gatling',
    branch: 'destruction',
    name: 'Overclocked Bullets',
    description: 'Survive 25 waves with Brass Gatling dealing at least 75,000 damage.',
    targetKills: 600,
    targetDamage: 75000,
    targetWaves: 25,
    rewardCurrency: { masterySeals: 200, gems: 70 },
    rewardTitle: 'Master Mechanist'
  },
  {
    id: 'mast_harpooner_1',
    towerId: 'trench_harpooner',
    branch: 'precision',
    name: 'Abyssal Impalement',
    description: 'Defeat 40 elite monsters with Trench Harpooner.',
    targetKills: 400,
    targetDamage: 80000,
    targetWaves: 18,
    rewardCurrency: { masterySeals: 160, gems: 50 },
    rewardTitle: 'Trench Captain'
  },
  {
    id: 'mast_solarlance_1',
    towerId: 'solar_lance',
    branch: 'precision',
    name: 'Starlight Piercing',
    description: 'Slay 300 enemies with Solar Lance without losing a single castle life.',
    targetKills: 300,
    targetDamage: 90000,
    targetWaves: 20,
    rewardCurrency: { masterySeals: 220, gems: 80 },
    rewardTitle: 'Solar Justiciar'
  },
  {
    id: 'mast_ghostmortar_1',
    towerId: 'ghost_mortar',
    branch: 'utility',
    name: 'Crypt Haunting',
    description: 'Apply ectoplasm curse to 800 enemies with Ghost Mortar.',
    targetKills: 450,
    targetDamage: 60000,
    targetWaves: 22,
    rewardCurrency: { masterySeals: 170, gems: 55 },
    rewardTitle: 'Ghost Harbinger'
  }
];
