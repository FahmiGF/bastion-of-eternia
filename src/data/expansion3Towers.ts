import { TowerDefinition } from '../types/game';

export const EXPANSION3_TOWERS: Record<string, TowerDefinition> = {
  // 1. Dragonfire Bastion
  dragonfire_bastion: {
    id: 'dragonfire_bastion',
    name: 'Dragonfire Bastion',
    title: 'Draconic Flame Citadel',
    class: 'siege',
    faction: 'infernal',
    race: 'dragonborn',
    rarity: 'legendary',
    baseCost: 550,
    description: 'Ancient fortress forge channeling the roaring flame-breath of elder red dragons in devastating wide arcs.',
    color: '#dc2626',
    accentColor: '#b91c1c',
    icon: '🏰🔥',
    baseStats: {
      range: 140,
      damage: 48,
      attackSpeed: 1.1,
      pierce: 8,
      damageType: 'fire',
      splashRadius: 45
    },
    upgradePaths: [
      [
        { id: 'dfb_1_1', name: 'Scorched Earth', tier: 1, cost: 160, description: '+8 Damage and flame burns for 2s', statBoosts: { damage: 8 } },
        { id: 'dfb_1_2', name: 'Draconic Pressure', tier: 2, cost: 340, description: '+25 Splash radius and +2 Pierce', statBoosts: { splashRadius: 25, pierce: 2 } },
        { id: 'dfb_1_3', name: 'Netherfire Cauldron', tier: 3, cost: 850, description: 'Flame turns violet, melting 30% of creep armor', statBoosts: { damage: 24, splashRadius: 20 } },
        { id: 'dfb_1_4', name: 'Inferno Mortar', tier: 4, cost: 2400, description: 'Launches draconic napalm clusters across the track', statBoosts: { damage: 70, pierce: 6 } },
        { id: 'dfb_1_5', name: 'Wrath of the Fire Drake', tier: 5, cost: 7200, description: 'Channels continuous dragon breath incinerating waves in seconds', statBoosts: { damage: 240, attackSpeed: 0.8 } }
      ],
      [
        { id: 'dfb_2_1', name: 'Dragon Scale Plating', tier: 1, cost: 140, description: '+15 Range and fortified ramparts', statBoosts: { range: 15 } },
        { id: 'dfb_2_2', name: 'Molten Shrapnel', tier: 2, cost: 320, description: 'Attacks burst into burning rock shards', statBoosts: { damage: 14, splashRadius: 15 } },
        { id: 'dfb_2_3', name: 'Pyroclastic Surge', tier: 3, cost: 780, description: 'Periodic shockwave knocks back enemy creeps', statBoosts: { damage: 32, knockbackPower: 30 } },
        { id: 'dfb_2_4', name: 'Cataclysmic Vent', tier: 4, cost: 2200, description: 'Erupts lava pools along path that persist for 6s', statBoosts: { damage: 85, range: 25 } },
        { id: 'dfb_2_5', name: 'Primordial Magma Heart', tier: 5, cost: 6800, description: 'Active Ability: Detonates entire map in a sea of liquid fire', statBoosts: { damage: 220 }, grantsAbility: { id: 'dfb_volcano', name: 'Volcanic Rupture', description: 'Deals 800 fire damage to all creeps on screen', cooldown: 35, icon: '🌋' } }
      ],
      [
        { id: 'dfb_3_1', name: 'Dragon Eye Sights', tier: 1, cost: 120, description: '+30 Range and detects stealth creeps', statBoosts: { range: 30, camoDetection: true } },
        { id: 'dfb_3_2', name: 'Kindled Heat', tier: 2, cost: 280, description: 'Nearby infernal towers gain +15% attack speed', statBoosts: { attackSpeed: 0.2 } },
        { id: 'dfb_3_3', name: 'Wing-Beat Draft', tier: 3, cost: 650, description: 'Pushes flying enemies backward with furnace winds', statBoosts: { damage: 20, knockbackPower: 25 } },
        { id: 'dfb_3_4', name: 'Dragon Guard Garrison', tier: 4, cost: 1800, description: 'Spawns 2 elite dragonborn guards to defend the road', statBoosts: { damage: 50, range: 20 } },
        { id: 'dfb_3_5', name: 'Elder Sovereign Forge', tier: 5, cost: 6200, description: 'Allied fire attacks trigger 50% critical explosions', statBoosts: { damage: 160, attackSpeed: 0.5 } }
      ]
    ]
  },

  // 2. Celestial Prism
  celestial_prism: {
    id: 'celestial_prism',
    name: 'Celestial Prism',
    title: 'Starlight Harmonic Beacon',
    class: 'support',
    faction: 'arcane',
    race: 'celestial',
    rarity: 'rare',
    baseCost: 320,
    description: 'Refracts pure cosmic starlight, amplifying the power and range of all allied towers within its radiant aura.',
    color: '#38bdf8',
    accentColor: '#0ea5e9',
    icon: '💎✨',
    baseStats: {
      range: 150,
      damage: 18,
      attackSpeed: 1.5,
      pierce: 4,
      damageType: 'holy',
      camoDetection: true
    },
    upgradePaths: [
      [
        { id: 'cp_1_1', name: 'Starlight Focus', tier: 1, cost: 110, description: '+20 Range for beacon aura', statBoosts: { range: 20 } },
        { id: 'cp_1_2', name: 'Prismatic Beam', tier: 2, cost: 240, description: '+6 Damage and pierces 2 more enemies', statBoosts: { damage: 6, pierce: 2 } },
        { id: 'cp_1_3', name: 'Solar Resonance', tier: 3, cost: 620, description: 'Towers inside aura gain +20% attack speed', statBoosts: { attackSpeed: 0.3 } },
        { id: 'cp_1_4', name: 'Constellation Grid', tier: 4, cost: 1750, description: 'Links with adjacent prisms to create laser tripwires', statBoosts: { damage: 45, pierce: 6 } },
        { id: 'cp_1_5', name: 'Supercluster Singularity', tier: 5, cost: 5500, description: 'Amplifies all towers in aura by +50% damage and true pierce', statBoosts: { damage: 140, attackSpeed: 0.6 } }
      ],
      [
        { id: 'cp_2_1', name: 'Astral Ward', tier: 1, cost: 130, description: '+10 Damage to demonic and undead creeps', statBoosts: { damage: 10 } },
        { id: 'cp_2_2', name: 'Photonic Lance', tier: 2, cost: 290, description: 'Continuous holy beam that burns targets', statBoosts: { damage: 16 } },
        { id: 'cp_2_3', name: 'Supernova Beacon', tier: 3, cost: 700, description: 'Pulses a blinding flash every 5 seconds', statBoosts: { damage: 35, splashRadius: 30 } },
        { id: 'cp_2_4', name: 'Galactic Sweep', tier: 4, cost: 1900, description: 'Sweeps a cosmic ray 360 degrees around tower', statBoosts: { damage: 80, range: 40 } },
        { id: 'cp_2_5', name: 'Pillar of Creation', tier: 5, cost: 6000, description: 'Active Ability: Calls down a pillar of starlight vaporizing dense mobs', statBoosts: { damage: 200 }, grantsAbility: { id: 'cp_starlight', name: 'Starlight Smite', description: 'Summons cosmic laser dealing 1000 damage', cooldown: 30, icon: '🌟' } }
      ],
      [
        { id: 'cp_3_1', name: 'True Sight Spectrum', tier: 1, cost: 90, description: 'Reveals all stealth enemies for all allied towers in range', statBoosts: { camoDetection: true, range: 30 } },
        { id: 'cp_3_2', name: 'Mana Well Refraction', tier: 2, cost: 220, description: 'Generates 50 bonus Gold at the end of every wave', statBoosts: { goldPerWave: 50 } },
        { id: 'cp_3_3', name: 'Clarity Field', tier: 3, cost: 580, description: 'Reduces active ability cooldowns of nearby towers by 20%', statBoosts: { range: 25 } },
        { id: 'cp_3_4', name: 'Ethereal Harmony', tier: 4, cost: 1600, description: 'Shields castle lives, regenerating 1 life every 2 waves', statBoosts: { goldPerWave: 150 } },
        { id: 'cp_3_5', name: 'Omnipresent Zenith', tier: 5, cost: 5200, description: 'Aura covers the entire battlefield map', statBoosts: { range: 300, goldPerWave: 400 } }
      ]
    ]
  },

  // 3. Frostbite Citadel
  frostbite_citadel: {
    id: 'frostbite_citadel',
    name: 'Frostbite Citadel',
    title: 'Glacial Rampart Bastion',
    class: 'barracks',
    faction: 'solaris',
    race: 'dwarf',
    rarity: 'rare',
    baseCost: 380,
    description: 'Northern dwarven garrison training heavy ice-armored shieldbearers who freeze marching invaders on contact.',
    color: '#0284c7',
    accentColor: '#38bdf8',
    icon: '🏰❄️',
    baseStats: {
      range: 120,
      damage: 24,
      attackSpeed: 1.0,
      pierce: 3,
      damageType: 'physical',
      slowEffect: { multiplier: 0.6, duration: 2.5 }
    },
    upgradePaths: [
      [
        { id: 'fbc_1_1', name: 'Rime Axes', tier: 1, cost: 120, description: '+6 Damage and applies frostbite', statBoosts: { damage: 6 } },
        { id: 'fbc_1_2', name: 'Glacial Shields', tier: 2, cost: 260, description: 'Shieldbearers gain +100 HP and +20 Armor', statBoosts: { damage: 12 } },
        { id: 'fbc_1_3', name: 'Frostbite Barricade', tier: 3, cost: 680, description: 'Spawns 3 Frost Dwarves who slow enemies by 50%', statBoosts: { damage: 28, slowEffect: { multiplier: 0.5, duration: 3.5 } } },
        { id: 'fbc_1_4', name: 'Permafrost Halberdiers', tier: 4, cost: 1950, description: 'Soldiers cleave multiple enemies with freezing strikes', statBoosts: { damage: 70, pierce: 4 } },
        { id: 'fbc_1_5', name: 'Frozen Bastion King', tier: 5, cost: 6100, description: 'Spawns a Frost Juggernaut who freezes any creep in solid ice on hit', statBoosts: { damage: 210, attackSpeed: 0.5 } }
      ],
      [
        { id: 'fbc_2_1', name: 'Spiked Ice Moat', tier: 1, cost: 140, description: 'Enemies near garrison take 10 continuous frost damage', statBoosts: { damage: 8, range: 15 } },
        { id: 'fbc_2_2', name: 'Hail Cannon', tier: 2, cost: 300, description: 'Citadel roof fires heavy ice boulders at distant creeps', statBoosts: { damage: 18, range: 35 } },
        { id: 'fbc_2_3', name: 'Blizzard Trap', tier: 3, cost: 720, description: 'Freezes ground, reducing all enemy movement speed by 40%', statBoosts: { damage: 35, splashRadius: 40 } },
        { id: 'fbc_2_4', name: 'Avalanche Mortar', tier: 4, cost: 2100, description: 'Drops huge snow masses that bury and stun creeps for 2s', statBoosts: { damage: 95, knockbackPower: 35 } },
        { id: 'fbc_2_5', name: 'Eye of the Absolute Winter', tier: 5, cost: 6500, description: 'Active Ability: Freezes all enemies on screen in blocks of ice for 6s', statBoosts: { damage: 240 }, grantsAbility: { id: 'fbc_freeze_all', name: 'Flash Freeze', description: 'Stops all creeps in solid ice for 6 seconds', cooldown: 40, icon: '🧊' } }
      ],
      [
        { id: 'fbc_3_1', name: 'Dwarven Rationing', tier: 1, cost: 100, description: 'Reduces soldier respawn time by 25%', statBoosts: { attackSpeed: 0.2 } },
        { id: 'fbc_3_2', name: 'Ice Fortifications', tier: 2, cost: 240, description: 'Soldiers reflect 25% physical damage back to attackers', statBoosts: { damage: 10 } },
        { id: 'fbc_3_3', name: 'Shatter Cleave', tier: 3, cost: 640, description: 'Frozen creeps take 2x critical damage when struck', statBoosts: { damage: 32 } },
        { id: 'fbc_3_4', name: 'Vanguard of the North', tier: 4, cost: 1800, description: 'Deploys 4 heavy armored frost guardians across 2 lanes', statBoosts: { damage: 80, range: 25 } },
        { id: 'fbc_3_5', name: 'Citadel of the Ice Lords', tier: 5, cost: 5800, description: 'Soldiers become invulnerable for 5s upon taking fatal damage', statBoosts: { damage: 180, attackSpeed: 0.6 } }
      ]
    ]
  },

  // 4. Thundercoil Tower
  thundercoil_tower: {
    id: 'thundercoil_tower',
    name: 'Thundercoil Tower',
    title: 'Tesla Storm Battery',
    class: 'ranged',
    faction: 'stormforged',
    race: 'golem',
    rarity: 'rare',
    baseCost: 360,
    description: 'High-voltage copper coils that build up galvanic energy, discharging forked lightning bolts between enemy groups.',
    color: '#06b6d4',
    accentColor: '#0891b2',
    icon: '⚡🗼',
    baseStats: {
      range: 135,
      damage: 34,
      attackSpeed: 1.2,
      pierce: 5,
      damageType: 'lightning',
      chainCount: 4
    },
    upgradePaths: [
      [
        { id: 'tct_1_1', name: 'Copper Arc', tier: 1, cost: 130, description: '+2 Lightning chain jumps', statBoosts: { chainCount: 2 } },
        { id: 'tct_1_2', name: 'High Voltage', tier: 2, cost: 280, description: '+12 Damage per lightning bolt', statBoosts: { damage: 12 } },
        { id: 'tct_1_3', name: 'Cascading Shock', tier: 3, cost: 720, description: 'Bolts jump up to 8 targets, shocking them for 1s', statBoosts: { chainCount: 4, damage: 26 } },
        { id: 'tct_1_4', name: 'Plasma Arc Reactor', tier: 4, cost: 2100, description: 'Arcs jump between 14 enemies, disintegrating light shields', statBoosts: { chainCount: 6, damage: 80 } },
        { id: 'tct_1_5', name: 'Wrath of Thor', tier: 5, cost: 6500, description: 'Lightning arcs across infinite creeps, causing cascading micro-explosions', statBoosts: { damage: 250, chainCount: 15 } }
      ],
      [
        { id: 'tct_2_1', name: 'Capacitor Bank', tier: 1, cost: 120, description: '+20% Attack speed', statBoosts: { attackSpeed: 0.25 } },
        { id: 'tct_2_2', name: 'Overcharge Discharge', tier: 2, cost: 270, description: 'Every 3rd attack unleashes a thunderous blast', statBoosts: { damage: 16, splashRadius: 20 } },
        { id: 'tct_2_3', name: 'Ball Lightning Generator', tier: 3, cost: 750, description: 'Fires slow-moving plasma orbs that zap creeps as they travel', statBoosts: { damage: 38, splashRadius: 35 } },
        { id: 'tct_2_4', name: 'Ionizing Field', tier: 4, cost: 2000, description: 'Electrified floor continuously zaps creeps entering range', statBoosts: { damage: 90, range: 30 } },
        { id: 'tct_2_5', name: 'Gigawatt Singularity', tier: 5, cost: 6400, description: 'Active Ability: Calls down an orbital ion beam annihilating bosses', statBoosts: { damage: 230 }, grantsAbility: { id: 'tct_ion_beam', name: 'Orbital Ion Strike', description: 'Blasts designated target for 1200 lightning damage', cooldown: 30, icon: '🛰️' } }
      ],
      [
        { id: 'tct_3_1', name: 'Static Sensor', tier: 1, cost: 100, description: 'Detects stealth creeps and +25 Range', statBoosts: { range: 25, camoDetection: true } },
        { id: 'tct_3_2', name: 'Galvanic Stun', tier: 2, cost: 250, description: 'Attacks have a 20% chance to stun enemies for 1s', statBoosts: { damage: 8 } },
        { id: 'tct_3_3', name: 'Magnetic Induction', tier: 3, cost: 650, description: 'Disrupts robotic and armored enemies, stripping 40% armor', statBoosts: { damage: 25, range: 20 } },
        { id: 'tct_3_4', name: 'Superconductor Relay', tier: 4, cost: 1850, description: 'Empowers nearby stormforged towers with +35% attack speed', statBoosts: { damage: 65, attackSpeed: 0.4 } },
        { id: 'tct_3_5', name: 'Master of Tempests', tier: 5, cost: 5900, description: 'Permanent storm cloud follows boss, shocking it continuously', statBoosts: { damage: 190, range: 50 } }
      ]
    ]
  },

  // 5. Soul Lantern
  soul_lantern: {
    id: 'soul_lantern',
    name: 'Soul Lantern',
    title: 'Spectral Hearth',
    class: 'support',
    faction: 'void',
    race: 'shadow',
    rarity: 'epic',
    baseCost: 390,
    description: 'Traps ethereal spirits from defeated creeps to fuel terrifying soul blasts and harvest bonus silver resources.',
    color: '#6366f1',
    accentColor: '#4f46e5',
    icon: '🏮👻',
    baseStats: {
      range: 130,
      damage: 30,
      attackSpeed: 1.1,
      pierce: 4,
      damageType: 'magic',
      goldPerWave: 40
    },
    upgradePaths: [
      [
        { id: 'sl_1_1', name: 'Spirit Wick', tier: 1, cost: 120, description: '+8 Damage and +15 Range', statBoosts: { damage: 8, range: 15 } },
        { id: 'sl_1_2', name: 'Soul Siphon', tier: 2, cost: 260, description: 'Defeated creeps grant +2 bonus gold', statBoosts: { damage: 14, goldPerWave: 60 } },
        { id: 'sl_1_3', name: 'Spectral Wisp Swarm', tier: 3, cost: 700, description: 'Releases 3 homing wisps every attack', statBoosts: { damage: 32, pierce: 3 } },
        { id: 'sl_1_4', name: 'Torment Chamber', tier: 4, cost: 1950, description: 'Wisps haunt creeps, causing them to take 30% increased magic damage', statBoosts: { damage: 85 } },
        { id: 'sl_1_5', name: 'Phylactery of the Damned', tier: 5, cost: 6200, description: 'Releases a giant specter that devours non-boss creeps under 25% HP', statBoosts: { damage: 240, attackSpeed: 0.5 } }
      ],
      [
        { id: 'sl_2_1', name: 'Chilling Flame', tier: 1, cost: 110, description: 'Attacks slow creeps by 25% for 2s', statBoosts: { slowEffect: { multiplier: 0.75, duration: 2.0 } } },
        { id: 'sl_2_2', name: 'Grim Radiance', tier: 2, cost: 250, description: 'Reveals stealth creeps in lantern aura', statBoosts: { camoDetection: true, range: 25 } },
        { id: 'sl_2_3', name: 'Necrotic Miasma', tier: 3, cost: 680, description: 'Deals 20 damage per second to all creeps inside aura', statBoosts: { damage: 28, splashRadius: 40 } },
        { id: 'sl_2_4', name: 'Grave Harvest', tier: 4, cost: 1850, description: 'Every 20 creeps slain permanently raises lantern damage by +10', statBoosts: { damage: 75, goldPerWave: 120 } },
        { id: 'sl_2_5', name: 'Grim Reaper Manifest', tier: 5, cost: 6000, description: 'Active Ability: Summons Death to slash all enemies on the path', statBoosts: { damage: 210 }, grantsAbility: { id: 'sl_death_slash', name: 'Reaper Harvest', description: 'Deals 900 true damage to all targets in path', cooldown: 35, icon: '💀' } }
      ],
      [
        { id: 'sl_3_1', name: 'Echoing Bell', tier: 1, cost: 100, description: 'Increases range by 25', statBoosts: { range: 25 } },
        { id: 'sl_3_2', name: 'Spirit Offering', tier: 2, cost: 230, description: 'Nearby shadow and void towers gain +15% damage', statBoosts: { damage: 12 } },
        { id: 'sl_3_3', name: 'Haunting Wail', tier: 3, cost: 620, description: 'Wails periodically disorient creeps, turning them backward for 1.5s', statBoosts: { damage: 25, knockbackPower: 25 } },
        { id: 'sl_3_4', name: 'Soul Link Totem', tier: 4, cost: 1750, description: 'Links creeps together; damage dealt to one transfers to all linked creeps', statBoosts: { damage: 65, pierce: 6 } },
        { id: 'sl_3_5', name: 'Eternity Beacon', tier: 5, cost: 5600, description: 'Restores 1 Castle Life for every 50 creeps slain', statBoosts: { damage: 170, goldPerWave: 350 } }
      ]
    ]
  },

  // 6. Worldroot Spire
  worldroot_spire: {
    id: 'worldroot_spire',
    name: 'Worldroot Spire',
    title: 'Gnarled Heart-Tree',
    class: 'arcane',
    faction: 'sylvan',
    race: 'elf',
    rarity: 'rare',
    baseCost: 350,
    description: 'Channels primordial earth magic through sacred elder roots that erupt from beneath the path to impale marching foes.',
    color: '#15803d',
    accentColor: '#166534',
    icon: '🌳🔮',
    baseStats: {
      range: 140,
      damage: 32,
      attackSpeed: 1.1,
      pierce: 5,
      damageType: 'physical',
      knockbackPower: 15
    },
    upgradePaths: [
      [
        { id: 'wrs_1_1', name: 'Sharp Brambles', tier: 1, cost: 110, description: '+8 Damage and +1 Pierce', statBoosts: { damage: 8, pierce: 1 } },
        { id: 'wrs_1_2', name: 'Deep Root Tap', tier: 2, cost: 250, description: '+25 Range and roots erupt faster', statBoosts: { range: 25, attackSpeed: 0.2 } },
        { id: 'wrs_1_3', name: 'Briar Impalement', tier: 3, cost: 680, description: 'Roots impale creeps, stunning them for 1.5s', statBoosts: { damage: 28, knockbackPower: 25 } },
        { id: 'wrs_1_4', name: 'Ironwood Stakes', tier: 4, cost: 1900, description: 'Massive stakes erupt, dealing 120 damage and shredding armor', statBoosts: { damage: 80, pierce: 4 } },
        { id: 'wrs_1_5', name: 'World Tree Pillar', tier: 5, cost: 5900, description: 'Erupts colossal trunk sections that pin bosses in place for 4s', statBoosts: { damage: 230, pierce: 10 } }
      ],
      [
        { id: 'wrs_2_1', name: 'Sap Infusion', tier: 1, cost: 120, description: 'Applies sticky sap, slowing creeps by 30%', statBoosts: { slowEffect: { multiplier: 0.7, duration: 2.5 } } },
        { id: 'wrs_2_2', name: 'Verdant Spores', tier: 2, cost: 280, description: 'Emits poisonous spores that deal continuous damage', statBoosts: { damage: 15, splashRadius: 20 } },
        { id: 'wrs_2_3', name: 'Canopy Canopy', tier: 3, cost: 720, description: 'Sylvan towers in range gain +20% range and attack speed', statBoosts: { damage: 30, range: 30 } },
        { id: 'wrs_2_4', name: 'Entangling Overgrowth', tier: 4, cost: 2000, description: 'Vines entangle entire wave segments, stopping march for 3s', statBoosts: { damage: 75, splashRadius: 40 } },
        { id: 'wrs_2_5', name: 'Wrath of the Primeval Grove', tier: 5, cost: 6200, description: 'Active Ability: Awaken elder roots to entangle all enemies on map', statBoosts: { damage: 210 }, grantsAbility: { id: 'wrs_entangle_all', name: 'Primeval Entangle', description: 'Stops all creeps on screen for 5 seconds', cooldown: 35, icon: '🌿' } }
      ],
      [
        { id: 'wrs_3_1', name: 'Forest Whispers', tier: 1, cost: 90, description: 'Stealth detection for all creeps touching roots', statBoosts: { camoDetection: true, range: 20 } },
        { id: 'wrs_3_2', name: 'Spring Blossom', tier: 2, cost: 220, description: 'Produces +60 gold at wave completion', statBoosts: { goldPerWave: 60 } },
        { id: 'wrs_3_3', name: 'Lifebloom Nectar', tier: 3, cost: 600, description: 'Heals stationed soldiers by 30 HP/s in radius', statBoosts: { damage: 20, range: 25 } },
        { id: 'wrs_3_4', name: 'Ancient Oak Aegis', tier: 4, cost: 1750, description: 'Grants castle +10 max lives and shields against boss leaks', statBoosts: { damage: 60, goldPerWave: 150 } },
        { id: 'wrs_3_5', name: 'Heart of Eternia', tier: 5, cost: 5500, description: 'Passively restores 1 Castle Life every wave and +300 bonus gold', statBoosts: { damage: 160, goldPerWave: 300 } }
      ]
    ]
  },

  // 7. Void Singularity
  void_singularity: {
    id: 'void_singularity',
    name: 'Void Singularity',
    title: 'Dark Matter Core',
    class: 'arcane',
    faction: 'void',
    race: 'shadow',
    rarity: 'legendary',
    baseCost: 520,
    description: 'Miniature black hole generator that exerts immense gravitational pull, drawing enemies toward its event horizon.',
    color: '#4c1d95',
    accentColor: '#312e81',
    icon: '🕳️🌀',
    baseStats: {
      range: 130,
      damage: 42,
      attackSpeed: 1.0,
      pierce: 6,
      damageType: 'magic',
      knockbackPower: -30,
      splashRadius: 35
    },
    upgradePaths: [
      [
        { id: 'vs_1_1', name: 'Gravity Wells', tier: 1, cost: 150, description: '+15 Pull force toward center', statBoosts: { knockbackPower: -15 } },
        { id: 'vs_1_2', name: 'Tidal Compression', tier: 2, cost: 320, description: '+12 Damage and +20 Splash radius', statBoosts: { damage: 12, splashRadius: 20 } },
        { id: 'vs_1_3', name: 'Event Horizon', tier: 3, cost: 820, description: 'Creeps pulled into center suffer 50 continuous void burn', statBoosts: { damage: 36, knockbackPower: -25 } },
        { id: 'vs_1_4', name: 'Hawking Radiation', tier: 4, cost: 2300, description: 'Disintegrates 40% of enemy armor and magic shield', statBoosts: { damage: 95, pierce: 5 } },
        { id: 'vs_1_5', name: 'Supermassive Collapse', tier: 5, cost: 7000, description: 'Instantly crushes non-boss creeps under 20% HP into nothingness', statBoosts: { damage: 270, splashRadius: 50 } }
      ],
      [
        { id: 'vs_2_1', name: 'Warp Expansion', tier: 1, cost: 130, description: '+25 Range and faster rotation', statBoosts: { range: 25, attackSpeed: 0.2 } },
        { id: 'vs_2_2', name: 'Null Space Pulse', tier: 2, cost: 290, description: 'Pulses void energy, slowing creeps by 40%', statBoosts: { slowEffect: { multiplier: 0.6, duration: 2.0 } } },
        { id: 'vs_2_3', name: 'Dark Nebula', tier: 3, cost: 760, description: 'Covers track in dark matter, silencing creep abilities', statBoosts: { damage: 32, range: 30 } },
        { id: 'vs_2_4', name: 'Antimatter Vortex', tier: 4, cost: 2150, description: 'Creates a secondary vortex that traps flying units', statBoosts: { damage: 85, attackSpeed: 0.4 } },
        { id: 'vs_2_5', name: 'Dimensional Devourer', tier: 5, cost: 6600, description: 'Active Ability: Opens colossal black hole swallowing 50% of the active wave', statBoosts: { damage: 240 }, grantsAbility: { id: 'vs_black_hole', name: 'Black Hole Maw', description: 'Pulls entire wave into center dealing 1200 damage', cooldown: 40, icon: '🌌' } }
      ],
      [
        { id: 'vs_3_1', name: 'Dark Sensor', tier: 1, cost: 110, description: 'Reveals stealth creeps caught in the gravitational vortex', statBoosts: { camoDetection: true, range: 20 } },
        { id: 'vs_3_2', name: 'Void Resonance', tier: 2, cost: 250, description: 'Void towers deal +20% damage to targets in vortex', statBoosts: { damage: 14 } },
        { id: 'vs_3_3', name: 'Time Dilation Horizon', tier: 3, cost: 680, description: 'Creeps inside vortex take 50% longer to execute abilities', statBoosts: { damage: 30, range: 25 } },
        { id: 'vs_3_4', name: 'Singularity Link', tier: 4, cost: 1850, description: 'Generates 5 bonus Gold for every creep pulled into horizon', statBoosts: { damage: 70, goldPerWave: 160 } },
        { id: 'vs_3_5', name: 'Chronos-Void Singularity', tier: 5, cost: 6000, description: 'Completely stops time for 4s for all creeps caught in the center', statBoosts: { damage: 200, range: 45 } }
      ]
    ]
  },

  // 8. Astral Cannon
  astral_cannon: {
    id: 'astral_cannon',
    name: 'Astral Cannon',
    title: 'Starlight Siege Battery',
    class: 'siege',
    faction: 'arcane',
    race: 'celestial',
    rarity: 'epic',
    baseCost: 460,
    description: 'Long-range celestial artillery that fires condensed star shells that explode into radiant stardust clusters.',
    color: '#6366f1',
    accentColor: '#4338ca',
    icon: '☄️💣',
    baseStats: {
      range: 180,
      damage: 65,
      attackSpeed: 0.7,
      pierce: 6,
      damageType: 'holy',
      splashRadius: 50,
      projectileSpeed: 450
    },
    upgradePaths: [
      [
        { id: 'ac_1_1', name: 'Dense Star Core', tier: 1, cost: 150, description: '+18 Damage and +10 Splash radius', statBoosts: { damage: 18, splashRadius: 10 } },
        { id: 'ac_1_2', name: 'High-Trajectory Barrel', tier: 2, cost: 310, description: '+35 Range to strike distant creeps', statBoosts: { range: 35 } },
        { id: 'ac_1_3', name: 'Stardust Cluster Bombs', tier: 3, cost: 780, description: 'Shells split into 4 secondary holy bomblets', statBoosts: { damage: 45, pierce: 3 } },
        { id: 'ac_1_4', name: 'Supernova Howitzer', tier: 4, cost: 2200, description: 'Blasts leave glowing radiant pools dealing 60 DPS for 4s', statBoosts: { damage: 110, splashRadius: 25 } },
        { id: 'ac_1_5', name: 'Orbital Starfall Mortar', tier: 5, cost: 6800, description: 'Fires massive meteorites that crack the earth and annihilate dense hordes', statBoosts: { damage: 320, splashRadius: 40 } }
      ],
      [
        { id: 'ac_2_1', name: 'Rapid Loader Servo', tier: 1, cost: 130, description: '+25% Attack speed', statBoosts: { attackSpeed: 0.25 } },
        { id: 'ac_2_2', name: 'Guided Starlight', tier: 2, cost: 280, description: 'Shells track fastest creeps and never miss', statBoosts: { damage: 15, projectileSpeed: 150 } },
        { id: 'ac_2_3', name: 'Shockwave Concussion', tier: 3, cost: 720, description: 'Shell explosions stun creeps for 1.2s', statBoosts: { damage: 35, knockbackPower: 30 } },
        { id: 'ac_2_4', name: 'Hyper-Velocity Bore', tier: 4, cost: 2050, description: 'Shots travel instantaneously and pierce through 8 targets', statBoosts: { damage: 90, pierce: 5 } },
        { id: 'ac_2_5', name: 'Celestial Wrath Overcharge', tier: 5, cost: 6400, description: 'Active Ability: Barrages entire path with 8 orbital star strikes', statBoosts: { damage: 260 }, grantsAbility: { id: 'ac_star_barrage', name: 'Starfall Barrage', description: 'Calls down 8 meteors dealing 1500 total holy damage', cooldown: 35, icon: '🌠' } }
      ],
      [
        { id: 'ac_3_1', name: 'Celestial Spotter', tier: 1, cost: 110, description: 'Stealth detection and +20 Range', statBoosts: { camoDetection: true, range: 20 } },
        { id: 'ac_3_2', name: 'Piercing Starlight', tier: 2, cost: 260, description: 'Shells ignore 30% of enemy physical armor', statBoosts: { damage: 20 } },
        { id: 'ac_3_3', name: 'Radiant Fallout', tier: 3, cost: 660, description: 'Enemies hit glow with starlight, taking +20% damage from all towers', statBoosts: { damage: 38 } },
        { id: 'ac_3_4', name: 'Bunker Fortification', tier: 4, cost: 1850, description: 'Fortifies cannon against boss attacks and increases splash by 30', statBoosts: { damage: 75, splashRadius: 30 } },
        { id: 'ac_3_5', name: 'Eye of the Heavens', tier: 5, cost: 5900, description: 'Infinite range: cannon can target any creep anywhere on the map', statBoosts: { range: 600, damage: 210 } }
      ]
    ]
  },

  // 9. Titan Ballista
  titan_ballista: {
    id: 'titan_ballista',
    name: 'Titan Ballista',
    title: 'Siege Bolt Launcher',
    class: 'ranged',
    faction: 'ironclad',
    race: 'human',
    rarity: 'epic',
    baseCost: 440,
    description: 'Colossal steel-framed ballista firing massive iron bolts that skewer multiple heavy armored units in a straight line.',
    color: '#64748b',
    accentColor: '#334155',
    icon: '🏹⚙️',
    baseStats: {
      range: 175,
      damage: 72,
      attackSpeed: 0.8,
      pierce: 6,
      damageType: 'physical',
      camoDetection: false
    },
    upgradePaths: [
      [
        { id: 'tb_1_1', name: 'Hardened Steel Bolts', tier: 1, cost: 140, description: '+20 Damage', statBoosts: { damage: 20 } },
        { id: 'tb_1_2', name: 'Barbed Harpoon Head', tier: 2, cost: 290, description: '+3 Pierce and inflicts bleeding', statBoosts: { damage: 15, pierce: 3 } },
        { id: 'tb_1_3', name: 'Armor Skewer', tier: 3, cost: 750, description: 'Bolts ignore 50% physical armor and knock back targets', statBoosts: { damage: 45, knockbackPower: 35 } },
        { id: 'tb_1_4', name: 'Dragon Impaler', tier: 4, cost: 2100, description: 'Deals 2.5x damage against flying and boss targets', statBoosts: { damage: 120, pierce: 4 } },
        { id: 'tb_1_5', name: 'Colossus Bane', tier: 5, cost: 6700, description: 'Launches telephone-pole sized bolts that pierce up to 20 heavy targets', statBoosts: { damage: 340, pierce: 14 } }
      ],
      [
        { id: 'tb_2_1', name: 'Torsion Winch', tier: 1, cost: 120, description: '+25% Attack speed', statBoosts: { attackSpeed: 0.25 } },
        { id: 'tb_2_2', name: 'Dual Bolt Carriage', tier: 2, cost: 280, description: 'Fires 2 bolts simultaneously per attack', statBoosts: { damage: 22, attackSpeed: 0.15 } },
        { id: 'tb_2_3', name: 'Repeating Magazine', tier: 3, cost: 710, description: 'Fires a rapid 3-bolt volley every 2 seconds', statBoosts: { damage: 40, attackSpeed: 0.3 } },
        { id: 'tb_2_4', name: 'Gatling Winch System', tier: 4, cost: 2000, description: 'Continuous rapid fire at 2.2 attacks per second', statBoosts: { damage: 85, attackSpeed: 0.6 } },
        { id: 'tb_2_5', name: 'Iron Tempest Machine', tier: 5, cost: 6300, description: 'Fires a relentless hail of steel skewering 100 bolts per minute', statBoosts: { damage: 230, attackSpeed: 1.2 } }
      ],
      [
        { id: 'tb_3_1', name: 'Telescopic Scope', tier: 1, cost: 100, description: '+35 Range and detects stealth targets', statBoosts: { range: 35, camoDetection: true } },
        { id: 'tb_3_2', name: 'Tether Cable', tier: 2, cost: 240, description: 'Tethers struck targets, slowing them by 35%', statBoosts: { slowEffect: { multiplier: 0.65, duration: 2.0 } } },
        { id: 'tb_3_3', name: 'Electrified Cables', tier: 3, cost: 650, description: 'Tethers shock targets for 30 lightning damage', statBoosts: { damage: 32, range: 25 } },
        { id: 'tb_3_4', name: 'Titan Net Thrower', tier: 4, cost: 1800, description: 'Launches heavy steel nets that pin down boss creeps for 2.5s', statBoosts: { damage: 70, knockbackPower: 40 } },
        { id: 'tb_3_5', name: 'God-Slayer Siege Rig', tier: 5, cost: 5800, description: 'Active Ability: Fires a massive God-Slayer bolt that deals 2000 true damage', statBoosts: { damage: 190 }, grantsAbility: { id: 'tb_godslayer', name: 'God-Slayer Bolt', description: 'Deals 2000 true damage and pins target for 4s', cooldown: 35, icon: '🎯' } }
      ]
    ]
  },

  // 10. Runic Monolith
  runic_monolith: {
    id: 'runic_monolith',
    name: 'Runic Monolith',
    title: 'Ancient Obelisk of Power',
    class: 'support',
    faction: 'arcane',
    race: 'golem',
    rarity: 'rare',
    baseCost: 310,
    description: 'Chiseled titanite monolith carved with forgotten glyphs that radiate mystical amplification to nearby magic and siege towers.',
    color: '#8b5cf6',
    accentColor: '#6d28d9',
    icon: '🗿✨',
    baseStats: {
      range: 135,
      damage: 20,
      attackSpeed: 1.0,
      pierce: 4,
      damageType: 'magic',
      splashRadius: 30
    },
    upgradePaths: [
      [
        { id: 'rm_1_1', name: 'Rune of Force', tier: 1, cost: 110, description: '+8 Damage to monolith pulses', statBoosts: { damage: 8 } },
        { id: 'rm_1_2', name: 'Glyph of Amplification', tier: 2, cost: 240, description: 'Towers in range deal +15% magic damage', statBoosts: { damage: 12, range: 15 } },
        { id: 'rm_1_3', name: 'Empowerment Leyline', tier: 3, cost: 620, description: 'Allied towers gain +25% attack speed and +10% range', statBoosts: { range: 25, attackSpeed: 0.2 } },
        { id: 'rm_1_4', name: 'Runic Overdrive', tier: 4, cost: 1750, description: 'Towers in aura fire an extra secondary spell pulse', statBoosts: { damage: 55, splashRadius: 25 } },
        { id: 'rm_1_5', name: 'Archon Monolith Zenith', tier: 5, cost: 5600, description: 'Doubles all damage and pierce of magic towers within its radius', statBoosts: { damage: 180, range: 40 } }
      ],
      [
        { id: 'rm_2_1', name: 'Glyph of Warding', tier: 1, cost: 120, description: 'Fortifies castle against leak damage', statBoosts: { range: 15 } },
        { id: 'rm_2_2', name: 'Runic Burst', tier: 2, cost: 260, description: 'Releases a magical shockwave damaging all nearby creeps', statBoosts: { damage: 18, splashRadius: 35 } },
        { id: 'rm_2_3', name: 'Arcane Suppression', tier: 3, cost: 680, description: 'Silences enemy spellcasters and boss aura abilities', statBoosts: { damage: 35, range: 20 } },
        { id: 'rm_2_4', name: 'Leyline Nova', tier: 4, cost: 1900, description: 'Periodically detonates 150 magic damage across the entire path', statBoosts: { damage: 90, splashRadius: 50 } },
        { id: 'rm_2_5', name: 'Prismatic Cataclysm', tier: 5, cost: 6100, description: 'Active Ability: Detonates all runic energy for 1000 magic damage to all creeps', statBoosts: { damage: 220 }, grantsAbility: { id: 'rm_cataclysm', name: 'Runic Cataclysm', description: 'Deals 1000 magic damage across entire aura radius', cooldown: 30, icon: '💥' } }
      ],
      [
        { id: 'rm_3_1', name: 'Revealing Inscription', tier: 1, cost: 90, description: 'Reveals all stealth units entering aura', statBoosts: { camoDetection: true, range: 20 } },
        { id: 'rm_3_2', name: 'Alchemical Rune', tier: 2, cost: 220, description: 'Generates +40 gold at end of wave', statBoosts: { goldPerWave: 40 } },
        { id: 'rm_3_3', name: 'Mana Conduit', tier: 3, cost: 580, description: 'Reduces all hero and tower ability cooldowns by 15%', statBoosts: { range: 25 } },
        { id: 'rm_3_4', name: 'Fortune Inscription', tier: 4, cost: 1650, description: 'Allied kills inside aura grant +50% extra gold', statBoosts: { goldPerWave: 140 } },
        { id: 'rm_3_5', name: 'Eternal Font of Magic', tier: 5, cost: 5200, description: 'Passively produces 200 gold per wave and reduces cooldowns by 35%', statBoosts: { goldPerWave: 320, range: 50 } }
      ]
    ]
  },

  // 11. Phantom Observatory
  phantom_observatory: {
    id: 'phantom_observatory',
    name: 'Phantom Observatory',
    title: 'Ethereal Watchtower',
    class: 'support',
    faction: 'void',
    race: 'shadow',
    rarity: 'rare',
    baseCost: 330,
    description: 'Astronomical spire looking into the spectral plane, stripping enemy invisibility and marking weaknesses for extra critical damage.',
    color: '#6366f1',
    accentColor: '#3730a3',
    icon: '🔭👻',
    baseStats: {
      range: 160,
      damage: 16,
      attackSpeed: 1.2,
      pierce: 3,
      damageType: 'magic',
      camoDetection: true
    },
    upgradePaths: [
      [
        { id: 'po_1_1', name: 'Spectral Lens', tier: 1, cost: 100, description: '+25 Range and strips stealth permanently', statBoosts: { range: 25 } },
        { id: 'po_1_2', name: 'Astrological Targeter', tier: 2, cost: 230, description: 'Marked creeps take +15% damage from all allied towers', statBoosts: { damage: 8 } },
        { id: 'po_1_3', name: 'Weakness Divination', tier: 3, cost: 600, description: 'Towers attacking marked creeps gain +20% critical strike chance', statBoosts: { damage: 22, range: 20 } },
        { id: 'po_1_4', name: 'Star-Chart Curse', tier: 4, cost: 1700, description: 'Removes 50% physical armor and magic resistance from bosses', statBoosts: { damage: 60 } },
        { id: 'po_1_5', name: 'Oracle of Destiny', tier: 5, cost: 5400, description: 'All creeps on screen suffer +40% vulnerability to all damage sources', statBoosts: { damage: 160, range: 60 } }
      ],
      [
        { id: 'po_2_1', name: 'Phantom Light', tier: 1, cost: 110, description: 'Attacks deal +10 damage and slow targets by 20%', statBoosts: { damage: 10, slowEffect: { multiplier: 0.8, duration: 2.0 } } },
        { id: 'po_2_2', name: 'Ghost Beam', tier: 2, cost: 250, description: 'Ethereal ray damages physical-immune creeps directly', statBoosts: { damage: 18, pierce: 2 } },
        { id: 'po_2_3', name: 'Paralyzing Stare', tier: 3, cost: 650, description: 'Freezes marked creep in place for 1.8s every 6s', statBoosts: { damage: 32 } },
        { id: 'po_2_4', name: 'Void Projector', tier: 4, cost: 1850, description: 'Fires high-intensity spectral pulses dealing 90 magic damage', statBoosts: { damage: 85, attackSpeed: 0.3 } },
        { id: 'po_2_5', name: 'Superluminal Beacon', tier: 5, cost: 5800, description: 'Active Ability: Blinds all enemies on map, stunning them for 4 seconds', statBoosts: { damage: 200 }, grantsAbility: { id: 'po_blind_all', name: 'Phantom Flare', description: 'Stuns all creeps on map for 4s', cooldown: 30, icon: '🌟' } }
      ],
      [
        { id: 'po_3_1', name: 'Night Watchman', tier: 1, cost: 90, description: '+30 Range to tower', statBoosts: { range: 30 } },
        { id: 'po_3_2', name: 'Star Atlas Bounty', tier: 2, cost: 210, description: '+45 bonus gold per wave', statBoosts: { goldPerWave: 45 } },
        { id: 'po_3_3', name: 'Ethereal Tether', tier: 3, cost: 570, description: 'Tethers up to 5 creeps, slowing their speed by 35%', statBoosts: { damage: 15, range: 25 } },
        { id: 'po_3_4', name: 'Celestial Bounty Hunter', tier: 4, cost: 1600, description: 'Grants double gold for every marked elite or boss slain', statBoosts: { damage: 50, goldPerWave: 130 } },
        { id: 'po_3_5', name: 'Omniscient Stargazer', tier: 5, cost: 5000, description: 'Full map stealth detection and gives all towers +25% attack range', statBoosts: { range: 300, goldPerWave: 280 } }
      ]
    ]
  },

  // 12. Crystal Repeater
  crystal_repeater: {
    id: 'crystal_repeater',
    name: 'Crystal Repeater',
    title: 'Shard Machine Cannon',
    class: 'ranged',
    faction: 'arcane',
    race: 'crystal',
    rarity: 'rare',
    baseCost: 340,
    description: 'Rapid-firing rotary crystal turret that shoots sharp amethyst shards with accelerating firing cadence.',
    color: '#d946ef',
    accentColor: '#c026d3',
    icon: '💎🏹',
    baseStats: {
      range: 130,
      damage: 18,
      attackSpeed: 2.2,
      pierce: 3,
      damageType: 'magic',
      projectileSpeed: 550
    },
    upgradePaths: [
      [
        { id: 'cr_1_1', name: 'Razor Edges', tier: 1, cost: 110, description: '+6 Damage per shard', statBoosts: { damage: 6 } },
        { id: 'cr_1_2', name: 'Shattering Impact', tier: 2, cost: 240, description: 'Shards shatter on hit, dealing splash damage', statBoosts: { damage: 10, splashRadius: 15 } },
        { id: 'cr_1_3', name: 'Piercing Diamond Needles', tier: 3, cost: 620, description: '+3 Pierce and shreds 15% armor', statBoosts: { damage: 20, pierce: 3 } },
        { id: 'cr_1_4', name: 'Prismatic Gatling', tier: 4, cost: 1800, description: 'Fires 4.5 attacks per second, shredding heavy armor', statBoosts: { damage: 45, attackSpeed: 1.2 } },
        { id: 'cr_1_5', name: 'Infinite Shard Cyclone', tier: 5, cost: 5600, description: 'Fires 8 shards per second that ricochet perpetually across waves', statBoosts: { damage: 130, attackSpeed: 2.0 } }
      ],
      [
        { id: 'cr_2_1', name: 'Spinning Barrel', tier: 1, cost: 120, description: '+20% Attack speed', statBoosts: { attackSpeed: 0.3 } },
        { id: 'cr_2_2', name: 'Overclock Chamber', tier: 2, cost: 260, description: 'Attack speed increases continuously while firing', statBoosts: { attackSpeed: 0.4, damage: 6 } },
        { id: 'cr_2_3', name: 'Laser Focusing Chamber', tier: 3, cost: 680, description: 'Combines shards into an intense continuous laser stream', statBoosts: { damage: 32, range: 20 } },
        { id: 'cr_2_4', name: 'Plasma Burst Vent', tier: 4, cost: 1950, description: 'Every 10th shot fires an explosive plasma crystal', statBoosts: { damage: 75, splashRadius: 25 } },
        { id: 'cr_2_5', name: 'Resonant Crystal Meltdown', tier: 5, cost: 6000, description: 'Active Ability: Overdrives firing speed by 300% for 8 seconds', statBoosts: { damage: 180 }, grantsAbility: { id: 'cr_overdrive', name: 'Resonance Overdrive', description: 'Increases attack speed by 300% for 8s', cooldown: 25, icon: '⚡' } }
      ],
      [
        { id: 'cr_3_1', name: 'Quartz Sights', tier: 1, cost: 90, description: '+25 Range and reveals stealth units', statBoosts: { range: 25, camoDetection: true } },
        { id: 'cr_3_2', name: 'Crystalline Caltrops', tier: 2, cost: 220, description: 'Missed shards litter the path, damaging and slowing creeps', statBoosts: { damage: 8, slowEffect: { multiplier: 0.8, duration: 1.5 } } },
        { id: 'cr_3_3', name: 'Refracting Splinters', tier: 3, cost: 580, description: 'Shards split into 2 secondary needles on hit', statBoosts: { damage: 22, pierce: 2 } },
        { id: 'cr_3_4', name: 'Crystal Fortification', tier: 4, cost: 1650, description: 'Gains 300 shield and grants adjacent towers +15% attack speed', statBoosts: { damage: 55, range: 30 } },
        { id: 'cr_3_5', name: 'Diamond Core Sovereign', tier: 5, cost: 5200, description: 'Shards pierce through all armor, magic barriers, and boss immunities', statBoosts: { damage: 150, pierce: 8 } }
      ]
    ]
  },

  // 13. Sunflare Obelisk
  sunflare_obelisk: {
    id: 'sunflare_obelisk',
    name: 'Sunflare Obelisk',
    title: 'Solar Radiance Pillar',
    class: 'infernal',
    faction: 'solaris',
    race: 'human',
    rarity: 'epic',
    baseCost: 450,
    description: 'Golden spire channeling blazing solar fury into intense thermal beams that ignite enemies with persistent solar fire.',
    color: '#eab308',
    accentColor: '#ca8a04',
    icon: '☀️🗼',
    baseStats: {
      range: 145,
      damage: 40,
      attackSpeed: 1.1,
      pierce: 5,
      damageType: 'holy',
      splashRadius: 30
    },
    upgradePaths: [
      [
        { id: 'sfo_1_1', name: 'Golden Focus', tier: 1, cost: 130, description: '+12 Damage and +15 Range', statBoosts: { damage: 12, range: 15 } },
        { id: 'sfo_1_2', name: 'Solar Heatwave', tier: 2, cost: 290, description: 'Applies continuous burn dealing 30 holy damage over 3s', statBoosts: { damage: 18, splashRadius: 15 } },
        { id: 'sfo_1_3', name: 'Coronal Mass Ray', tier: 3, cost: 740, description: 'Beam pierces through 8 targets in a line', statBoosts: { damage: 42, pierce: 3 } },
        { id: 'sfo_1_4', name: 'Solar Flare Detonator', tier: 4, cost: 2150, description: 'Killed burning creeps explode in a blinding flash', statBoosts: { damage: 100, splashRadius: 35 } },
        { id: 'sfo_1_5', name: 'Wrath of the Sun God', tier: 5, cost: 6700, description: 'Becomes a miniature sun that continually vaporizes marching hordes', statBoosts: { damage: 290, attackSpeed: 0.5 } }
      ],
      [
        { id: 'sfo_2_1', name: 'Blinding Glare', tier: 1, cost: 120, description: 'Enemies in range suffer a 20% miss chance', statBoosts: { range: 20 } },
        { id: 'sfo_2_2', name: 'Purifying Light', tier: 2, cost: 270, description: '+50% damage against Undead and Demon creeps', statBoosts: { damage: 20 } },
        { id: 'sfo_2_3', name: 'Dawn Chorus', tier: 3, cost: 690, description: 'Allied solaris towers in radius gain +25% attack speed', statBoosts: { attackSpeed: 0.3, range: 25 } },
        { id: 'sfo_2_4', name: 'Aegis of the Sun', tier: 4, cost: 1950, description: 'Generates a protective shield for the castle, absorbing 5 leaks', statBoosts: { damage: 75 } },
        { id: 'sfo_2_5', name: 'Supernova Dawn', tier: 5, cost: 6300, description: 'Active Ability: Calls down a blinding dawn flash stunning all creeps for 5s', statBoosts: { damage: 220 }, grantsAbility: { id: 'sfo_supernova', name: 'Supernova Flash', description: 'Stuns all enemies on map for 5s and deals 800 damage', cooldown: 35, icon: '🌅' } }
      ],
      [
        { id: 'sfo_3_1', name: 'Solar True-Sight', tier: 1, cost: 100, description: 'Reveals all stealth units within 160 range', statBoosts: { camoDetection: true, range: 25 } },
        { id: 'sfo_3_2', name: 'Solar Generator', tier: 2, cost: 240, description: '+55 bonus gold per wave', statBoosts: { goldPerWave: 55 } },
        { id: 'sfo_3_3', name: 'Daylight Harmony', tier: 3, cost: 620, description: 'Reduces cost of upgrading nearby towers by 15%', statBoosts: { range: 25 } },
        { id: 'sfo_3_4', name: 'Solarium Core', tier: 4, cost: 1800, description: 'Grants +150 gold per wave and extends range across 200 units', statBoosts: { damage: 60, goldPerWave: 150, range: 40 } },
        { id: 'sfo_3_5', name: 'Eternal Daylight', tier: 5, cost: 5800, description: 'Permanently illuminates entire map; creeps take 20% more damage from all sources', statBoosts: { range: 400, goldPerWave: 350 } }
      ]
    ]
  },

  // 14. Moonshadow Shrine
  moonshadow_shrine: {
    id: 'moonshadow_shrine',
    name: 'Moonshadow Shrine',
    title: 'Lunar Veil Sanctum',
    class: 'support',
    faction: 'sylvan',
    race: 'elf',
    rarity: 'rare',
    baseCost: 320,
    description: 'Enchanted elven altar channeling serene moonlight that cloaks allied towers and unleashes silvery piercing lunar crescents.',
    color: '#818cf8',
    accentColor: '#4f46e5',
    icon: '🌙✨',
    baseStats: {
      range: 140,
      damage: 26,
      attackSpeed: 1.2,
      pierce: 4,
      damageType: 'magic',
      camoDetection: true
    },
    upgradePaths: [
      [
        { id: 'mss_1_1', name: 'Silver Crescent', tier: 1, cost: 110, description: '+8 Damage and crescent curves around corners', statBoosts: { damage: 8 } },
        { id: 'mss_1_2', name: 'Waxing Moon Blade', tier: 2, cost: 250, description: '+2 Pierce and +15 Range', statBoosts: { damage: 12, pierce: 2, range: 15 } },
        { id: 'mss_1_3', name: 'Moonbeam Piercer', tier: 3, cost: 650, description: 'Crescents ricochet between 6 enemies', statBoosts: { damage: 28, pierce: 4 } },
        { id: 'mss_1_4', name: 'Full Moon Tide', tier: 4, cost: 1850, description: 'Attacks deal 2x damage against full-health creeps', statBoosts: { damage: 75, attackSpeed: 0.3 } },
        { id: 'mss_1_5', name: 'Goddess Lunar Eclipse', tier: 5, cost: 5800, description: 'Unleashes massive scythes of pure moonlight slicing through entire waves', statBoosts: { damage: 230, pierce: 12 } }
      ],
      [
        { id: 'mss_2_1', name: 'Moonlit Mist', tier: 1, cost: 120, description: 'Allied towers in range gain 15% evasion against boss attacks', statBoosts: { range: 20 } },
        { id: 'mss_2_2', name: 'Soothing Radiance', tier: 2, cost: 260, description: 'Slows enemy creeps entering mist by 25%', statBoosts: { slowEffect: { multiplier: 0.75, duration: 2.0 } } },
        { id: 'mss_2_3', name: 'Tide of Sleep', tier: 3, cost: 680, description: 'Puts non-boss creeps to sleep for 2s on hit', statBoosts: { damage: 30 } },
        { id: 'mss_2_4', name: 'Lunar Cloak', tier: 4, cost: 1900, description: 'Towers in aura gain +30% attack speed and true pierce', statBoosts: { damage: 70, attackSpeed: 0.4 } },
        { id: 'mss_2_5', name: 'Slumber of the Stars', tier: 5, cost: 6000, description: 'Active Ability: Puts all creeps on map into deep slumber for 5 seconds', statBoosts: { damage: 200 }, grantsAbility: { id: 'mss_slumber', name: 'Astral Slumber', description: 'Puts all enemies to sleep for 5s', cooldown: 35, icon: '💤' } }
      ],
      [
        { id: 'mss_3_1', name: 'Lunar Insight', tier: 1, cost: 90, description: 'Strips camo from all creeps passing through moonlight', statBoosts: { camoDetection: true, range: 25 } },
        { id: 'mss_3_2', name: 'Moon Dust Harvest', tier: 2, cost: 220, description: '+50 bonus gold per wave', statBoosts: { goldPerWave: 50 } },
        { id: 'mss_3_3', name: 'Elven Serenade', tier: 3, cost: 590, description: 'Reduces active cooldowns of nearby sylvan towers by 20%', statBoosts: { range: 30 } },
        { id: 'mss_3_4', name: 'Tides of Fortune', tier: 4, cost: 1700, description: 'Boss kills inside moonlight drop +100% extra silver', statBoosts: { damage: 60, goldPerWave: 140 } },
        { id: 'mss_3_5', name: 'Avatar of Selene', tier: 5, cost: 5400, description: 'Aura covers 300 radius; triples all sylvan synergies', statBoosts: { range: 300, goldPerWave: 320 } }
      ]
    ]
  },

  // 15. Leviathan Harpoon
  leviathan_harpoon: {
    id: 'leviathan_harpoon',
    name: 'Leviathan Harpoon',
    title: 'Deep-Sea Ballista Rig',
    class: 'siege',
    faction: 'tideborne',
    race: 'merfolk',
    rarity: 'epic',
    baseCost: 460,
    description: 'Heavy pneumatic sea-siege launcher firing barbed titanium harpoons that drag colossal beasts toward defensive kill-zones.',
    color: '#0284c7',
    accentColor: '#0369a1',
    icon: '🔱⚓',
    baseStats: {
      range: 165,
      damage: 68,
      attackSpeed: 0.8,
      pierce: 4,
      damageType: 'physical',
      knockbackPower: -40
    },
    upgradePaths: [
      [
        { id: 'lh_1_1', name: 'Barbed Titanium', tier: 1, cost: 140, description: '+18 Damage and causes bleeding', statBoosts: { damage: 18 } },
        { id: 'lh_1_2', name: 'Pneumatic Winch', tier: 2, cost: 300, description: 'Pulls struck creeps backward along the path', statBoosts: { knockbackPower: -50, damage: 15 } },
        { id: 'lh_1_3', name: 'Abyssal Cable', tier: 3, cost: 760, description: 'Tethers up to 4 creeps together, dragging them into traps', statBoosts: { damage: 40, pierce: 3 } },
        { id: 'lh_1_4', name: 'Kraken Skewer', tier: 4, cost: 2150, description: 'Deals 2.5x damage against bosses and strips 50% armor', statBoosts: { damage: 110, pierce: 4 } },
        { id: 'lh_1_5', name: 'Titan-Slaying Anchor', tier: 5, cost: 6800, description: 'Fires massive ship anchors that pin and drag world bosses backward', statBoosts: { damage: 330, knockbackPower: -80 } }
      ],
      [
        { id: 'lh_2_1', name: 'Hydraulic Cylinder', tier: 1, cost: 130, description: '+25% Attack speed', statBoosts: { attackSpeed: 0.25 } },
        { id: 'lh_2_2', name: 'Pressurized Water Jet', tier: 2, cost: 280, description: 'Harpoon shot emits high-pressure water blasting nearby creeps', statBoosts: { damage: 20, splashRadius: 25 } },
        { id: 'lh_2_3', name: 'Tidal Vortex Cannon', tier: 3, cost: 720, description: 'Creates a swirling maelstrom on hit that traps creeps for 2s', statBoosts: { damage: 42, splashRadius: 35 } },
        { id: 'lh_2_4', name: 'Depth Charge Harpoon', tier: 4, cost: 2050, description: 'Harpoon explodes upon impact with massive aquatic blast', statBoosts: { damage: 95, splashRadius: 45 } },
        { id: 'lh_2_5', name: 'Wrath of the Sunken Trench', tier: 5, cost: 6400, description: 'Active Ability: Floods the track with a massive tidal wave pushing all creeps back', statBoosts: { damage: 260 }, grantsAbility: { id: 'lh_tidal_wave', name: 'Tsunami Wave', description: 'Sweeps entire wave 200 units backward with 1000 damage', cooldown: 35, icon: '🌊' } }
      ],
      [
        { id: 'lh_3_1', name: 'Sonar Tracking', tier: 1, cost: 100, description: '+30 Range and reveals stealth units', statBoosts: { range: 30, camoDetection: true } },
        { id: 'lh_3_2', name: 'Electrified Cable', tier: 2, cost: 240, description: 'Shocks tethered creeps for continuous lightning damage', statBoosts: { damage: 16 } },
        { id: 'lh_3_3', name: 'Saltwater Soak', tier: 3, cost: 640, description: 'Inflicts Wet status: creeps take 2.5x lightning and freeze damage', statBoosts: { damage: 35, range: 20 } },
        { id: 'lh_3_4', name: 'Whaler Platform', tier: 4, cost: 1800, description: 'Fortified rig allows 360-degree rapid rotation and +40 Range', statBoosts: { damage: 70, range: 40, attackSpeed: 0.3 } },
        { id: 'lh_3_5', name: 'Poseidon Harpoon Engine', tier: 5, cost: 6000, description: 'Pins world bosses indefinitely until defeated, shredding all defenses', statBoosts: { damage: 220, range: 50 } }
      ]
    ]
  },

  // 16. Clockwork Factory
  clockwork_factory: {
    id: 'clockwork_factory',
    name: 'Clockwork Factory',
    title: 'Automaton Foundry',
    class: 'barracks',
    faction: 'ironclad',
    race: 'dwarf',
    rarity: 'rare',
    baseCost: 370,
    description: 'Steam-powered mechanized assembly plant that deploys self-repairing mechanical clockwork soldiers onto the path.',
    color: '#b45309',
    accentColor: '#92400e',
    icon: '🏭⚙️',
    baseStats: {
      range: 125,
      damage: 26,
      attackSpeed: 1.1,
      pierce: 3,
      damageType: 'physical',
      knockbackPower: 20
    },
    upgradePaths: [
      [
        { id: 'cwf_1_1', name: 'Reinforced Chassis', tier: 1, cost: 120, description: '+100 HP and +15 Armor to clockwork soldiers', statBoosts: { damage: 6 } },
        { id: 'cwf_1_2', name: 'Sawblade Arms', tier: 2, cost: 260, description: 'Soldiers cleave multiple enemies with rotating circular saws', statBoosts: { damage: 14, pierce: 2 } },
        { id: 'cwf_1_3', name: 'Brass Minotaurs', tier: 3, cost: 680, description: 'Upgrades soldiers into heavy brass minotaurs with battering rams', statBoosts: { damage: 32, knockbackPower: 30 } },
        { id: 'cwf_1_4', name: 'Steam Golem Vanguard', tier: 4, cost: 1950, description: 'Spawns 3 steam golems with 1500 HP and 50% physical armor', statBoosts: { damage: 80, range: 20 } },
        { id: 'cwf_1_5', name: 'Titan Mech Overseer', tier: 5, cost: 6200, description: 'Deploys a giant piloted walker mech armed with twin rotary cannons', statBoosts: { damage: 240, attackSpeed: 0.6 } }
      ],
      [
        { id: 'cwf_2_1', name: 'Steam Pressure Valves', tier: 1, cost: 130, description: 'Vents scalding steam damaging creeps nearby', statBoosts: { damage: 10, splashRadius: 20 } },
        { id: 'cwf_2_2', name: 'Rapid Assembly Line', tier: 2, cost: 280, description: 'Reduces soldier construction time by 35%', statBoosts: { attackSpeed: 0.3 } },
        { id: 'cwf_2_3', name: 'Self-Destruct Protocol', tier: 3, cost: 710, description: 'Destroyed soldiers explode for 250 splash damage', statBoosts: { damage: 35, splashRadius: 35 } },
        { id: 'cwf_2_4', name: 'Clockwork Turret Dispensary', tier: 4, cost: 2050, description: 'Deploys 2 stationary mini-turrets along the roadside', statBoosts: { damage: 85, range: 30 } },
        { id: 'cwf_2_5', name: 'Automaton Swarm Protocol', tier: 5, cost: 6500, description: 'Active Ability: Floods the track with 12 explosive clockwork spider drones', statBoosts: { damage: 220 }, grantsAbility: { id: 'cwf_spider_swarm', name: 'Drone Swarm', description: 'Deploys 12 explosive clockwork drones dealing 1200 damage', cooldown: 30, icon: '🕷️' } }
      ],
      [
        { id: 'cwf_3_1', name: 'Optical Sensors', tier: 1, cost: 90, description: 'Automaton soldiers detect stealth units', statBoosts: { camoDetection: true, range: 20 } },
        { id: 'cwf_3_2', name: 'Gear Recycler', tier: 2, cost: 230, description: 'Salvages +50 gold per wave from scrap parts', statBoosts: { goldPerWave: 50 } },
        { id: 'cwf_3_3', name: 'Automated Repair Bay', tier: 3, cost: 630, description: 'Soldiers regenerate 40 HP per second out of combat', statBoosts: { damage: 20 } },
        { id: 'cwf_3_4', name: 'Industrial Synergy', tier: 4, cost: 1750, description: 'Ironclad towers gain +20% attack speed and +100 gold per wave', statBoosts: { damage: 60, goldPerWave: 140 } },
        { id: 'cwf_3_5', name: 'Perpetual Motion Core', tier: 5, cost: 5600, description: 'Soldiers respawn instantly upon destruction with 0 cooldown', statBoosts: { attackSpeed: 1.0, goldPerWave: 320 } }
      ]
    ]
  },

  // 17. Alchemist Tower
  alchemist_tower: {
    id: 'alchemist_tower',
    name: 'Alchemist Tower',
    title: 'Transmutation Laboratory',
    class: 'support',
    faction: 'mercenary',
    race: 'human',
    rarity: 'rare',
    baseCost: 330,
    description: 'Brimstone laboratory brewing explosive acid flasks, gold transmutations, and invigorating buffs for nearby defenders.',
    color: '#84cc16',
    accentColor: '#65a30d',
    icon: '🧪⚗️',
    baseStats: {
      range: 130,
      damage: 28,
      attackSpeed: 1.1,
      pierce: 4,
      damageType: 'fire',
      splashRadius: 35,
      goldPerWave: 50
    },
    upgradePaths: [
      [
        { id: 'alt_1_1', name: 'Corrosive Acid', tier: 1, cost: 120, description: '+8 Damage and dissolves 20% creep armor', statBoosts: { damage: 8 } },
        { id: 'alt_1_2', name: 'Concentrated Vitriol', tier: 2, cost: 260, description: '+15 Damage and expands puddle radius', statBoosts: { damage: 15, splashRadius: 15 } },
        { id: 'alt_1_3', name: 'Unstable Concoction', tier: 3, cost: 690, description: 'Flasks trigger chain reactions across soaked creeps', statBoosts: { damage: 34, splashRadius: 25 } },
        { id: 'alt_1_4', name: 'Caustic Meltdown', tier: 4, cost: 1950, description: 'Completely strips 100% of physical armor on hit', statBoosts: { damage: 85, pierce: 3 } },
        { id: 'alt_1_5', name: 'Philosopher Catalyst Flask', tier: 5, cost: 6200, description: 'Throws primordial acid melting 15% of max boss HP over 6 seconds', statBoosts: { damage: 250, attackSpeed: 0.5 } }
      ],
      [
        { id: 'alt_2_1', name: 'Lead to Silver', tier: 1, cost: 140, description: '+40 gold per wave', statBoosts: { goldPerWave: 40 } },
        { id: 'alt_2_2', name: 'Midas Puddle', tier: 2, cost: 290, description: 'Creeps killed in acid puddles yield +100% bonus gold', statBoosts: { damage: 12, goldPerWave: 60 } },
        { id: 'alt_2_3', name: 'Transmutation Blast', tier: 3, cost: 740, description: 'Turns normal creeps into pure gold statues upon defeat', statBoosts: { damage: 30, goldPerWave: 120 } },
        { id: 'alt_2_4', name: 'Golden Touch', tier: 4, cost: 2100, description: 'Generates 250 gold per wave and turns tough creeps into gold', statBoosts: { damage: 70, goldPerWave: 250 } },
        { id: 'alt_2_5', name: 'Philosopher Stone', tier: 5, cost: 6600, description: 'Active Ability: Transmutes all creeps currently on screen into solid gold', statBoosts: { goldPerWave: 500 }, grantsAbility: { id: 'alt_midas', name: 'Midas Transmutation', description: 'Transmutes wave creeps into 500 match gold', cooldown: 40, icon: '💰' } }
      ],
      [
        { id: 'alt_3_1', name: 'Vapor Sensor', tier: 1, cost: 90, description: 'Acid mist reveals stealth creeps', statBoosts: { camoDetection: true, range: 20 } },
        { id: 'alt_3_2', name: 'Berserker Draught', tier: 2, cost: 240, description: 'Tosses potions to closest 2 towers granting +25% attack speed', statBoosts: { range: 15 } },
        { id: 'alt_3_3', name: 'Elixir of Fortitude', tier: 3, cost: 630, description: 'Grants nearby soldiers +50% health and damage immunity for 3s', statBoosts: { damage: 20 } },
        { id: 'alt_3_4', name: 'Potion Master Pantry', tier: 4, cost: 1800, description: 'Buffs all towers in 160 radius with +35% attack speed and +25% damage', statBoosts: { damage: 55, range: 30 } },
        { id: 'alt_3_5', name: 'Grandmaster Alchemist', tier: 5, cost: 5800, description: 'Allied towers in aura gain permanent +50% damage and +2 Pierce', statBoosts: { damage: 170, range: 50 } }
      ]
    ]
  },

  // 18. Spirit Grove
  spirit_grove: {
    id: 'spirit_grove',
    name: 'Spirit Grove',
    title: 'Sanctuary of the Wilds',
    class: 'barracks',
    faction: 'sylvan',
    race: 'beast',
    rarity: 'rare',
    baseCost: 360,
    description: 'Enchanted druidic glade summoning sacred spirit beasts (dire wolves, spirit bears, and celestial stags) to intercept enemy lines.',
    color: '#059669',
    accentColor: '#047857',
    icon: '🦌🌿',
    baseStats: {
      range: 130,
      damage: 28,
      attackSpeed: 1.1,
      pierce: 3,
      damageType: 'physical',
      knockbackPower: 25
    },
    upgradePaths: [
      [
        { id: 'sg_1_1', name: 'Feral Instincts', tier: 1, cost: 120, description: '+8 Damage to spirit beasts', statBoosts: { damage: 8 } },
        { id: 'sg_1_2', name: 'Dire Wolf Pack', tier: 2, cost: 260, description: 'Deploys 3 fast spectral wolves with high critical strike', statBoosts: { damage: 16, attackSpeed: 0.2 } },
        { id: 'sg_1_3', name: 'Spectral Bear Guardian', tier: 3, cost: 690, description: 'Summons a giant spirit bear with 1200 HP and ground slam', statBoosts: { damage: 35, knockbackPower: 35 } },
        { id: 'sg_1_4', name: 'Ancient Stag of the Wild', tier: 4, cost: 1950, description: 'Celestial stag charges down the path, knocking aside all creeps', statBoosts: { damage: 85, range: 25 } },
        { id: 'sg_1_5', name: 'Beast King Avatar', tier: 5, cost: 6100, description: 'Summons the legendary primal behemoth with 5000 HP and earthquake roar', statBoosts: { damage: 250, attackSpeed: 0.5 } }
      ],
      [
        { id: 'sg_2_1', name: 'Barkskin Blessing', tier: 1, cost: 110, description: 'Spirit beasts gain +25 Armor', statBoosts: { range: 15 } },
        { id: 'sg_2_2', name: 'Briar Aura', tier: 2, cost: 250, description: 'Creeps attacking beasts take 30% reflected thorns damage', statBoosts: { damage: 12 } },
        { id: 'sg_2_3', name: 'Regenerative Sap', tier: 3, cost: 660, description: 'Beasts heal 50 HP per second while on the road', statBoosts: { damage: 26 } },
        { id: 'sg_2_4', name: 'Primal Vitality', tier: 4, cost: 1850, description: 'Castle gains +5 lives and beasts respawn 50% faster', statBoosts: { damage: 70, attackSpeed: 0.4 } },
        { id: 'sg_2_5', name: 'Heart of the Forest Mother', tier: 5, cost: 5900, description: 'Active Ability: Unleashes a stampede of 20 spirit beasts trampling the whole wave', statBoosts: { damage: 210 }, grantsAbility: { id: 'sg_stampede', name: 'Primal Stampede', description: 'Stampede deals 1200 damage and stuns all creeps for 4s', cooldown: 35, icon: '🐗' } }
      ],
      [
        { id: 'sg_3_1', name: 'Keen Scent', tier: 1, cost: 90, description: 'Beasts track and attack stealth/camo creeps', statBoosts: { camoDetection: true, range: 25 } },
        { id: 'sg_3_2', name: 'Wild Foraging', tier: 2, cost: 220, description: '+45 bonus gold per wave', statBoosts: { goldPerWave: 45 } },
        { id: 'sg_3_3', name: 'Howl of the Pack', tier: 3, cost: 600, description: 'Howl grants nearby towers +25% attack speed for 6s', statBoosts: { range: 25 } },
        { id: 'sg_3_4', name: 'Nature Harmony Bounty', tier: 4, cost: 1700, description: 'Every beast kill drops +15 bonus gold and heals castle', statBoosts: { damage: 55, goldPerWave: 130 } },
        { id: 'sg_3_5', name: 'Eternal Grove Keeper', tier: 5, cost: 5400, description: 'Allied sylvan towers gain +40% range and regenerate 1 castle life every wave', statBoosts: { range: 250, goldPerWave: 300 } }
      ]
    ]
  },

  // 19. Meteor Foundry
  meteor_foundry: {
    id: 'meteor_foundry',
    name: 'Meteor Foundry',
    title: 'Volcanic Siege Forge',
    class: 'siege',
    faction: 'infernal',
    race: 'golem',
    rarity: 'epic',
    baseCost: 480,
    description: 'Forges superheated celestial meteors in molten magma furnaces, lobbing them high into the sky to devastate clustered armadas.',
    color: '#ea580c',
    accentColor: '#c2410c',
    icon: '☄️🔥',
    baseStats: {
      range: 170,
      damage: 75,
      attackSpeed: 0.7,
      pierce: 6,
      damageType: 'fire',
      splashRadius: 55,
      projectileSpeed: 420
    },
    upgradePaths: [
      [
        { id: 'mf_1_1', name: 'Superheated Magma', tier: 1, cost: 150, description: '+20 Damage and burns for 4s', statBoosts: { damage: 20 } },
        { id: 'mf_1_2', name: 'Brimstone Shrapnel', tier: 2, cost: 320, description: '+25 Splash radius and +2 Pierce', statBoosts: { splashRadius: 25, pierce: 2 } },
        { id: 'mf_1_3', name: 'Molten Crater', tier: 3, cost: 800, description: 'Impact leaves a persistent magma pool dealing 50 DPS for 5s', statBoosts: { damage: 48, splashRadius: 20 } },
        { id: 'mf_1_4', name: 'Obsidian Impact Bore', tier: 4, cost: 2300, description: 'Meteors shatter rock armor and deal 3x damage against fortifications', statBoosts: { damage: 130, pierce: 5 } },
        { id: 'mf_1_5', name: 'Extinction Level Meteor', tier: 5, cost: 7200, description: 'Calls down a colossal extinction asteroid that wipes out waves in a single fiery impact', statBoosts: { damage: 380, splashRadius: 60 } }
      ],
      [
        { id: 'mf_2_1', name: 'Dual Crucible', tier: 1, cost: 140, description: '+25% Attack speed', statBoosts: { attackSpeed: 0.25 } },
        { id: 'mf_2_2', name: 'Twin Meteor Launch', tier: 2, cost: 310, description: 'Fires 2 meteors simultaneously per reload', statBoosts: { damage: 24, pierce: 2 } },
        { id: 'mf_2_3', name: 'Cluster Firestorm', tier: 3, cost: 780, description: 'Meteors burst into 5 flaming bomblets in air', statBoosts: { damage: 50, splashRadius: 35 } },
        { id: 'mf_2_4', name: 'Volcanic Barrage', tier: 4, cost: 2200, description: 'Fires continuous rolling volleys of burning rocks', statBoosts: { damage: 110, attackSpeed: 0.5 } },
        { id: 'mf_2_5', name: 'Rupture of the Mantle', tier: 5, cost: 6800, description: 'Active Ability: Causes volcanic eruptions along the whole length of the path', statBoosts: { damage: 280 }, grantsAbility: { id: 'mf_eruption', name: 'Mantle Rupture', description: 'Erupts volcanoes on path dealing 1500 fire damage', cooldown: 35, icon: '🌋' } }
      ],
      [
        { id: 'mf_3_1', name: 'Thermal Sight', tier: 1, cost: 110, description: 'Stealth detection through heat vision and +20 Range', statBoosts: { camoDetection: true, range: 20 } },
        { id: 'mf_3_2', name: 'Pyrite Extraction', tier: 2, cost: 260, description: 'Extracts +60 bonus gold per wave from melted minerals', statBoosts: { goldPerWave: 60 } },
        { id: 'mf_3_3', name: 'Shockwave Tremor', tier: 3, cost: 680, description: 'Impact tremors stun all creeps in splash radius for 1.5s', statBoosts: { damage: 36, knockbackPower: 40 } },
        { id: 'mf_3_4', name: 'Armored Forge Ramparts', tier: 4, cost: 1900, description: 'Foundry is immune to boss disable abilities and gains +35 Range', statBoosts: { damage: 80, range: 35 } },
        { id: 'mf_3_5', name: 'Core of the Underworld', tier: 5, cost: 6100, description: 'Generates 350 gold per wave and all infernal towers deal +40% damage', statBoosts: { damage: 210, goldPerWave: 350 } }
      ]
    ]
  },

  // 20. Rift Anchor
  rift_anchor: {
    id: 'rift_anchor',
    name: 'Rift Anchor',
    title: 'Interdimensional Stabilizer',
    class: 'support',
    faction: 'void',
    race: 'shadow',
    rarity: 'rare',
    baseCost: 340,
    description: 'Anchors dimensional space, pinning teleporting and blinking creeps in place while opening unstable void portals beneath their feet.',
    color: '#7c3aed',
    accentColor: '#5b21b6',
    icon: '⚓🌌',
    baseStats: {
      range: 135,
      damage: 22,
      attackSpeed: 1.1,
      pierce: 4,
      damageType: 'magic',
      slowEffect: { multiplier: 0.65, duration: 2.0 }
    },
    upgradePaths: [
      [
        { id: 'ra_1_1', name: 'Heavy Spatial Chains', tier: 1, cost: 120, description: '+8 Damage and slows creeps by 45%', statBoosts: { damage: 8, slowEffect: { multiplier: 0.55, duration: 2.5 } } },
        { id: 'ra_1_2', name: 'Blink Nullification', tier: 2, cost: 260, description: 'Prevents creeps from teleporting, burrowing, or jumping forward', statBoosts: { range: 20 } },
        { id: 'ra_1_3', name: 'Spacetime Snare', tier: 3, cost: 680, description: 'Pins up to 5 creeps to the earth for 2s every 5s', statBoosts: { damage: 28, knockbackPower: -30 } },
        { id: 'ra_1_4', name: 'Event Horizon Anchor', tier: 4, cost: 1950, description: 'Creeps caught in anchor take 35% increased damage from all towers', statBoosts: { damage: 75, range: 25 } },
        { id: 'ra_1_5', name: 'Zero-Point Dimensional Lock', tier: 5, cost: 6000, description: 'Completely halts the movement of world bosses for 4 seconds upon entering range', statBoosts: { damage: 220, attackSpeed: 0.5 } }
      ],
      [
        { id: 'ra_2_1', name: 'Void Siphon', tier: 1, cost: 110, description: 'Drains 10 HP from creeps inside aura every second', statBoosts: { damage: 12 } },
        { id: 'ra_2_2', name: 'Rift Fracture', tier: 2, cost: 250, description: 'Opens mini-tears dealing 25 damage in a radius', statBoosts: { damage: 18, splashRadius: 25 } },
        { id: 'ra_2_3', name: 'Abyssal Maw', tier: 3, cost: 690, description: 'Instantly swallows creeps under 15% HP into the void', statBoosts: { damage: 38, splashRadius: 35 } },
        { id: 'ra_2_4', name: 'Dimensional Rupture', tier: 4, cost: 2000, description: 'Tears space open, dealing 95 true damage bypassing all defense', statBoosts: { damage: 95 } },
        { id: 'ra_2_5', name: 'Nether Vortex Overload', tier: 5, cost: 6300, description: 'Active Ability: Banish the strongest non-boss creep on screen into another dimension permanently', statBoosts: { damage: 240 }, grantsAbility: { id: 'ra_banish', name: 'Planar Banishment', description: 'Permanently erases a non-boss creep from the wave', cooldown: 30, icon: '🕳️' } }
      ],
      [
        { id: 'ra_3_1', name: 'Dimensional Radar', tier: 1, cost: 90, description: 'Reveals all stealth units within 160 range', statBoosts: { camoDetection: true, range: 25 } },
        { id: 'ra_3_2', name: 'Astral Toll', tier: 2, cost: 220, description: '+45 bonus gold per wave', statBoosts: { goldPerWave: 45 } },
        { id: 'ra_3_3', name: 'Gravity Resonance', tier: 3, cost: 600, description: 'Towers in aura gain +20% attack range', statBoosts: { range: 30 } },
        { id: 'ra_3_4', name: 'Planar Supply Conduit', tier: 4, cost: 1750, description: '+140 gold per wave and reduces ability cooldowns by 15%', statBoosts: { goldPerWave: 140, damage: 50 } },
        { id: 'ra_3_5', name: 'Nexus of Infinite Realities', tier: 5, cost: 5500, description: 'Generates 300 gold per wave and gives all void towers true damage', statBoosts: { range: 250, goldPerWave: 300 } }
      ]
    ]
  },

  // 21. Sandstorm Turbine
  sandstorm_turbine: {
    id: 'sandstorm_turbine',
    name: 'Sandstorm Turbine',
    title: 'Desert Wind Mill',
    class: 'ranged',
    faction: 'mercenary',
    race: 'beast',
    rarity: 'rare',
    baseCost: 350,
    description: 'Whirling mechanical desert wind turbine that flings high-velocity razor sand streams, stripping armor and blinding creeps.',
    color: '#d97706',
    accentColor: '#b45309',
    icon: '🌪️⚙️',
    baseStats: {
      range: 135,
      damage: 24,
      attackSpeed: 1.4,
      pierce: 5,
      damageType: 'physical',
      knockbackPower: 20
    },
    upgradePaths: [
      [
        { id: 'st_1_1', name: 'Abrasive Grit', tier: 1, cost: 110, description: '+8 Damage and shreds 10% armor', statBoosts: { damage: 8 } },
        { id: 'st_1_2', name: 'High-Torque Blades', tier: 2, cost: 250, description: '+25% Attack speed and +2 Pierce', statBoosts: { attackSpeed: 0.35, pierce: 2 } },
        { id: 'st_1_3', name: 'Sandblaster Blast', tier: 3, cost: 660, description: 'Continuous jet of sand strips 40% creep armor', statBoosts: { damage: 26, pierce: 3 } },
        { id: 'st_1_4', name: 'Glassifying Furnace', tier: 4, cost: 1900, description: 'Heats sand into molten glass needles dealing fire/physical damage', statBoosts: { damage: 75, attackSpeed: 0.4 } },
        { id: 'st_1_5', name: 'The Great Haboob', tier: 5, cost: 5900, description: 'Unleashes a continental sandstorm blowing creeps backward continuously', statBoosts: { damage: 220, knockbackPower: 50 } }
      ],
      [
        { id: 'st_2_1', name: 'Dust Cloud', tier: 1, cost: 120, description: 'Creeps in sand cloud have 20% miss chance', statBoosts: { range: 15 } },
        { id: 'st_2_2', name: 'Sirocco Gale', tier: 2, cost: 270, description: 'Slows marching enemies by 30%', statBoosts: { slowEffect: { multiplier: 0.7, duration: 2.0 } } },
        { id: 'st_2_3', name: 'Twister Emitter', tier: 3, cost: 710, description: 'Spawns wandering dust devils that lift light creeps into the air', statBoosts: { damage: 32, splashRadius: 30 } },
        { id: 'st_2_4', name: 'Eye of the Dune', tier: 4, cost: 2000, description: 'Creates stationary cyclones that trap creeps for 2.5s', statBoosts: { damage: 80, range: 30 } },
        { id: 'st_2_5', name: 'Cataclysmic Tornado', tier: 5, cost: 6300, description: 'Active Ability: Summons a colossal F5 tornado picking up all creeps on track', statBoosts: { damage: 240 }, grantsAbility: { id: 'st_tornado', name: 'F5 Dune Tornado', description: 'Tornado sweeps track dealing 1000 damage and knocking creeps back', cooldown: 35, icon: '🌪️' } }
      ],
      [
        { id: 'st_3_1', name: 'Windmill Sights', tier: 1, cost: 90, description: 'Detects stealth units and +25 Range', statBoosts: { camoDetection: true, range: 25 } },
        { id: 'st_3_2', name: 'Gold Dust Pan', tier: 2, cost: 230, description: '+45 bonus gold per wave sifted from desert sand', statBoosts: { goldPerWave: 45 } },
        { id: 'st_3_3', name: 'Wind Tailwind', tier: 3, cost: 600, description: 'Nearby ranged towers gain +25% attack speed from tailwind', statBoosts: { range: 25 } },
        { id: 'st_3_4', name: 'Desert Oasis Post', tier: 4, cost: 1700, description: 'Restores 1 life every 3 waves and generates +130 gold', statBoosts: { damage: 50, goldPerWave: 130 } },
        { id: 'st_3_5', name: 'Sovereign of the Dunes', tier: 5, cost: 5400, description: 'Allied mercenary towers cost 25% less to upgrade and generate +300 gold', statBoosts: { range: 250, goldPerWave: 300 } }
      ]
    ]
  },

  // 22. Arcane Mirror
  arcane_mirror: {
    id: 'arcane_mirror',
    name: 'Arcane Mirror',
    title: 'Prismatic Reflector Spire',
    class: 'support',
    faction: 'arcane',
    race: 'celestial',
    rarity: 'epic',
    baseCost: 410,
    description: 'Silver-plated planar mirror that reflects enemy boss spells back at attackers and duplicates allied magic projectiles across the map.',
    color: '#38bdf8',
    accentColor: '#0284c7',
    icon: '🪞✨',
    baseStats: {
      range: 140,
      damage: 26,
      attackSpeed: 1.3,
      pierce: 4,
      damageType: 'magic',
      camoDetection: true
    },
    upgradePaths: [
      [
        { id: 'am_1_1', name: 'Polished Silver', tier: 1, cost: 130, description: '+8 Damage and +15 Range', statBoosts: { damage: 8, range: 15 } },
        { id: 'am_1_2', name: 'Twin Reflection', tier: 2, cost: 280, description: 'Splits each shot into 2 reflected laser beams', statBoosts: { damage: 14, pierce: 2 } },
        { id: 'am_1_3', name: 'Prismatic Kaleidoscope', tier: 3, cost: 720, description: 'Reflects attacks into 4 beams bouncing between targets', statBoosts: { damage: 32, pierce: 4 } },
        { id: 'am_1_4', name: 'Mirror Duplication Matrix', tier: 4, cost: 2050, description: 'Duplicates attacks of adjacent magic towers toward nearby creeps', statBoosts: { damage: 85, attackSpeed: 0.3 } },
        { id: 'am_1_5', name: 'Hall of Infinite Reflections', tier: 5, cost: 6500, description: 'Beams bounce infinitely between creeps until all targets in range are eliminated', statBoosts: { damage: 250, attackSpeed: 0.6 } }
      ],
      [
        { id: 'am_2_1', name: 'Reflective Coating', tier: 1, cost: 120, description: 'Reflects 25% of boss spell attacks back at the caster', statBoosts: { range: 15 } },
        { id: 'am_2_2', name: 'Blinding Glare', tier: 2, cost: 260, description: 'Periodic flash stuns nearby creeps for 1.2s', statBoosts: { damage: 16, splashRadius: 20 } },
        { id: 'am_2_3', name: 'Planar Phase Shift', tier: 3, cost: 680, description: 'Adjacent towers gain immunity to boss debuffs and freezes', statBoosts: { damage: 30, range: 25 } },
        { id: 'am_2_4', name: 'Mirror Shield Dome', tier: 4, cost: 1900, description: 'Projects a 1000 HP barrier protecting the castle from damage', statBoosts: { damage: 70 } },
        { id: 'am_2_5', name: 'Sovereign Mirror Aegis', tier: 5, cost: 6100, description: 'Active Ability: Reflects 100% of all enemy damage back to attackers for 8s', statBoosts: { damage: 210 }, grantsAbility: { id: 'am_reflect_all', name: 'Absolute Reflection', description: 'Reflects all damage back at attackers for 8 seconds', cooldown: 35, icon: '🛡️' } }
      ],
      [
        { id: 'am_3_1', name: 'Revealing Glint', tier: 1, cost: 100, description: 'Strips camo from all creeps passing within 160 range', statBoosts: { camoDetection: true, range: 25 } },
        { id: 'am_3_2', name: 'Prismatic Mint', tier: 2, cost: 240, description: '+55 bonus gold per wave', statBoosts: { goldPerWave: 55 } },
        { id: 'am_3_3', name: 'Arcane Focus Aura', tier: 3, cost: 620, description: 'Magic towers in radius gain +20% attack range and +15% damage', statBoosts: { range: 30 } },
        { id: 'am_3_4', name: 'Mirrored Treasury', tier: 4, cost: 1750, description: '+150 gold per wave and reduces cooldowns by 20%', statBoosts: { damage: 55, goldPerWave: 150 } },
        { id: 'am_3_5', name: 'Eye of the Grand Architect', tier: 5, cost: 5500, description: 'Illuminates whole battlefield; all towers gain +35% attack range', statBoosts: { range: 350, goldPerWave: 320 } }
      ]
    ]
  },

  // 23. Ironroot Fortress
  ironroot_fortress: {
    id: 'ironroot_fortress',
    name: 'Ironroot Fortress',
    title: 'Gravewood Bulwark',
    class: 'barracks',
    faction: 'sylvan',
    race: 'golem',
    rarity: 'rare',
    baseCost: 370,
    description: 'Living citadel grown from petrified ironbark trees, housing heavily armored golem wardens that crush frontline waves.',
    color: '#15803d',
    accentColor: '#166534',
    icon: '🏰🌲',
    baseStats: {
      range: 120,
      damage: 30,
      attackSpeed: 1.0,
      pierce: 3,
      damageType: 'physical',
      knockbackPower: 30
    },
    upgradePaths: [
      [
        { id: 'irf_1_1', name: 'Petrified Bark', tier: 1, cost: 120, description: '+150 HP and +20 Armor to golem wardens', statBoosts: { damage: 8 } },
        { id: 'irf_1_2', name: 'Thorny Iron Plates', tier: 2, cost: 270, description: 'Golems reflect 30% physical melee damage back to creeps', statBoosts: { damage: 16 } },
        { id: 'irf_1_3', name: 'Ironroot Behemoths', tier: 3, cost: 710, description: 'Deploys 2 giant golems with 2000 HP and ground shockwaves', statBoosts: { damage: 38, knockbackPower: 35 } },
        { id: 'irf_1_4', name: 'Colossal Tree Sentinels', tier: 4, cost: 2000, description: 'Sentinels smash ground, stunning creeps in radius for 1.8s', statBoosts: { damage: 90, range: 20 } },
        { id: 'irf_1_5', name: 'Colossus of the Ancient Deep', tier: 5, cost: 6400, description: 'Spawns an unstoppable 6000 HP mountain treant with sweeping cleaves', statBoosts: { damage: 260, attackSpeed: 0.5 } }
      ],
      [
        { id: 'irf_2_1', name: 'Entangling Roots', tier: 1, cost: 110, description: 'Roots erupt from soil, slowing marching creeps by 30%', statBoosts: { slowEffect: { multiplier: 0.7, duration: 2.0 } } },
        { id: 'irf_2_2', name: 'Spike Bramble Pit', tier: 2, cost: 260, description: 'Deals 20 damage per second to creeps walking over roots', statBoosts: { damage: 14, splashRadius: 25 } },
        { id: 'irf_2_3', name: 'Choking Canopy', tier: 3, cost: 690, description: 'Stuns flying units that attempt to soar over the fortress', statBoosts: { damage: 32, range: 25 } },
        { id: 'irf_2_4', name: 'Root Quake', tier: 4, cost: 1950, description: 'Seismic pulses travel along the path dealing 100 physical damage', statBoosts: { damage: 80, knockbackPower: 40 } },
        { id: 'irf_2_5', name: 'Wrath of the Earth Mother', tier: 5, cost: 6200, description: 'Active Ability: Roots the entire map in place for 5 seconds while golems frenzy', statBoosts: { damage: 230 }, grantsAbility: { id: 'irf_earth_wrath', name: 'Earth Mother Root', description: 'Pins all creeps on map for 5s', cooldown: 35, icon: '🌿' } }
      ],
      [
        { id: 'irf_3_1', name: 'Vigilant Woodpecker Sights', tier: 1, cost: 90, description: 'Fortress detects stealth creeps and +20 Range', statBoosts: { camoDetection: true, range: 20 } },
        { id: 'irf_3_2', name: 'Resin Harvest', tier: 2, cost: 230, description: '+50 bonus gold per wave harvested from sap', statBoosts: { goldPerWave: 50 } },
        { id: 'irf_3_3', name: 'Nature Aegis', tier: 3, cost: 620, description: 'Castle gains +5 maximum lives and regenerates 1 life per 2 waves', statBoosts: { range: 25 } },
        { id: 'irf_3_4', name: 'Sylvan Bastion Network', tier: 4, cost: 1750, description: 'Nearby towers gain +25% armor and +140 gold per wave', statBoosts: { damage: 55, goldPerWave: 140 } },
        { id: 'irf_3_5', name: 'Heart of the Eternal Forest', tier: 5, cost: 5600, description: 'Regenerates 2 Castle Lives every wave and produces 320 gold', statBoosts: { range: 250, goldPerWave: 320 } }
      ]
    ]
  },

  // 24. Starfall Observatory
  starfall_observatory: {
    id: 'starfall_observatory',
    name: 'Starfall Observatory',
    title: 'Astronomer Spire',
    class: 'arcane',
    faction: 'solaris',
    race: 'celestial',
    rarity: 'epic',
    baseCost: 470,
    description: 'Towering observatory dome tracking planetary alignments, calling down devastating precision meteorites from high orbit.',
    color: '#0284c7',
    accentColor: '#0369a1',
    icon: '🔭☄️',
    baseStats: {
      range: 175,
      damage: 70,
      attackSpeed: 0.8,
      pierce: 6,
      damageType: 'holy',
      splashRadius: 45
    },
    upgradePaths: [
      [
        { id: 'sfo_1_1', name: 'Precision Lens', tier: 1, cost: 140, description: '+18 Damage and +25 Range', statBoosts: { damage: 18, range: 25 } },
        { id: 'sfo_1_2', name: 'Meteor Tracking', tier: 2, cost: 300, description: 'Meteors track fast targets and never miss', statBoosts: { damage: 22, splashRadius: 15 } },
        { id: 'sfo_1_3', name: 'Comet Impact', tier: 3, cost: 760, description: 'Comets leave an icy shockwave slowing creeps by 40%', statBoosts: { damage: 45, slowEffect: { multiplier: 0.6, duration: 2.5 } } },
        { id: 'sfo_1_4', name: 'Binary Star Bombardment', tier: 4, cost: 2150, description: 'Fires 2 twin comets simultaneously every attack cycle', statBoosts: { damage: 110, pierce: 4 } },
        { id: 'sfo_1_5', name: 'Supernova Strike Command', tier: 5, cost: 6800, description: 'Orbital bombardment calls down continuous supernovas obliterating entire armies', statBoosts: { damage: 330, splashRadius: 40 } }
      ],
      [
        { id: 'sfo_2_1', name: 'Orbital Telemetry', tier: 1, cost: 130, description: '+25% Attack speed', statBoosts: { attackSpeed: 0.25 } },
        { id: 'sfo_2_2', name: 'Cosmic Ray Focus', tier: 2, cost: 280, description: 'Continuous celestial laser burns targets between meteor reloads', statBoosts: { damage: 18 } },
        { id: 'sfo_2_3', name: 'Gravity Sling', tier: 3, cost: 720, description: 'Meteors pull surrounding creeps inward before detonating', statBoosts: { damage: 40, knockbackPower: -30 } },
        { id: 'sfo_2_4', name: 'Ionizing Shockwave', tier: 4, cost: 2050, description: 'Blasts strip 50% magic resistance and 30% armor', statBoosts: { damage: 90, splashRadius: 25 } },
        { id: 'sfo_2_5', name: 'Constellation Armageddon', tier: 5, cost: 6500, description: 'Active Ability: Unleashes 12 falling stars across the path dealing 1800 holy damage', statBoosts: { damage: 260 }, grantsAbility: { id: 'sfo_armageddon', name: 'Starfall Armageddon', description: 'Calls down 12 stars dealing 1800 damage', cooldown: 35, icon: '🌠' } }
      ],
      [
        { id: 'sfo_3_1', name: 'True Celestial Sight', tier: 1, cost: 100, description: 'Full stealth detection across entire range', statBoosts: { camoDetection: true, range: 30 } },
        { id: 'sfo_3_2', name: 'Stardust Bounty', tier: 2, cost: 250, description: '+60 bonus gold per wave', statBoosts: { goldPerWave: 60 } },
        { id: 'sfo_3_3', name: 'Galactic Horizon', tier: 3, cost: 640, description: 'Extends attack range of all allied towers in radius by +20%', statBoosts: { range: 35 } },
        { id: 'sfo_3_4', name: 'Astronomer Archive', tier: 4, cost: 1800, description: '+160 gold per wave and boss kills yield 50 bonus gems', statBoosts: { damage: 65, goldPerWave: 160 } },
        { id: 'sfo_3_5', name: 'Zenith of the Firmament', tier: 5, cost: 5800, description: 'Global range: observatory can drop stars on any creep anywhere on the map', statBoosts: { range: 600, damage: 220 } }
      ]
    ]
  },

  // 25. Venomheart Tower
  venomheart_tower: {
    id: 'venomheart_tower',
    name: 'Venomheart Tower',
    title: 'Corrosive Spore Obelisk',
    class: 'infernal',
    faction: 'sylvan',
    race: 'beast',
    rarity: 'rare',
    baseCost: 340,
    description: 'Pulsating toxic botanical heart spewing acidic spore clouds that dissolve flesh, chitin, and steel armor alike.',
    color: '#65a30d',
    accentColor: '#4d7c0f',
    icon: '☣️🍄',
    baseStats: {
      range: 130,
      damage: 24,
      attackSpeed: 1.3,
      pierce: 5,
      damageType: 'fire',
      splashRadius: 40
    },
    upgradePaths: [
      [
        { id: 'vt_1_1', name: 'Virulent Toxin', tier: 1, cost: 110, description: '+8 Damage and venom ticks 2x faster', statBoosts: { damage: 8 } },
        { id: 'vt_1_2', name: 'Corrosive Bile', tier: 2, cost: 250, description: 'Permanently melts 25% of creep armor on hit', statBoosts: { damage: 15, splashRadius: 15 } },
        { id: 'vt_1_3', name: 'Necrotic Rot', tier: 3, cost: 680, description: 'Infected creeps spread toxic clouds to adjacent creeps', statBoosts: { damage: 32, pierce: 3 } },
        { id: 'vt_1_4', name: 'Lethal Neurotoxin', tier: 4, cost: 1950, description: 'Toxin slows creeps by 50% and deals 80 DPS', statBoosts: { damage: 80, slowEffect: { multiplier: 0.5, duration: 3.0 } } },
        { id: 'vt_1_5', name: 'Extinction Plague Spore', tier: 5, cost: 6100, description: 'Spreads a contagious plague that wipes out entire waves in cascading detonations', statBoosts: { damage: 240, splashRadius: 45 } }
      ],
      [
        { id: 'vt_2_1', name: 'Rapid Spore Piston', tier: 1, cost: 120, description: '+25% Attack speed', statBoosts: { attackSpeed: 0.3 } },
        { id: 'vt_2_2', name: 'Acidic Mist Floor', tier: 2, cost: 270, description: 'Leaves toxic puddles along path that persist for 4s', statBoosts: { damage: 14, splashRadius: 20 } },
        { id: 'vt_2_3', name: 'Spore Burst Detonator', tier: 3, cost: 710, description: 'Creeps killed by poison explode in poisonous shrapnel', statBoosts: { damage: 36, splashRadius: 30 } },
        { id: 'vt_2_4', name: 'Caustic Geyser', tier: 4, cost: 2000, description: 'Erupts high-pressure acid geysers beneath heavy enemies', statBoosts: { damage: 85, knockbackPower: 25 } },
        { id: 'vt_2_5', name: 'Miasma of the Broodmother', tier: 5, cost: 6300, description: 'Active Ability: Envelops entire track in death mist dealing 1000 poison damage', statBoosts: { damage: 220 }, grantsAbility: { id: 'vt_death_miasma', name: 'Extinction Miasma', description: 'Deals 1000 damage and slows all creeps by 60% for 6s', cooldown: 35, icon: '☠️' } }
      ],
      [
        { id: 'vt_3_1', name: 'Spore Radar', tier: 1, cost: 90, description: 'Spores stick to stealth units, revealing them permanently', statBoosts: { camoDetection: true, range: 25 } },
        { id: 'vt_3_2', name: 'Venom Extraction', tier: 2, cost: 230, description: '+45 bonus gold per wave from refined toxins', statBoosts: { goldPerWave: 45 } },
        { id: 'vt_3_3', name: 'Withering Cloud', tier: 3, cost: 620, description: 'Reduces attack damage and movement speed of bosses by 25%', statBoosts: { damage: 22, range: 20 } },
        { id: 'vt_3_4', name: 'Apothecary Dispensary', tier: 4, cost: 1750, description: 'Produces +130 gold per wave and grants allied towers +15% damage', statBoosts: { damage: 55, goldPerWave: 130 } },
        { id: 'vt_3_5', name: 'Heart of the Viper Sovereign', tier: 5, cost: 5500, description: 'Generates 300 gold per wave; poison completely bypasses all boss immunities', statBoosts: { range: 250, goldPerWave: 300 } }
      ]
    ]
  },

  // 26. Phoenix Nest
  phoenix_nest: {
    id: 'phoenix_nest',
    name: 'Phoenix Nest',
    title: 'Aerie of Rebirth',
    class: 'infernal',
    faction: 'solaris',
    race: 'beast',
    rarity: 'legendary',
    baseCost: 520,
    description: 'Blazing aerie housing an immortal sacred firebird that soars over incoming creep lines, bathing them in cleansing solar fire.',
    color: '#f97316',
    accentColor: '#ea580c',
    icon: '🪺🔥',
    baseStats: {
      range: 160,
      damage: 45,
      attackSpeed: 1.2,
      pierce: 6,
      damageType: 'fire',
      splashRadius: 35,
      camoDetection: true
    },
    upgradePaths: [
      [
        { id: 'pn_1_1', name: 'Blazing Talons', tier: 1, cost: 150, description: '+12 Damage per swoop', statBoosts: { damage: 12 } },
        { id: 'pn_1_2', name: 'Solar Thermal Wave', tier: 2, cost: 320, description: '+25 Splash radius and +2 Pierce', statBoosts: { splashRadius: 25, pierce: 2 } },
        { id: 'pn_1_3', name: 'Firestorm Wings', tier: 3, cost: 800, description: 'Flapping wings ignite the entire flight path in fire', statBoosts: { damage: 38, splashRadius: 20 } },
        { id: 'pn_1_4', name: 'Sunburst Swoop', tier: 4, cost: 2300, description: 'Dives into dense mobs, dealing 150 damage with huge fiery explosion', statBoosts: { damage: 100, pierce: 5 } },
        { id: 'pn_1_5', name: 'Immortal Solar Phoenix', tier: 5, cost: 7200, description: 'Phoenix grows to gargantuan size, scorching the whole track with perpetual holy fire', statBoosts: { damage: 300, attackSpeed: 0.6 } }
      ],
      [
        { id: 'pn_2_1', name: 'Cinder Rebirth', tier: 1, cost: 140, description: '+20% Attack speed and faster flight cycles', statBoosts: { attackSpeed: 0.25 } },
        { id: 'pn_2_2', name: 'Ember Breath', tier: 2, cost: 300, description: 'Breaks down creep magic resistance by 30%', statBoosts: { damage: 18 } },
        { id: 'pn_2_3', name: 'Incinerating Aura', tier: 3, cost: 760, description: 'Creeps taking fire damage suffer 50% reduced healing', statBoosts: { damage: 40, range: 25 } },
        { id: 'pn_2_4', name: 'Ashen Resurrection', tier: 4, cost: 2200, description: 'If castle would take fatal damage, phoenix resurrects 5 lives (once per match)', statBoosts: { damage: 90 } },
        { id: 'pn_2_5', name: 'Supernova Rebirth Cataclysm', tier: 5, cost: 6800, description: 'Active Ability: Phoenix detonates in a giant nuclear solar flare wiping the screen', statBoosts: { damage: 250 }, grantsAbility: { id: 'pn_supernova', name: 'Phoenix Supernova', description: 'Deals 1500 fire damage and heals 3 castle lives', cooldown: 45, icon: '☀️' } }
      ],
      [
        { id: 'pn_3_1', name: 'Eagle Eye Sights', tier: 1, cost: 110, description: 'Detects stealth units and +30 Range', statBoosts: { camoDetection: true, range: 30 } },
        { id: 'pn_3_2', name: 'Golden Feather Boon', tier: 2, cost: 260, description: '+60 bonus gold per wave dropped from molt', statBoosts: { goldPerWave: 60 } },
        { id: 'pn_3_3', name: 'Warmth of Dawn', tier: 3, cost: 690, description: 'Allied towers in radius gain +20% attack speed and +10% range', statBoosts: { range: 25 } },
        { id: 'pn_3_4', name: 'Phoenix Egg Reliquary', tier: 4, cost: 1900, description: 'Passively restores 1 Castle Life every 2 waves and +160 gold', statBoosts: { damage: 65, goldPerWave: 160 } },
        { id: 'pn_3_5', name: 'Eternal Flame of Eternia', tier: 5, cost: 6000, description: 'Restores 2 lives every wave, generates 350 gold, and boosts all allied damage by 30%', statBoosts: { range: 300, goldPerWave: 350 } }
      ]
    ]
  },

  // 27. Deepsea Cannon
  deepsea_cannon: {
    id: 'deepsea_cannon',
    name: 'Deepsea Cannon',
    title: 'Abyssal Hydro-Mortar',
    class: 'siege',
    faction: 'tideborne',
    race: 'merfolk',
    rarity: 'rare',
    baseCost: 380,
    description: 'Pressurized water artillery utilizing oceanic trenches to launch massive compressed water orbs that burst like tidal bombs.',
    color: '#0284c7',
    accentColor: '#0369a1',
    icon: '🌊💣',
    baseStats: {
      range: 155,
      damage: 52,
      attackSpeed: 0.9,
      pierce: 5,
      damageType: 'water',
      splashRadius: 45,
      knockbackPower: 25
    },
    upgradePaths: [
      [
        { id: 'dsc_1_1', name: 'Heavy Water Payload', tier: 1, cost: 130, description: '+14 Damage and +10 Splash radius', statBoosts: { damage: 14, splashRadius: 10 } },
        { id: 'dsc_1_2', name: 'Trench Pressure', tier: 2, cost: 280, description: '+25 Range and +2 Pierce', statBoosts: { range: 25, pierce: 2 } },
        { id: 'dsc_1_3', name: 'Hydro-Vortex Shells', tier: 3, cost: 720, description: 'Shells pull creeps inward and douse them in water', statBoosts: { damage: 36, knockbackPower: -25 } },
        { id: 'dsc_1_4', name: 'Tidal Depth Charge', tier: 4, cost: 2050, description: 'Detonates for 110 water damage with massive knockback', statBoosts: { damage: 85, splashRadius: 25 } },
        { id: 'dsc_1_5', name: 'Leviathan Maw Mortar', tier: 5, cost: 6300, description: 'Launches massive ocean tidal spheres that wash entire creep formations away', statBoosts: { damage: 270, splashRadius: 50 } }
      ],
      [
        { id: 'dsc_2_1', name: 'High-Flow Pump', tier: 1, cost: 120, description: '+25% Attack speed', statBoosts: { attackSpeed: 0.25 } },
        { id: 'dsc_2_2', name: 'Twin Hydro Nozzles', tier: 2, cost: 270, description: 'Fires 2 water shells simultaneously per shot', statBoosts: { damage: 18, pierce: 2 } },
        { id: 'dsc_2_3', name: 'Freezing Spray', tier: 3, cost: 690, description: 'Water blast chills creeps, slowing them by 40% for 3s', statBoosts: { damage: 32, slowEffect: { multiplier: 0.6, duration: 3.0 } } },
        { id: 'dsc_2_4', name: 'Maelstrom Barrage', tier: 4, cost: 2000, description: 'Continuous rapid mortar barrage at 1.8 attacks per second', statBoosts: { damage: 75, attackSpeed: 0.5 } },
        { id: 'dsc_2_5', name: 'Cataclysmic Oceanic Surge', tier: 5, cost: 6100, description: 'Active Ability: Floods map pushing all creeps back 150 units with 1200 damage', statBoosts: { damage: 230 }, grantsAbility: { id: 'dsc_ocean_surge', name: 'Ocean Surge', description: 'Pushes all creeps back 150 units dealing 1200 damage', cooldown: 35, icon: '🌊' } }
      ],
      [
        { id: 'dsc_3_1', name: 'Sonar Triangulation', tier: 1, cost: 100, description: 'Detects stealth units and +25 Range', statBoosts: { camoDetection: true, range: 25 } },
        { id: 'dsc_3_2', name: 'Pearl Sifter', tier: 2, cost: 240, description: '+50 bonus gold per wave from oceanic pearls', statBoosts: { goldPerWave: 50 } },
        { id: 'dsc_3_3', name: 'Electrolyte Splash', tier: 3, cost: 630, description: 'Wet creeps take 2x critical damage from lightning towers', statBoosts: { damage: 25 } },
        { id: 'dsc_3_4', name: 'Sunken Vault Cache', tier: 4, cost: 1750, description: '+140 gold per wave and increases adjacent tower range by 20%', statBoosts: { damage: 60, goldPerWave: 140 } },
        { id: 'dsc_3_5', name: 'Sanctuary of the Abyssal Depths', tier: 5, cost: 5500, description: 'Produces 300 gold per wave and all tideborne towers gain +40% attack speed', statBoosts: { range: 250, goldPerWave: 300 } }
      ]
    ]
  },

  // 28. Warhorn Keep
  warhorn_keep: {
    id: 'warhorn_keep',
    name: 'Warhorn Keep',
    title: 'Bastion of Valor',
    class: 'support',
    faction: 'ironclad',
    race: 'human',
    rarity: 'rare',
    baseCost: 310,
    description: 'Fortified watchkeep fitted with massive mammoth warhorns that blow inspiring battle chants, buffing allied soldier health and attack fury.',
    color: '#94a3b8',
    accentColor: '#64748b',
    icon: '📯🏰',
    baseStats: {
      range: 140,
      damage: 18,
      attackSpeed: 1.0,
      pierce: 4,
      damageType: 'physical',
      knockbackPower: 15
    },
    upgradePaths: [
      [
        { id: 'whk_1_1', name: 'Mammoth Horn Core', tier: 1, cost: 110, description: '+20 Range for horn blast aura', statBoosts: { range: 20 } },
        { id: 'whk_1_2', name: 'Battle Cry of Glory', tier: 2, cost: 240, description: 'Towers in aura gain +15% attack damage', statBoosts: { damage: 10 } },
        { id: 'whk_1_3', name: 'Rallying Banner', tier: 3, cost: 640, description: 'Soldiers and towers gain +25% attack speed and +1 Pierce', statBoosts: { damage: 24, attackSpeed: 0.2 } },
        { id: 'whk_1_4', name: 'March to the Frontline', tier: 4, cost: 1800, description: 'Towers in aura gain +35% damage and 15% critical strike chance', statBoosts: { damage: 65, range: 25 } },
        { id: 'whk_1_5', name: 'Horn of the High King', tier: 5, cost: 5800, description: 'Aura grants all allied towers +60% damage and true physical armor pierce', statBoosts: { damage: 200, range: 50 } }
      ],
      [
        { id: 'whk_2_1', name: 'Fortified Ramparts', tier: 1, cost: 120, description: 'Keep shoots crossbow bolts at approaching enemies', statBoosts: { damage: 12, range: 15 } },
        { id: 'whk_2_2', name: 'Iron Gate Barricade', tier: 2, cost: 260, description: 'Deploys 2 heavy ironclad guards to block path', statBoosts: { damage: 18 } },
        { id: 'whk_2_3', name: 'Concussive Horn Blast', tier: 3, cost: 680, description: 'Horn blast stuns creeps within 140 radius for 1.5s', statBoosts: { damage: 35, knockbackPower: 35 } },
        { id: 'whk_2_4', name: 'Siege Commander Post', tier: 4, cost: 1950, description: 'Calls down mortar fire dealing 120 damage to clustered enemies', statBoosts: { damage: 80, splashRadius: 30 } },
        { id: 'whk_2_5', name: 'Unbreakable Vanguard Stand', tier: 5, cost: 6100, description: 'Active Ability: Grants all allied towers and soldiers absolute invulnerability for 6s', statBoosts: { damage: 220 }, grantsAbility: { id: 'whk_invuln', name: 'Last Stand Vanguard', description: 'Grants castle and defenders invulnerability for 6s', cooldown: 45, icon: '🛡️' } }
      ],
      [
        { id: 'whk_3_1', name: 'Scout Bell Tower', tier: 1, cost: 90, description: 'Detects stealth units and +25 Range', statBoosts: { camoDetection: true, range: 25 } },
        { id: 'whk_3_2', name: 'War Spoils Cache', tier: 2, cost: 220, description: '+50 bonus gold per wave', statBoosts: { goldPerWave: 50 } },
        { id: 'whk_3_3', name: 'Mercenary Quartermaster', tier: 3, cost: 590, description: 'Reduces cost of placing and upgrading nearby towers by 15%', statBoosts: { range: 25 } },
        { id: 'whk_3_4', name: 'Tribute of Conquest', tier: 4, cost: 1700, description: 'Every creep slain in aura awards +2 extra bonus gold', statBoosts: { damage: 50, goldPerWave: 130 } },
        { id: 'whk_3_5', name: 'Imperial War Citadel', tier: 5, cost: 5400, description: 'Generates 300 gold per wave and increases entire map tower attack speed by 20%', statBoosts: { range: 300, goldPerWave: 300 } }
      ]
    ]
  },

  // 29. Gravity Well
  gravity_well: {
    id: 'gravity_well',
    name: 'Gravity Well',
    title: 'Gravitational Distortion Field',
    class: 'siege',
    faction: 'void',
    race: 'shadow',
    rarity: 'epic',
    baseCost: 450,
    description: 'Subterranean dark matter device that multiplies local gravity by 10x, dragging flying enemies to earth and crushing heavy armor.',
    color: '#3b82f6',
    accentColor: '#1d4ed8',
    icon: '🪐🌀',
    baseStats: {
      range: 130,
      damage: 46,
      attackSpeed: 1.0,
      pierce: 6,
      damageType: 'magic',
      knockbackPower: -35,
      splashRadius: 40
    },
    upgradePaths: [
      [
        { id: 'gw_1_1', name: 'High-Density Core', tier: 1, cost: 140, description: '+14 Damage and +15 Pull power', statBoosts: { damage: 14, knockbackPower: -15 } },
        { id: 'gw_1_2', name: 'Graviton Crush', tier: 2, cost: 300, description: 'Crushes enemy armor, reducing it by 30%', statBoosts: { damage: 20, splashRadius: 15 } },
        { id: 'gw_1_3', name: 'Tidal Compression Field', tier: 3, cost: 750, description: 'Forces flying creeps down to ground level permanently', statBoosts: { damage: 45, pierce: 3 } },
        { id: 'gw_1_4', name: 'Implosion Shockwave', tier: 4, cost: 2150, description: 'Collapsing gravity pulls creeps inward and detonates for 120 damage', statBoosts: { damage: 100, splashRadius: 30 } },
        { id: 'gw_1_5', name: 'Singularity Point Collapse', tier: 5, cost: 6800, description: 'Creates a perpetual black hole crushing entire waves into molecular dust', statBoosts: { damage: 310, splashRadius: 50 } }
      ],
      [
        { id: 'gw_2_1', name: 'Warp Coil Accelerators', tier: 1, cost: 130, description: '+25% Attack speed', statBoosts: { attackSpeed: 0.25 } },
        { id: 'gw_2_2', name: 'Temporal Slowdown', tier: 2, cost: 280, description: 'Distorts time, slowing enemies by 45%', statBoosts: { slowEffect: { multiplier: 0.55, duration: 2.5 } } },
        { id: 'gw_2_3', name: 'Repulsor Wave Inversion', tier: 3, cost: 720, description: 'Alternates between pulling and pushing creeps, disorienting them', statBoosts: { damage: 38, range: 20 } },
        { id: 'gw_2_4', name: 'Gravitational Stasis', tier: 4, cost: 2050, description: 'Suspends creeps in zero gravity for 3 seconds', statBoosts: { damage: 85, attackSpeed: 0.4 } },
        { id: 'gw_2_5', name: 'Planar Gravity Inversion', tier: 5, cost: 6400, description: 'Active Ability: Inverts gravity on map, sending all creeps flying backward', statBoosts: { damage: 250 }, grantsAbility: { id: 'gw_invert', name: 'Gravity Inversion', description: 'Throws all creeps 180 units backward with 1000 damage', cooldown: 35, icon: '🔄' } }
      ],
      [
        { id: 'gw_3_1', name: 'Graviton Sensor', tier: 1, cost: 100, description: 'Detects stealth creeps and +25 Range', statBoosts: { camoDetection: true, range: 25 } },
        { id: 'gw_3_2', name: 'Dark Matter Harvester', tier: 2, cost: 250, description: '+55 bonus gold per wave from harvested matter', statBoosts: { goldPerWave: 55 } },
        { id: 'gw_3_3', name: 'Gravitational Sling Relay', tier: 3, cost: 650, description: 'Projectiles of nearby towers accelerate by +50% speed and +15% damage', statBoosts: { range: 25 } },
        { id: 'gw_3_4', name: 'Singularity Vault', tier: 4, cost: 1800, description: '+150 gold per wave and generates 1 shield point per wave', statBoosts: { damage: 65, goldPerWave: 150 } },
        { id: 'gw_3_5', name: 'Lord of Gravitational Laws', tier: 5, cost: 5800, description: 'Full map gravity aura: all creeps move 30% slower and take 25% increased damage', statBoosts: { range: 350, goldPerWave: 320 } }
      ]
    ]
  },

  // 30. Eternity Nexus
  eternity_nexus: {
    id: 'eternity_nexus',
    name: 'Eternity Nexus',
    title: 'Crown of the Timeless',
    class: 'arcane',
    faction: 'solaris',
    race: 'celestial',
    rarity: 'mythic',
    baseCost: 600,
    description: 'Supreme cosmological spire uniting solar, arcane, and temporal energies into the ultimate bastion defense structure.',
    color: '#f59e0b',
    accentColor: '#d97706',
    icon: '👑♾️',
    baseStats: {
      range: 165,
      damage: 55,
      attackSpeed: 1.2,
      pierce: 8,
      damageType: 'true',
      camoDetection: true,
      splashRadius: 40
    },
    upgradePaths: [
      [
        { id: 'en_1_1', name: 'True Light Focus', tier: 1, cost: 180, description: '+16 Damage and +20 Range', statBoosts: { damage: 16, range: 20 } },
        { id: 'en_1_2', name: 'Eternal Prisms', tier: 2, cost: 380, description: 'Splits beams into 3 true-damage lances', statBoosts: { damage: 24, pierce: 3 } },
        { id: 'en_1_3', name: 'Celestial Smite', tier: 3, cost: 950, description: 'Attacks deal 2x critical damage and stun creeps for 1s', statBoosts: { damage: 55, splashRadius: 25 } },
        { id: 'en_1_4', name: 'Cosmic Convergence', tier: 4, cost: 2800, description: 'Channels continuous true-damage laser beams disintegrating armor', statBoosts: { damage: 140, attackSpeed: 0.4 } },
        { id: 'en_1_5', name: 'Crown of Omnipotence', tier: 5, cost: 8500, description: 'Fires supreme beams of pure reality that vaporize all enemy resistance', statBoosts: { damage: 420, pierce: 12 } }
      ],
      [
        { id: 'en_2_1', name: 'Chrono Harmonic Wave', tier: 1, cost: 160, description: 'Nearby towers gain +20% attack speed', statBoosts: { attackSpeed: 0.25 } },
        { id: 'en_2_2', name: 'Time Dilation Aura', tier: 2, cost: 350, description: 'Slows all enemy creeps entering radius by 40%', statBoosts: { slowEffect: { multiplier: 0.6, duration: 2.5 } } },
        { id: 'en_2_3', name: 'Temporal Echo', tier: 3, cost: 900, description: 'Every attack echoes 1 second later, dealing duplicate damage', statBoosts: { damage: 48, range: 25 } },
        { id: 'en_2_4', name: 'Continuum Safeguard', tier: 4, cost: 2600, description: 'If a creep breaches the castle, instantly rewinds it to start of path', statBoosts: { damage: 110 } },
        { id: 'en_2_5', name: 'Master of Time and Space', tier: 5, cost: 8000, description: 'Active Ability: Stops time on entire map for 8s while allied towers attack at 2x speed', statBoosts: { damage: 320 }, grantsAbility: { id: 'en_time_stop', name: 'Temporal Stasis', description: 'Freezes entire map in time for 8 seconds', cooldown: 45, icon: '⏳' } }
      ],
      [
        { id: 'en_3_1', name: 'Omnipresent Sight', tier: 1, cost: 130, description: 'Reveals all stealth and phases across 200 range', statBoosts: { camoDetection: true, range: 35 } },
        { id: 'en_3_2', name: 'Font of Eternal Gold', tier: 2, cost: 300, description: '+80 bonus gold per wave', statBoosts: { goldPerWave: 80 } },
        { id: 'en_3_3', name: 'Aegis of the Immortals', tier: 3, cost: 850, description: 'Restores 1 Castle Life every wave and shields against 3 leaks', statBoosts: { damage: 40, range: 30 } },
        { id: 'en_3_4', name: 'Kingdom Ascendancy', tier: 4, cost: 2400, description: 'Buffs all towers on map with +25% range and +200 gold per wave', statBoosts: { damage: 90, goldPerWave: 200 } },
        { id: 'en_3_5', name: 'Bastion of Eternity', tier: 5, cost: 7500, description: 'Makes castle immune to defeat as long as Eternity Nexus stands; generates 500 gold per wave', statBoosts: { range: 400, goldPerWave: 500 } }
      ]
    ]
  }
};
