import { TowerSpell } from '../types/game';

export const TOWER_SPELLS_DATA: Record<string, TowerSpell> = {
  dragonfire_bastion: {
    id: 'spell_dfb_inferno',
    towerId: 'dragonfire_bastion',
    name: 'Dragon Flame Tempest',
    icon: '🔥🐲',
    description: 'Unleashes an incinerating cone of dragonfire across the path, burning all creeps for 400 damage.',
    baseCooldown: 25,
    manaCost: 40,
    currentLevel: 1,
    branches: {
      power: { name: 'Draconic Fury', level: 1, bonusDescription: '+15% Spell Damage per level', statMultiplier: 1.15 },
      efficiency: { name: 'Molten Reservoir', level: 1, bonusDescription: '-10% Cooldown & -5 Mana cost', statMultiplier: 0.9 },
      specialization: { name: 'Hellfire Cinder', level: 1, bonusDescription: 'Burn ticks shred 5% creep armor per tick', statMultiplier: 1.2 }
    }
  },

  celestial_prism: {
    id: 'spell_cp_supernova',
    towerId: 'celestial_prism',
    name: 'Starlight Supernova',
    icon: '🌟✨',
    description: 'Flares pure starlight in a 360-degree radius, blinding all enemy creeps and dealing 350 holy damage.',
    baseCooldown: 20,
    manaCost: 35,
    currentLevel: 1,
    branches: {
      power: { name: 'Cosmic Radiance', level: 1, bonusDescription: '+20% Damage & +15 Radius', statMultiplier: 1.2 },
      efficiency: { name: 'Prismatic Focus', level: 1, bonusDescription: '-15% Cooldown per level', statMultiplier: 0.85 },
      specialization: { name: 'Aegis Starlight', level: 1, bonusDescription: 'Grants all allied towers in aura +20% attack speed for 5s', statMultiplier: 1.25 }
    }
  },

  frostbite_citadel: {
    id: 'spell_fbc_blizzard',
    towerId: 'frostbite_citadel',
    name: 'Glacial Permafrost',
    icon: '❄️🏰',
    description: 'Freezes all ground enemies in solid blocks of ice for 3.5s, stopping movement entirely.',
    baseCooldown: 30,
    manaCost: 45,
    currentLevel: 1,
    branches: {
      power: { name: 'Subzero Chill', level: 1, bonusDescription: '+0.5s Freeze Duration & +50 Shatter damage', statMultiplier: 1.2 },
      efficiency: { name: 'Cryogenic Cache', level: 1, bonusDescription: '-10% Cooldown per level', statMultiplier: 0.9 },
      specialization: { name: 'Brittle Shatter', level: 1, bonusDescription: 'Frozen creeps take 2x critical damage from physical attacks', statMultiplier: 1.3 }
    }
  },

  thundercoil_tower: {
    id: 'spell_tct_chain',
    towerId: 'thundercoil_tower',
    name: 'Overcharged Chain Surge',
    icon: '⚡🗼',
    description: 'Fires high-voltage galvanic lightning that chains between up to 12 enemy targets, stunning for 1.5s.',
    baseCooldown: 22,
    manaCost: 35,
    currentLevel: 1,
    branches: {
      power: { name: 'High-Tension Surge', level: 1, bonusDescription: '+20% Lightning Damage per jump', statMultiplier: 1.2 },
      efficiency: { name: 'Galvanic Battery', level: 1, bonusDescription: '+3 Additional chain targets per level', statMultiplier: 1.25 },
      specialization: { name: 'Electrocute', level: 1, bonusDescription: 'Wet targets take 2.5x critical shock damage', statMultiplier: 1.35 }
    }
  },

  soul_lantern: {
    id: 'spell_sl_reap',
    towerId: 'soul_lantern',
    name: 'Soul Reap',
    icon: '🏮💀',
    description: 'Releases harvested spirits to siphon 20% current HP from all creeps in radius, awarding 50 bonus gold.',
    baseCooldown: 28,
    manaCost: 40,
    currentLevel: 1,
    branches: {
      power: { name: 'Siphon Torment', level: 1, bonusDescription: '+5% Max HP drain per level', statMultiplier: 1.25 },
      efficiency: { name: 'Phylactery Channel', level: 1, bonusDescription: '-12% Cooldown per level', statMultiplier: 0.88 },
      specialization: { name: 'Golden Necromancy', level: 1, bonusDescription: 'Creeps slain during reap grant double bounty gold', statMultiplier: 1.3 }
    }
  },

  worldroot_spire: {
    id: 'spell_wrs_brambles',
    towerId: 'worldroot_spire',
    name: 'Gnarled Briar Cage',
    icon: '🌿🌳',
    description: 'Erupts colossal ironwood roots along the road, entangling all creeps for 4 seconds.',
    baseCooldown: 26,
    manaCost: 38,
    currentLevel: 1,
    branches: {
      power: { name: 'Thorny Ironwood', level: 1, bonusDescription: '+25% Root damage per level', statMultiplier: 1.25 },
      efficiency: { name: 'Deep Earth Tap', level: 1, bonusDescription: '-10% Cooldown per level', statMultiplier: 0.9 },
      specialization: { name: 'Sap Drain', level: 1, bonusDescription: 'Entangled creeps regenerate 1 castle life per 10 creeps hit', statMultiplier: 1.2 }
    }
  },

  void_singularity: {
    id: 'spell_vs_collapse',
    towerId: 'void_singularity',
    name: 'Gravitational Singularity',
    icon: '🕳️🌀',
    description: 'Creates a mini black hole pulling all creeps on the path together and detonating for 500 void damage.',
    baseCooldown: 32,
    manaCost: 50,
    currentLevel: 1,
    branches: {
      power: { name: 'Dark Matter Mass', level: 1, bonusDescription: '+30% Implosion Damage', statMultiplier: 1.3 },
      efficiency: { name: 'Null Space Warp', level: 1, bonusDescription: '-15% Cooldown per level', statMultiplier: 0.85 },
      specialization: { name: 'Disintegration', level: 1, bonusDescription: 'Instantly obliterates creeps under 15% HP', statMultiplier: 1.4 }
    }
  },

  astral_cannon: {
    id: 'spell_ac_orbital',
    towerId: 'astral_cannon',
    name: 'Orbital Bombardment',
    icon: '☄️💣',
    description: 'Directs 4 heavy star shells from high orbit onto targeted coordinate, devastating clustered armor.',
    baseCooldown: 30,
    manaCost: 45,
    currentLevel: 1,
    branches: {
      power: { name: 'Hyper-Density Core', level: 1, bonusDescription: '+25% Bombardment Damage', statMultiplier: 1.25 },
      efficiency: { name: 'Auto-Reload Servo', level: 1, bonusDescription: '-10% Cooldown per level', statMultiplier: 0.9 },
      specialization: { name: 'Stardust Fallout', level: 1, bonusDescription: 'Impact craters persist dealing 60 holy DPS for 5s', statMultiplier: 1.3 }
    }
  },

  titan_ballista: {
    id: 'spell_tb_godbolt',
    towerId: 'titan_ballista',
    name: 'Titan Harpoon Skewer',
    icon: '🏹⚙️',
    description: 'Fires a titanic telephone-pole-sized iron bolt piercing 15 creeps in a line, dragging them 100 units backward.',
    baseCooldown: 24,
    manaCost: 35,
    currentLevel: 1,
    branches: {
      power: { name: 'Torsion Overdrive', level: 1, bonusDescription: '+30% Bolt Damage & +5 Pierce', statMultiplier: 1.3 },
      efficiency: { name: 'Pneumatic Winch', level: 1, bonusDescription: '-12% Cooldown per level', statMultiplier: 0.88 },
      specialization: { name: 'Colossus Bane', level: 1, bonusDescription: 'Deals 3x damage against bosses and strips 40% armor', statMultiplier: 1.4 }
    }
  },

  runic_monolith: {
    id: 'spell_rm_leyline',
    towerId: 'runic_monolith',
    name: 'Leyline Overdrive',
    icon: '🗿✨',
    description: 'Overcharges all adjacent towers with raw arcane energy, giving them +50% attack speed and +25% range for 8s.',
    baseCooldown: 28,
    manaCost: 40,
    currentLevel: 1,
    branches: {
      power: { name: 'Archon Conduit', level: 1, bonusDescription: '+15% Attack Speed buff per level', statMultiplier: 1.15 },
      efficiency: { name: 'Resonant Core', level: 1, bonusDescription: '+2s Duration per level', statMultiplier: 1.2 },
      specialization: { name: 'Arcane Echo', level: 1, bonusDescription: 'Affected towers duplicate every 3rd projectile', statMultiplier: 1.3 }
    }
  },

  phantom_observatory: {
    id: 'spell_po_divine',
    towerId: 'phantom_observatory',
    name: 'Celestial Divination',
    icon: '🔭👻',
    description: 'Marks all creeps on screen, stripping stealth and exposing them to take 30% more damage from all sources for 6s.',
    baseCooldown: 22,
    manaCost: 30,
    currentLevel: 1,
    branches: {
      power: { name: 'Vulnerability Curse', level: 1, bonusDescription: '+10% Extra vulnerability per level', statMultiplier: 1.2 },
      efficiency: { name: 'Astral Chart', level: 1, bonusDescription: '-15% Cooldown per level', statMultiplier: 0.85 },
      specialization: { name: 'True Sight Flash', level: 1, bonusDescription: 'Stuns all stealth creeps for 2.5s upon revelation', statMultiplier: 1.25 }
    }
  },

  crystal_repeater: {
    id: 'spell_cr_cyclone',
    towerId: 'crystal_repeater',
    name: 'Shard Gatling Storm',
    icon: '💎🏹',
    description: 'Spins barrels to maximum velocity, firing 30 razor crystal shards in 3 seconds across the frontline.',
    baseCooldown: 20,
    manaCost: 30,
    currentLevel: 1,
    branches: {
      power: { name: 'Diamond Edge', level: 1, bonusDescription: '+20% Shard Damage per level', statMultiplier: 1.2 },
      efficiency: { name: 'Coolant Vent', level: 1, bonusDescription: '-10% Cooldown per level', statMultiplier: 0.9 },
      specialization: { name: 'Ricochet Matrix', level: 1, bonusDescription: 'Shards ricochet twice between nearby enemies', statMultiplier: 1.35 }
    }
  },

  sunflare_obelisk: {
    id: 'spell_sfo_dawn',
    towerId: 'sunflare_obelisk',
    name: 'Dawn of Justice',
    icon: '☀️🗼',
    description: 'Calls down a column of concentrated solar light, dealing 600 holy damage and purging all buffs from creeps.',
    baseCooldown: 26,
    manaCost: 40,
    currentLevel: 1,
    branches: {
      power: { name: 'Solar Zenith', level: 1, bonusDescription: '+25% Holy Damage per level', statMultiplier: 1.25 },
      efficiency: { name: 'Solarium Battery', level: 1, bonusDescription: '-12% Cooldown per level', statMultiplier: 0.88 },
      specialization: { name: 'Purging Ray', level: 1, bonusDescription: 'Purges invulnerability shields from boss phases', statMultiplier: 1.4 }
    }
  },

  moonshadow_shrine: {
    id: 'spell_mss_veil',
    towerId: 'moonshadow_shrine',
    name: 'Lunar Crescent Eclipse',
    icon: '🌙✨',
    description: 'Releases a wide sweep of moonlight scythes, putting non-boss creeps to sleep for 3.5s and dealing 320 damage.',
    baseCooldown: 24,
    manaCost: 35,
    currentLevel: 1,
    branches: {
      power: { name: 'Selene Scythe', level: 1, bonusDescription: '+20% Lunar Damage per level', statMultiplier: 1.2 },
      efficiency: { name: 'Tides of Night', level: 1, bonusDescription: '-15% Cooldown per level', statMultiplier: 0.85 },
      specialization: { name: 'Deep Slumber', level: 1, bonusDescription: 'Creeps wake up disoriented, moving 40% slower for 4s', statMultiplier: 1.25 }
    }
  },

  leviathan_harpoon: {
    id: 'spell_lh_maelstrom',
    towerId: 'leviathan_harpoon',
    name: 'Abyssal Maelstrom Tether',
    icon: '🔱⚓',
    description: 'Fires heavy anchors that chain up to 4 heavy creeps and drags them 120 units back toward the spawn point.',
    baseCooldown: 28,
    manaCost: 45,
    currentLevel: 1,
    branches: {
      power: { name: 'Titan Winch Cable', level: 1, bonusDescription: '+30 Pull distance & +50 damage', statMultiplier: 1.25 },
      efficiency: { name: 'Hydraulic Reload', level: 1, bonusDescription: '-10% Cooldown per level', statMultiplier: 0.9 },
      specialization: { name: 'Trench Drench', level: 1, bonusDescription: 'Inflicts Wet status: increases lightning damage by 2.5x', statMultiplier: 1.4 }
    }
  },

  clockwork_factory: {
    id: 'spell_cwf_drone_strike',
    towerId: 'clockwork_factory',
    name: 'Automaton Blitz Protocol',
    icon: '🏭⚙️',
    description: 'Launches 8 explosive clockwork spider drones that home in on the fastest creeps and detonate.',
    baseCooldown: 24,
    manaCost: 35,
    currentLevel: 1,
    branches: {
      power: { name: 'Nitroglycerin Tank', level: 1, bonusDescription: '+25% Drone Explosion Damage', statMultiplier: 1.25 },
      efficiency: { name: 'Automated Press', level: 1, bonusDescription: '+2 Extra Drones per level', statMultiplier: 1.2 },
      specialization: { name: 'Shrapnel Core', level: 1, bonusDescription: 'Drones leave caltrops slowing creeps by 35%', statMultiplier: 1.25 }
    }
  },

  alchemist_tower: {
    id: 'spell_alt_transmute',
    towerId: 'alchemist_tower',
    name: 'Midas Transmutation Cloud',
    icon: '🧪⚗️',
    description: 'Hurls an oversized flask of philosopher acid that turns light creeps to pure gold and melts 40% armor from bosses.',
    baseCooldown: 30,
    manaCost: 45,
    currentLevel: 1,
    branches: {
      power: { name: 'Vitriol Compound', level: 1, bonusDescription: '+30% Acid Damage & melts 10% more armor', statMultiplier: 1.3 },
      efficiency: { name: 'Alchemy Crucible', level: 1, bonusDescription: '-12% Cooldown per level', statMultiplier: 0.88 },
      specialization: { name: 'Gold Rush', level: 1, bonusDescription: 'Kills in puddle award +100% bonus gold', statMultiplier: 1.35 }
    }
  },

  spirit_grove: {
    id: 'spell_sg_avatar',
    towerId: 'spirit_grove',
    name: 'Primal Roar of the Forest',
    icon: '🦌🌿',
    description: 'Summons a spectral dire bear that charges the track, trampling creeps and dealing 450 damage.',
    baseCooldown: 26,
    manaCost: 40,
    currentLevel: 1,
    branches: {
      power: { name: 'Ursine Fury', level: 1, bonusDescription: '+25% Trample Damage per level', statMultiplier: 1.25 },
      efficiency: { name: 'Spiritual Bond', level: 1, bonusDescription: '-10% Cooldown per level', statMultiplier: 0.9 },
      specialization: { name: 'Rallying Roar', level: 1, bonusDescription: 'Heals all deployed soldiers to full HP', statMultiplier: 1.3 }
    }
  },

  meteor_foundry: {
    id: 'spell_mf_meteor_storm',
    towerId: 'meteor_foundry',
    name: 'Volcanic Cataclysm',
    icon: '☄️🔥',
    description: 'Lobs 3 massive burning brimstone meteors creating overlapping magma pools dealing 700 total damage.',
    baseCooldown: 32,
    manaCost: 50,
    currentLevel: 1,
    branches: {
      power: { name: 'Mantle Core Temp', level: 1, bonusDescription: '+30% Meteor Damage & +20 Splash', statMultiplier: 1.3 },
      efficiency: { name: 'Magma Siphon', level: 1, bonusDescription: '-12% Cooldown per level', statMultiplier: 0.88 },
      specialization: { name: 'Obsidian Shrapnel', level: 1, bonusDescription: 'Impact craters stun creeps for 2 seconds', statMultiplier: 1.35 }
    }
  },

  rift_anchor: {
    id: 'spell_ra_spatialsilence',
    towerId: 'rift_anchor',
    name: 'Planar Stasis Field',
    icon: '⚓🌌',
    description: 'Freezes spatial dimensions around the track, preventing all creep abilities and blinking for 6 seconds.',
    baseCooldown: 25,
    manaCost: 35,
    currentLevel: 1,
    branches: {
      power: { name: 'Spatial Lock', level: 1, bonusDescription: '+1s Silence Duration per level', statMultiplier: 1.2 },
      efficiency: { name: 'Tether Resonance', level: 1, bonusDescription: '-15% Cooldown per level', statMultiplier: 0.85 },
      specialization: { name: 'Dimensional Collapse', level: 1, bonusDescription: 'Deals 300 true damage when silence expires', statMultiplier: 1.3 }
    }
  },

  sandstorm_turbine: {
    id: 'spell_st_cyclone',
    towerId: 'sandstorm_turbine',
    name: 'Haboob Sand Vortex',
    icon: '🌪️⚙️',
    description: 'Generates a blinding desert cyclone that sweeps across the path, blowing creeps back 120 units.',
    baseCooldown: 24,
    manaCost: 35,
    currentLevel: 1,
    branches: {
      power: { name: 'Razor Grit', level: 1, bonusDescription: '+25% Wind Damage & +20 Knockback', statMultiplier: 1.25 },
      efficiency: { name: 'Turbine Overdrive', level: 1, bonusDescription: '-10% Cooldown per level', statMultiplier: 0.9 },
      specialization: { name: 'Dust Blindness', level: 1, bonusDescription: 'Creeps suffer 50% miss chance for 5s', statMultiplier: 1.3 }
    }
  },

  arcane_mirror: {
    id: 'spell_am_reflect_burst',
    towerId: 'arcane_mirror',
    name: 'Prismatic Mirror Aegis',
    icon: '🪞✨',
    description: 'Creates a reflective dome over the castle and allied towers, absorbing the next 500 damage and reflecting it back.',
    baseCooldown: 30,
    manaCost: 45,
    currentLevel: 1,
    branches: {
      power: { name: 'Titanium Backing', level: 1, bonusDescription: '+150 Shield Capacity per level', statMultiplier: 1.25 },
      efficiency: { name: 'Silver Polishing', level: 1, bonusDescription: '-12% Cooldown per level', statMultiplier: 0.88 },
      specialization: { name: 'Retaliatory Laser', level: 1, bonusDescription: 'Fires reflected laser dealing 2x absorbed damage', statMultiplier: 1.4 }
    }
  },

  ironroot_fortress: {
    id: 'spell_irf_quakeroots',
    towerId: 'ironroot_fortress',
    name: 'Seismic Rootquake',
    icon: '🏰🌲',
    description: 'Slams ironwood trunks into bedrock, generating a seismic shockwave that stuns all ground creeps for 3 seconds.',
    baseCooldown: 28,
    manaCost: 40,
    currentLevel: 1,
    branches: {
      power: { name: 'Granite Shock', level: 1, bonusDescription: '+25% Quake Damage per level', statMultiplier: 1.25 },
      efficiency: { name: 'Root Channel', level: 1, bonusDescription: '-10% Cooldown per level', statMultiplier: 0.9 },
      specialization: { name: 'Living Bulwark', level: 1, bonusDescription: 'Gives deployed golems +50% armor for 6s', statMultiplier: 1.3 }
    }
  },

  starfall_observatory: {
    id: 'spell_sfo_supernova',
    towerId: 'starfall_observatory',
    name: 'Cosmic Supernova Impact',
    icon: '🔭☄️',
    description: 'Directs a catastrophic falling star onto the battlefield, creating a giant crater dealing 900 holy damage.',
    baseCooldown: 35,
    manaCost: 55,
    currentLevel: 1,
    branches: {
      power: { name: 'Starlight Core', level: 1, bonusDescription: '+30% Supernova Damage', statMultiplier: 1.3 },
      efficiency: { name: 'Orbital Telemetry', level: 1, bonusDescription: '-15% Cooldown per level', statMultiplier: 0.85 },
      specialization: { name: 'Radiation Burn', level: 1, bonusDescription: 'Deals 100 DPS holy radiation for 6s', statMultiplier: 1.35 }
    }
  },

  venomheart_tower: {
    id: 'spell_vt_plague',
    towerId: 'venomheart_tower',
    name: 'Contagious Venom Burst',
    icon: '☣️🍄',
    description: 'Detonates a toxic fungal cluster that coats all nearby creeps in virulent poison, dealing 500 damage over 5s.',
    baseCooldown: 24,
    manaCost: 35,
    currentLevel: 1,
    branches: {
      power: { name: 'Neurotoxin Yield', level: 1, bonusDescription: '+25% Poison Damage per tick', statMultiplier: 1.25 },
      efficiency: { name: 'Spore Dispersion', level: 1, bonusDescription: '-10% Cooldown per level', statMultiplier: 0.9 },
      specialization: { name: 'Armor Dissolve', level: 1, bonusDescription: 'Melts 50% physical armor on affected creeps', statMultiplier: 1.35 }
    }
  },

  phoenix_nest: {
    id: 'spell_pn_rebirth_flare',
    towerId: 'phoenix_nest',
    name: 'Solar Rebirth Flare',
    icon: '🪺🔥',
    description: 'The phoenix erupts into a supernova of golden flame, scorching the track for 750 fire damage and restoring 2 lives.',
    baseCooldown: 36,
    manaCost: 50,
    currentLevel: 1,
    branches: {
      power: { name: 'Radiant Fire', level: 1, bonusDescription: '+25% Flare Damage per level', statMultiplier: 1.25 },
      efficiency: { name: 'Ashen Renewal', level: 1, bonusDescription: '-12% Cooldown per level', statMultiplier: 0.88 },
      specialization: { name: 'Lifeblessing', level: 1, bonusDescription: 'Restores +1 extra Castle Life per cast', statMultiplier: 1.3 }
    }
  },

  deepsea_cannon: {
    id: 'spell_dsc_tsunami',
    towerId: 'deepsea_cannon',
    name: 'Abyssal Tsunami Cannon',
    icon: '🌊💣',
    description: 'Fires an oceanic vortex mortar that pushes creeps back 150 units and deals 650 water damage.',
    baseCooldown: 30,
    manaCost: 45,
    currentLevel: 1,
    branches: {
      power: { name: 'Hydraulic Impact', level: 1, bonusDescription: '+25% Water Damage & +30 Knockback', statMultiplier: 1.25 },
      efficiency: { name: 'High-Volume Intake', level: 1, bonusDescription: '-10% Cooldown per level', statMultiplier: 0.9 },
      specialization: { name: 'Tidal Drench', level: 1, bonusDescription: 'Wet creeps are stunned for 2s if struck by lightning', statMultiplier: 1.35 }
    }
  },

  warhorn_keep: {
    id: 'spell_whk_warcry',
    towerId: 'warhorn_keep',
    name: 'Battle Cry of the Vanguard',
    icon: '📯🏰',
    description: 'Blows the ancient warhorn, granting all towers and defenders on map +40% attack speed and +25% damage for 8s.',
    baseCooldown: 32,
    manaCost: 40,
    currentLevel: 1,
    branches: {
      power: { name: 'Valor of Kings', level: 1, bonusDescription: '+15% Damage boost per level', statMultiplier: 1.2 },
      efficiency: { name: 'Resounding Echo', level: 1, bonusDescription: '+2s Duration per level', statMultiplier: 1.2 },
      specialization: { name: 'Iron Will', level: 1, bonusDescription: 'Defenders gain immunity to boss stuns during warcry', statMultiplier: 1.3 }
    }
  },

  gravity_well: {
    id: 'spell_gw_crush',
    towerId: 'gravity_well',
    name: 'Hyper-Gravity Crush',
    icon: '🪐🌀',
    description: 'Increases gravity tenfold along the path, pinning creeps to the ground for 4s and dealing 450 crushing damage.',
    baseCooldown: 28,
    manaCost: 45,
    currentLevel: 1,
    branches: {
      power: { name: 'Graviton Siphon', level: 1, bonusDescription: '+30% Crush Damage per level', statMultiplier: 1.3 },
      efficiency: { name: 'Warp Capacitor', level: 1, bonusDescription: '-12% Cooldown per level', statMultiplier: 0.88 },
      specialization: { name: 'Grounding Field', level: 1, bonusDescription: 'Permanently grounds flying units into melee range', statMultiplier: 1.4 }
    }
  },

  eternity_nexus: {
    id: 'spell_en_timestop',
    towerId: 'eternity_nexus',
    name: 'Chrono Stasis Singularity',
    icon: '👑♾️',
    description: 'Stops time entirely on the entire map for 6 seconds. Allied towers continue attacking at 1.5x speed.',
    baseCooldown: 40,
    manaCost: 60,
    currentLevel: 1,
    branches: {
      power: { name: 'Temporal Overload', level: 1, bonusDescription: '+1s Time Stop Duration per level', statMultiplier: 1.25 },
      efficiency: { name: 'Continuum Loop', level: 1, bonusDescription: '-15% Cooldown per level', statMultiplier: 0.85 },
      specialization: { name: 'Paradox Strike', level: 1, bonusDescription: 'Deals 1000 true damage to all enemies when time resumes', statMultiplier: 1.5 }
    }
  }
};
