import { BossArchiveEntry } from '../types/game';
import { EXPANSION_5_BOSSES } from './expansion5Bosses';

export const BOSS_ARCHIVE_DATA: Record<string, BossArchiveEntry> = {
  // ==========================================
  // 1. WORLD BOSSES (10)
  // ==========================================
  ignaroth: {
    id: 'ignaroth',
    name: 'Ignaroth',
    title: 'Flame Sovereign',
    category: 'world_boss',
    icon: '🌋',
    elementalAffinity: 'fire',
    maxHp: 28000,
    speed: 32,
    armor: 40,
    magicShield: 30,
    introDialogue: 'Mortal worms, you stand before the molten heart of creation! Burn into cinder!',
    musicTrack: 'boss_flame_sovereign.mp3',
    lore: 'Ancient elemental primordial who forged the world magma crust. Awakened by mortal greed mining deep pyrium veins.',
    dropLoot: { silver: 2500, gems: 150, tokens: 300, relicId: 'cinder_core' },
    phases: [
      { phase: 1, hpThreshold: 1.0, name: 'Molten Awakening', description: 'Surrounds himself with an infernal aura dealing 10 DPS to nearby melee defenders.' },
      { phase: 2, hpThreshold: 0.75, name: 'Lava Torrent', description: 'Calls down magma meteors, temporarily disabling 2 random towers for 4s.', hazardType: 'magma_meteors' },
      { phase: 3, hpThreshold: 0.50, name: 'Infernal Brood', description: 'Summons 6 Ashlings and 2 Cinder Wolves from blazing fissures.', summonCreeps: [{ enemyId: 'ashling', count: 6 }, { enemyId: 'cinder_wolf', count: 2 }] },
      { phase: 4, hpThreshold: 0.25, name: 'Supernova Collapse', description: 'Overcharges into a raging firestorm, gaining +50% move speed and blazing trails.', enrageSpeedMultiplier: 1.5 }
    ]
  },

  vorthuun: {
    id: 'vorthuun',
    name: 'Vorthuun',
    title: 'Abyssal King',
    category: 'world_boss',
    icon: '🐙',
    elementalAffinity: 'water',
    maxHp: 32000,
    speed: 30,
    armor: 45,
    magicShield: 40,
    introDialogue: 'The black ocean depths swallow all empires! Drown beneath the endless deep!',
    musicTrack: 'boss_abyssal_depths.mp3',
    lore: 'Sovereign of the oceanic abyss whose tentacles span oceanic trenches. His return heralds endless flood tides.',
    dropLoot: { silver: 2600, gems: 160, tokens: 320, relicId: 'abyssal_pearl' },
    phases: [
      { phase: 1, hpThreshold: 1.0, name: 'Tidal Surging', description: 'Projects high-pressure water spouts that reduce projectile velocity by 40%.' },
      { phase: 2, hpThreshold: 0.75, name: 'Crushing Depths', description: 'Floods the pathway, making creeps immune to slow effects.', hazardType: 'flood_tide' },
      { phase: 3, hpThreshold: 0.50, name: 'Trench Guard', description: 'Summons 2 Deep Sea Ravagers and 4 Mirelings to guard his flank.', summonCreeps: [{ enemyId: 'deep_sea_ravager', count: 2 }, { enemyId: 'mireling', count: 4 }] },
      { phase: 4, hpThreshold: 0.25, name: 'Maelstrom Wrath', description: 'Spins into an oceanic vortex with +60% speed and invulnerability to physical damage for 5s.', enrageSpeedMultiplier: 1.6 }
    ]
  },

  elder_myrwood: {
    id: 'elder_myrwood',
    name: 'Elder Myrwood',
    title: 'Ancient Forest Titan',
    category: 'world_boss',
    icon: '🌲',
    elementalAffinity: 'earth',
    maxHp: 36000,
    speed: 26,
    armor: 55,
    magicShield: 20,
    introDialogue: 'The roots of the forest remember every axe stroke. Nature claims your bastion!',
    musicTrack: 'boss_sylvan_wrath.mp3',
    lore: 'The primordial heart-tree that sprouted at the dawn of time. Rot and darkness have twisted its life-giving branches into siege bludgeons.',
    dropLoot: { silver: 2700, gems: 170, tokens: 340, relicId: 'verdant_seed' },
    phases: [
      { phase: 1, hpThreshold: 1.0, name: 'Ironbark Skin', description: 'Thick bark deflects 55% of all physical arrows and siege stones.' },
      { phase: 2, hpThreshold: 0.75, name: 'Strangling Briars', description: 'Erupts massive root tendrils from the soil, entangling 3 nearby towers.', hazardType: 'choking_vines' },
      { phase: 3, hpThreshold: 0.50, name: 'Awaken the Grove', description: 'Summons 2 Ancient Treants and 4 Thornlings to bolster the advance.', summonCreeps: [{ enemyId: 'ancient_treant', count: 2 }, { enemyId: 'thornling', count: 4 }] },
      { phase: 4, hpThreshold: 0.25, name: 'Spore Apocalypse', description: 'Emits dense cloud of toxic pollen: allied towers lose 50% range, boss speeds up by 40%.', enrageSpeedMultiplier: 1.4 }
    ]
  },

  chronovex: {
    id: 'chronovex',
    name: 'Chronovex',
    title: 'Time Weaver',
    category: 'world_boss',
    icon: '⏳',
    elementalAffinity: 'chrono',
    maxHp: 30000,
    speed: 34,
    armor: 35,
    magicShield: 50,
    introDialogue: 'Tick tock... your past was written, your present has faltered, your future is erased!',
    musicTrack: 'boss_chrono_weaver.mp3',
    lore: 'Sentient temporal paradox that wandered out of shattered timelines. It accelerates, freezes, and rewinds the flow of battle at whim.',
    dropLoot: { silver: 2800, gems: 180, tokens: 360, relicId: 'chrono_hourglass' },
    phases: [
      { phase: 1, hpThreshold: 1.0, name: 'Temporal Warp', description: 'Continuously slows projectile flight speeds by 50% in an aura around itself.' },
      { phase: 2, hpThreshold: 0.75, name: 'Timeline Rewind', description: 'Instantly rewinds boss position 150 units backward along the path once.', hazardType: 'time_loop' },
      { phase: 3, hpThreshold: 0.50, name: 'Echoes of Eternity', description: 'Summons 4 Echo Phantoms and 2 Portal Mites.', summonCreeps: [{ enemyId: 'echo_phantom', count: 4 }, { enemyId: 'portal_mite', count: 2 }] },
      { phase: 4, hpThreshold: 0.25, name: 'Continuum Fracture', description: 'Overdrives personal timeline with +80% movement speed and 50% dodge chance.', enrageSpeedMultiplier: 1.8 }
    ]
  },

  emperor_kaeldrin: {
    id: 'emperor_kaeldrin',
    name: 'Emperor Kaeldrin',
    title: 'The Sunken Monarch',
    category: 'world_boss',
    icon: '👑',
    elementalAffinity: 'shadow',
    maxHp: 34000,
    speed: 30,
    armor: 50,
    magicShield: 45,
    introDialogue: 'Kneel before the glory of the imperial throne that was, and shall rise again!',
    musicTrack: 'boss_imperial_dirge.mp3',
    lore: 'The last sovereign ruler of the Sunken Empire, kept alive across centuries by forbidden shadow rituals and imperial regalia.',
    dropLoot: { silver: 2900, gems: 190, tokens: 380, relicId: 'imperial_scepter' },
    phases: [
      { phase: 1, hpThreshold: 1.0, name: 'Imperial Majesty', description: 'All nearby creeps receive +25% armor and immunity to fear.' },
      { phase: 2, hpThreshold: 0.75, name: 'Iron Mandate', description: 'Disables all hero active abilities for 6 seconds.', hazardType: 'imperial_decree' },
      { phase: 3, hpThreshold: 0.50, name: 'Royal Vanguard', description: 'Summons 2 Rune Commanders and 4 Dark Knights.', summonCreeps: [{ enemyId: 'rune_commander', count: 2 }, { enemyId: 'dark_knight', count: 4 }] },
      { phase: 4, hpThreshold: 0.25, name: 'Despot Final Stand', description: 'Gains 1000 Magic Shield and surges forward with +50% speed.', enrageSpeedMultiplier: 1.5 }
    ]
  },

  astral_devourer: {
    id: 'astral_devourer',
    name: 'Astral Devourer',
    title: 'Cosmic Entity',
    category: 'world_boss',
    icon: '🌌',
    elementalAffinity: 'arcane',
    maxHp: 40000,
    speed: 28,
    armor: 30,
    magicShield: 80,
    introDialogue: 'I swallow constellations... your world is merely an appetizer in the cosmic void.',
    musicTrack: 'boss_astral_devourer.mp3',
    lore: 'A wanderer between cosmic galaxies that feeds upon the arcane energy of living planets. Its form defies Euclidean geometry.',
    dropLoot: { silver: 3000, gems: 200, tokens: 400, relicId: 'astral_prism' },
    phases: [
      { phase: 1, hpThreshold: 1.0, name: 'Nebula Veil', description: 'Absorbs 80% of magic projectile damage into its shimmering cosmic barrier.' },
      { phase: 2, hpThreshold: 0.75, name: 'Gravity Wells', description: 'Creates gravitational singularities on the path, slowing hero movement by 75%.', hazardType: 'black_hole' },
      { phase: 3, hpThreshold: 0.50, name: 'Starfall Spawns', description: 'Summons 3 Void Wisps and 2 Crystal Juggernauts from the cosmos.', summonCreeps: [{ enemyId: 'void_wisp', count: 3 }, { enemyId: 'crystal_juggernaut', count: 2 }] },
      { phase: 4, hpThreshold: 0.25, name: 'Supernova Blast', description: 'Unleashes radiant astral nova that periodically blinds defensive towers.', enrageSpeedMultiplier: 1.4 }
    ]
  },

  glaciera: {
    id: 'glaciera',
    name: 'Glaciera',
    title: 'Winter Queen',
    category: 'world_boss',
    icon: '❄️',
    elementalAffinity: 'water',
    maxHp: 32000,
    speed: 32,
    armor: 45,
    magicShield: 50,
    introDialogue: 'Warmth is a fleeting illusion. Under my reign, the world will freeze in crystalline silence.',
    musicTrack: 'boss_winter_queen.mp3',
    lore: 'Cruel monarch of the northern glacier realms. Her icy touch preserves eternal silence over thousands of miles of frozen tundra.',
    dropLoot: { silver: 2800, gems: 180, tokens: 360, relicId: 'frost_crown' },
    phases: [
      { phase: 1, hpThreshold: 1.0, name: 'Permafrost Shield', description: 'Immune to all freezing effects; slows nearby towers attack speed by 30%.' },
      { phase: 2, hpThreshold: 0.75, name: 'Blizzard Gale', description: 'Coats the entire battlefield in an ice storm, reducing tower vision range.', hazardType: 'blizzard' },
      { phase: 3, hpThreshold: 0.50, name: 'Glacial Legion', description: 'Summons 2 Frostbound Knights and 6 Frost Mites.', summonCreeps: [{ enemyId: 'frostbound_knight', count: 2 }, { enemyId: 'frost_mite', count: 6 }] },
      { phase: 4, hpThreshold: 0.25, name: 'Absolute Zero', description: 'Freezes all ground soldiers in ice blocks; sprints forward at +50% speed.', enrageSpeedMultiplier: 1.5 }
    ]
  },

  dreadmaw: {
    id: 'dreadmaw',
    name: 'Dreadmaw',
    title: 'Underworld Behemoth',
    category: 'world_boss',
    icon: '🐉',
    elementalAffinity: 'earth',
    maxHp: 38000,
    speed: 28,
    armor: 60,
    magicShield: 20,
    introDialogue: 'ROOOAAAR! The bedrock crumbles! The world splits open to feed the Maw!',
    musicTrack: 'boss_subterranean_behemoth.mp3',
    lore: 'Legendary tunneling titan from the deepest mantle of Eternia. Entire cities have slipped into its subterranean maw throughout history.',
    dropLoot: { silver: 3000, gems: 200, tokens: 400, relicId: 'titan_fang' },
    phases: [
      { phase: 1, hpThreshold: 1.0, name: 'Bedrock Carapace', description: 'Massive rocky armor reduces physical damage by 60%.' },
      { phase: 2, hpThreshold: 0.75, name: 'Seismic Shock', description: 'Tremors stun all ground towers for 3 seconds.', hazardType: 'earthquake' },
      { phase: 3, hpThreshold: 0.50, name: 'Burrow Swarm', description: 'Summons 2 Burrow Kinglets and 4 Sand Burrowers from subterranean chasms.', summonCreeps: [{ enemyId: 'burrow_kinglet', count: 2 }, { enemyId: 'sand_burrower', count: 4 }] },
      { phase: 4, hpThreshold: 0.25, name: 'Unstoppable Rampage', description: 'Charges forward with +70% speed, smashing through soldier barricades.', enrageSpeedMultiplier: 1.7 }
    ]
  },

  solarius_prime: {
    id: 'solarius_prime',
    name: 'Solarius Prime',
    title: 'Fallen Sun Deity',
    category: 'world_boss',
    icon: '☀️',
    elementalAffinity: 'holy',
    maxHp: 36000,
    speed: 34,
    armor: 40,
    magicShield: 60,
    introDialogue: 'I brought the first dawn to this miserable realm... and I shall extinguish its last embers!',
    musicTrack: 'boss_fallen_sun.mp3',
    lore: 'A fallen solar deity consumed by cosmic pride. Its blinding light scorches both friend and foe alike.',
    dropLoot: { silver: 3200, gems: 220, tokens: 450, relicId: 'solar_aegis' },
    phases: [
      { phase: 1, hpThreshold: 1.0, name: 'Blinding Radiance', description: 'Allied ranged towers suffer a 25% miss chance due to solar glare.' },
      { phase: 2, hpThreshold: 0.75, name: 'Solar Flare', description: 'Incinerates all active shield buffs on heroes and towers.', hazardType: 'solar_flare' },
      { phase: 3, hpThreshold: 0.50, name: 'Sunforged Guard', description: 'Summons 2 Sunforged Paladins and 4 Rust Soldiers.', summonCreeps: [{ enemyId: 'sunforged_paladin', count: 2 }, { enemyId: 'rust_soldier', count: 4 }] },
      { phase: 4, hpThreshold: 0.25, name: 'Corona Overload', description: 'Ignites in a blinding solar corona, gaining +50% move speed and +50% attack power.', enrageSpeedMultiplier: 1.5 }
    ]
  },

  malgrath: {
    id: 'malgrath',
    name: 'Malgrath the Hollow',
    title: 'Void Overlord',
    category: 'world_boss',
    icon: '🕳️',
    elementalAffinity: 'shadow',
    maxHp: 45000,
    speed: 30,
    armor: 45,
    magicShield: 60,
    introDialogue: 'There is no light, no hope, no salvation. Only the hollow embrace of nonexistence.',
    musicTrack: 'boss_void_overlord.mp3',
    lore: 'Supreme void ruler whose existence threatens to collapse the dimensions of Eternia into absolute nothingness.',
    dropLoot: { silver: 3500, gems: 250, tokens: 500, relicId: 'void_heart' },
    phases: [
      { phase: 1, hpThreshold: 1.0, name: 'Event Horizon', description: 'Absorbs 45% of all damage into an expanding void sphere.' },
      { phase: 2, hpThreshold: 0.75, name: 'Dimensional Tear', description: 'Disables the top 2 highest damage towers with dimensional chains.', hazardType: 'void_tear' },
      { phase: 3, hpThreshold: 0.50, name: 'Hollow Brood', description: 'Summons 2 Void Marksmen, 2 Shadow Stalkers, and 4 Void Wisps.', summonCreeps: [{ enemyId: 'void_marksman', count: 2 }, { enemyId: 'shadow_stalker', count: 2 }, { enemyId: 'void_wisp', count: 4 }] },
      { phase: 4, hpThreshold: 0.25, name: 'Cataclysmic Null', description: 'Rips open reality with +75% speed and immunity to all crowd control.', enrageSpeedMultiplier: 1.75 }
    ]
  },

  // ==========================================
  // 2. OPTIONAL SECRET BOSSES (10)
  // ==========================================
  nameless_architect: {
    id: 'nameless_architect',
    name: 'The Nameless Architect',
    title: 'Reality Crafter',
    category: 'secret_boss',
    icon: '📐',
    elementalAffinity: 'arcane',
    maxHp: 38000,
    speed: 32,
    armor: 40,
    magicShield: 60,
    introDialogue: 'I drafted the blueprints of this reality... and I have found your existence to be an architectural flaw.',
    musicTrack: 'boss_secret_architect.mp3',
    lore: 'The primordial builder who drew the geometric laws of physics and magic in Eternia before retiring to the silent void.',
    dropLoot: { silver: 4000, gems: 300, tokens: 600, relicId: 'architect_compass' },
    phases: [
      { phase: 1, hpThreshold: 1.0, name: 'Euclidean Shift', description: 'Alters tower firing trajectories, causing 30% miss chance on non-guided attacks.' },
      { phase: 2, hpThreshold: 0.75, name: 'Reconfigure Grid', description: 'Swaps path waypoints, confusing player targeting priority.', hazardType: 'grid_shift' },
      { phase: 3, hpThreshold: 0.50, name: 'Geometric Golems', description: 'Summons 2 Crystal Juggernauts and 2 Rune Commanders.', summonCreeps: [{ enemyId: 'crystal_juggernaut', count: 2 }, { enemyId: 'rune_commander', count: 2 }] },
      { phase: 4, hpThreshold: 0.25, name: 'Planar Deletion', description: 'Overdrives personal speed by 60% while warping through projectile paths.', enrageSpeedMultiplier: 1.6 }
    ]
  },

  last_star_keeper: {
    id: 'last_star_keeper',
    name: 'The Last Star Keeper',
    title: 'Cosmic Observer',
    category: 'secret_boss',
    icon: '🔭',
    elementalAffinity: 'arcane',
    maxHp: 35000,
    speed: 35,
    armor: 35,
    magicShield: 70,
    introDialogue: 'The stars have burned out one by one. Why prolong the inevitable night?',
    musicTrack: 'boss_secret_star_keeper.mp3',
    lore: 'The sole remaining stellar guardian who witnessed the death of twin star constellations millennia ago.',
    dropLoot: { silver: 4000, gems: 300, tokens: 600, relicId: 'star_chronicle' },
    phases: [
      { phase: 1, hpThreshold: 1.0, name: 'Stellar Shroud', description: 'Surrounded by revolving stars that intercept the first 20 projectiles.' },
      { phase: 2, hpThreshold: 0.75, name: 'Supernova Burst', description: 'Radiates cosmic pulse blinding towers within 180 range.', hazardType: 'star_pulse' },
      { phase: 3, hpThreshold: 0.50, name: 'Celestial Phantoms', description: 'Summons 3 Lunar Sentinels and 3 Echo Phantoms.', summonCreeps: [{ enemyId: 'lunar_sentinel', count: 3 }, { enemyId: 'echo_phantom', count: 3 }] },
      { phase: 4, hpThreshold: 0.25, name: 'Starlight Rush', description: 'Accelerates to warp speed with +60% velocity and continuous starlight bursts.', enrageSpeedMultiplier: 1.6 }
    ]
  },

  hollow_monarch: {
    id: 'hollow_monarch',
    name: 'The Hollow Monarch',
    title: 'Ruined Throne',
    category: 'secret_boss',
    icon: '🪑',
    elementalAffinity: 'shadow',
    maxHp: 42000,
    speed: 28,
    armor: 50,
    magicShield: 40,
    introDialogue: 'Empty is the crown, empty is the kingdom... and empty shall your soul become.',
    musicTrack: 'boss_secret_hollow_monarch.mp3',
    lore: 'An ancient king who bargained away his nation soul for victory, doomed to sit upon a throne of ashes forever.',
    dropLoot: { silver: 4200, gems: 320, tokens: 650, relicId: 'hollow_crown' },
    phases: [
      { phase: 1, hpThreshold: 1.0, name: 'Crown of Sorrow', description: 'Incoming physical damage is dampened by 50% through royal misery.' },
      { phase: 2, hpThreshold: 0.75, name: 'Mourning Cry', description: 'Silences all hero active abilities and stuns nearby footmen for 4s.', hazardType: 'despair_wave' },
      { phase: 3, hpThreshold: 0.50, name: 'Ashen Court', description: 'Summons 3 Crimson Executioners and 3 Lost Spirits.', summonCreeps: [{ enemyId: 'crimson_executioner', count: 3 }, { enemyId: 'lost_spirit', count: 3 }] },
      { phase: 4, hpThreshold: 0.25, name: 'Hollow Madness', description: 'Unleashes dark sorrow frenzy, moving at +65% speed with lifesteal.', enrageSpeedMultiplier: 1.65 }
    ]
  },

  mother_of_thorns: {
    id: 'mother_of_thorns',
    name: 'Mother of Thorns',
    title: 'Primal Growth',
    category: 'secret_boss',
    icon: '🥀',
    elementalAffinity: 'earth',
    maxHp: 44000,
    speed: 26,
    armor: 45,
    magicShield: 35,
    introDialogue: 'Every blossom requires blood! Feed the roots of the primordial garden!',
    musicTrack: 'boss_secret_mother_thorns.mp3',
    lore: 'The mother botanical consciousness buried beneath the first forest. Her briars consume civilizations to feed ancient saplings.',
    dropLoot: { silver: 4200, gems: 320, tokens: 650, relicId: 'thorn_matriarch_bloom' },
    phases: [
      { phase: 1, hpThreshold: 1.0, name: 'Briar Wall', description: 'Barbed thorns reflect 20% of melee damage and reduce projectile pierce by 3.' },
      { phase: 2, hpThreshold: 0.75, name: 'Rampant Overgrowth', description: 'Grows choking vines over 3 player towers, disabling them for 5s.', hazardType: 'bramble_trap' },
      { phase: 3, hpThreshold: 0.50, name: 'Thorn Swarm', description: 'Summons 6 Thornlings and 2 Ancient Treants.', summonCreeps: [{ enemyId: 'thornling', count: 6 }, { enemyId: 'ancient_treant', count: 2 }] },
      { phase: 4, hpThreshold: 0.25, name: 'Verdant Fury', description: 'Regenerates 200 HP per second while gaining +50% movement speed.', enrageSpeedMultiplier: 1.5 }
    ]
  },

  clockwork_god: {
    id: 'clockwork_god',
    name: 'The Clockwork God',
    title: 'Eternal Machine',
    category: 'secret_boss',
    icon: '⚙️',
    elementalAffinity: 'earth',
    maxHp: 48000,
    speed: 28,
    armor: 65,
    magicShield: 30,
    introDialogue: 'Biological life is flawed, inefficient, and obsolete. The great calibration begins now.',
    musicTrack: 'boss_secret_clockwork_god.mp3',
    lore: 'The supreme mechanical intellect hidden inside the deepest subterranean clocktower, calculating the deterministic end of Eternia.',
    dropLoot: { silver: 4500, gems: 350, tokens: 700, relicId: 'infinite_gear' },
    phases: [
      { phase: 1, hpThreshold: 1.0, name: 'Perfect Gearmesh', description: 'Riveted titanite plates grant 65% physical armor.' },
      { phase: 2, hpThreshold: 0.75, name: 'Steam Venting', description: 'Releases scalding steam clouds that damage nearby soldiers and obscure vision.', hazardType: 'scalding_steam' },
      { phase: 3, hpThreshold: 0.50, name: 'Assembly Protocol', description: 'Summons 2 Clockwork Overseers, 2 Rust Soldiers, and 4 Clockwork Beetles.', summonCreeps: [{ enemyId: 'clockwork_overseer', count: 2 }, { enemyId: 'rust_soldier', count: 2 }, { enemyId: 'clockwork_beetle', count: 4 }] },
      { phase: 4, hpThreshold: 0.25, name: 'Overclock Drive', description: 'Engages emergency steam pistons: +70% move speed and periodic lightning arcs.', enrageSpeedMultiplier: 1.7 }
    ]
  },

  silent_leviathan: {
    id: 'silent_leviathan',
    name: 'The Silent Leviathan',
    title: 'Trenches of Silence',
    category: 'secret_boss',
    icon: '🐋',
    elementalAffinity: 'water',
    maxHp: 46000,
    speed: 29,
    armor: 45,
    magicShield: 55,
    introDialogue: '... ... [The deep abyss silences all sound and light] ... ...',
    musicTrack: 'boss_secret_silent_leviathan.mp3',
    lore: 'A silent cosmic sea behemoth slumbering beneath the Mariana trenches of Eternia. Its presence nullifies sound waves and spell chants.',
    dropLoot: { silver: 4500, gems: 350, tokens: 700, relicId: 'silence_conch' },
    phases: [
      { phase: 1, hpThreshold: 1.0, name: 'Aura of Silence', description: 'Increases all tower active ability cooldowns by 50%.' },
      { phase: 2, hpThreshold: 0.75, name: 'Abyssal Geyser', description: 'Summons hydrothermal vents that knock back hero and defenders.', hazardType: 'hydrothermal_vent' },
      { phase: 3, hpThreshold: 0.50, name: 'Trench Predators', description: 'Summons 2 Deep Sea Ravagers and 2 Abyssal Wardens.', summonCreeps: [{ enemyId: 'deep_sea_ravager', count: 2 }, { enemyId: 'abyssal_warden', count: 2 }] },
      { phase: 4, hpThreshold: 0.25, name: 'Tidal Extinction', description: 'Surges forward at +60% velocity, generating devastating tidal shockwaves.', enrageSpeedMultiplier: 1.6 }
    ]
  },

  mirror_sovereign: {
    id: 'mirror_sovereign',
    name: 'The Mirror Sovereign',
    title: 'Reflective Entity',
    category: 'secret_boss',
    icon: '🪞',
    elementalAffinity: 'arcane',
    maxHp: 36000,
    speed: 34,
    armor: 30,
    magicShield: 85,
    introDialogue: 'You fight not me, but your own hubris. Look into the glass and perish!',
    musicTrack: 'boss_secret_mirror_sovereign.mp3',
    lore: 'A living sentient pane of silvered glass that copies and inverts the magical energies of its assailants.',
    dropLoot: { silver: 4300, gems: 330, tokens: 680, relicId: 'refracting_mirror' },
    phases: [
      { phase: 1, hpThreshold: 1.0, name: 'Reflective Shield', description: 'Reflects 40% of all magical projectiles directly back toward nearby soldiers.' },
      { phase: 2, hpThreshold: 0.75, name: 'Shattered Dimension', description: 'Distorts space, making towers target random creeps for 6 seconds.', hazardType: 'mirror_fracture' },
      { phase: 3, hpThreshold: 0.50, name: 'Glass Clones', description: 'Summons 4 Echo Phantoms and 2 Phantom Duelists.', summonCreeps: [{ enemyId: 'echo_phantom', count: 4 }, { enemyId: 'phantom_duelist', count: 2 }] },
      { phase: 4, hpThreshold: 0.25, name: 'Prismatic Frenzy', description: 'Splits light into laser storms while moving at +65% speed.', enrageSpeedMultiplier: 1.65 }
    ]
  },

  ashen_oracle: {
    id: 'ashen_oracle',
    name: 'The Ashen Oracle',
    title: 'Cinder Prophecy',
    category: 'secret_boss',
    icon: '🪔',
    elementalAffinity: 'fire',
    maxHp: 39000,
    speed: 31,
    armor: 40,
    magicShield: 50,
    introDialogue: 'I have foreseen the fall of your castle in the sacred cinders. The ashes do not lie.',
    musicTrack: 'boss_secret_ashen_oracle.mp3',
    lore: 'Blind seer of volcanic calderas who reads the future within falling ashes, bending fate to accelerate disaster.',
    dropLoot: { silver: 4400, gems: 340, tokens: 690, relicId: 'oracle_cinders' },
    phases: [
      { phase: 1, hpThreshold: 1.0, name: 'Ashen Shroud', description: 'Blinds towers with thick soot, reducing their vision range by 20%.' },
      { phase: 2, hpThreshold: 0.75, name: 'Rain of Fire', description: 'Calls down searing cinders across the whole track, melting barricades.', hazardType: 'cinder_rain' },
      { phase: 3, hpThreshold: 0.50, name: 'Prophecy Guardians', description: 'Summons 2 Dragonspawn Champions and 4 Ashlings.', summonCreeps: [{ enemyId: 'dragonspawn_champion', count: 2 }, { enemyId: 'ashling', count: 4 }] },
      { phase: 4, hpThreshold: 0.25, name: 'Inevitable Fate', description: 'Fuses with volcanic fire, gaining +60% speed and leaving persistent flame trails.', enrageSpeedMultiplier: 1.6 }
    ]
  },

  forgotten_colossus: {
    id: 'forgotten_colossus',
    name: 'The Forgotten Colossus',
    title: 'Pre-Cataclysm Titan',
    category: 'secret_boss',
    icon: '🗿',
    elementalAffinity: 'earth',
    maxHp: 52000,
    speed: 24,
    armor: 70,
    magicShield: 20,
    introDialogue: 'CRUSH... DESTROY... BEFORE THE SLEEP... THE MASTERS DEMAND OBLIVION...',
    musicTrack: 'boss_secret_colossus.mp3',
    lore: 'A pre-cataclysmic siege engine built to level entire continental ranges. Centuries of moss cannot hide its world-shattering might.',
    dropLoot: { silver: 5000, gems: 400, tokens: 800, relicId: 'colossus_heart' },
    phases: [
      { phase: 1, hpThreshold: 1.0, name: 'Megalith Armor', description: 'Titanic stone blocks ignore 70% of physical damage and cannot be stunned.' },
      { phase: 2, hpThreshold: 0.75, name: 'Earth Shatter', description: 'Stamps feet into the ground, disabling nearby artillery towers for 4s.', hazardType: 'seismic_shock' },
      { phase: 3, hpThreshold: 0.50, name: 'Ironhide Escorts', description: 'Summons 2 Ironhide Behemoths to flank his approach.', summonCreeps: [{ enemyId: 'ironhide_behemoth', count: 2 }] },
      { phase: 4, hpThreshold: 0.25, name: 'Unstoppable Momentum', description: 'Crushes all path obstacles with +80% speed increase.', enrageSpeedMultiplier: 1.8 }
    ]
  },

  eternitys_echo: {
    id: 'eternitys_echo',
    name: "Eternity's Echo",
    title: 'Temporal Anomaly',
    category: 'secret_boss',
    icon: '♾️',
    elementalAffinity: 'chrono',
    maxHp: 44000,
    speed: 36,
    armor: 40,
    magicShield: 65,
    introDialogue: 'Every beginning has ended. Every ending has already begun. You cannot defend against eternity.',
    musicTrack: 'boss_secret_eternitys_echo.mp3',
    lore: 'The lingering resonance of Eternia very creation, trapped between the infinite cycles of rebirth and collapse.',
    dropLoot: { silver: 5000, gems: 400, tokens: 800, relicId: 'eternal_ouroboros' },
    phases: [
      { phase: 1, hpThreshold: 1.0, name: 'Echo Disruption', description: 'Periodically inverts tower targeting priorities (e.g. First becomes Last).' },
      { phase: 2, hpThreshold: 0.75, name: 'Time Dilation', description: 'Freezes player gold accumulation for 10 seconds.', hazardType: 'chrono_dilation' },
      { phase: 3, hpThreshold: 0.50, name: 'Temporal Doppelgangers', description: 'Summons 2 Chaos Reavers and 2 Portal Mites.', summonCreeps: [{ enemyId: 'chaos_reaver', count: 2 }, { enemyId: 'portal_mite', count: 2 }] },
      { phase: 4, hpThreshold: 0.25, name: 'Infinite Warp', description: 'Blinks forward 30 units every 3s while maintaining +60% move speed.', enrageSpeedMultiplier: 1.6 }
    ]
  },

  // ==========================================
  // 3. ADDITIONAL BOSSES (10)
  // ==========================================
  drakthar: {
    id: 'drakthar',
    name: 'Drakthar the Storm Dragon',
    title: 'Sky Sovereign',
    category: 'additional_boss',
    icon: '🐉',
    elementalAffinity: 'air',
    maxHp: 35000,
    speed: 38,
    armor: 35,
    magicShield: 45,
    introDialogue: 'The skies belong to Drakthar! Your bastions will be crushed by lightning and hurricane winds!',
    musicTrack: 'boss_storm_dragon.mp3',
    lore: 'Ancient winged storm-bringer whose flight generates thunderheads. Legend says his breath ignited the first lighthouse of Eternia.',
    dropLoot: { silver: 3000, gems: 200, tokens: 400, relicId: 'storm_dragon_scale' },
    phases: [
      { phase: 1, hpThreshold: 1.0, name: 'Thunder Wings', description: 'Flies above ground barricades and ignores standard melee soldier engagements.' },
      { phase: 2, hpThreshold: 0.75, name: 'Lightning Surge', description: 'Strikes 3 towers with bolts of lightning, stunning them for 3s.', hazardType: 'chain_lightning' },
      { phase: 3, hpThreshold: 0.50, name: 'Tempest Brood', description: 'Summons 4 Storm Imps and 2 Storm Heralds.', summonCreeps: [{ enemyId: 'storm_imp', count: 4 }, { enemyId: 'storm_herald', count: 2 }] },
      { phase: 4, hpThreshold: 0.25, name: 'Hurricane Dive', description: 'Sped up by +60% with gale-force winds deflecting incoming arrows.', enrageSpeedMultiplier: 1.6 }
    ]
  },

  velmora: {
    id: 'velmora',
    name: 'Velmora the Soul Weaver',
    title: 'Spectral Empress',
    category: 'additional_boss',
    icon: '🕸️',
    elementalAffinity: 'shadow',
    maxHp: 33000,
    speed: 33,
    armor: 30,
    magicShield: 60,
    introDialogue: 'Your souls are delicate threads... and I weave a shroud for your whole kingdom!',
    musicTrack: 'boss_soul_weaver.mp3',
    lore: 'Spectral empress who spins tapestry from deceased souls to bind the living into eternal servitude.',
    dropLoot: { silver: 2900, gems: 190, tokens: 380, relicId: 'soul_spindle' },
    phases: [
      { phase: 1, hpThreshold: 1.0, name: 'Spirit Web', description: 'Slows projectile attacks passing near her by 35%.' },
      { phase: 2, hpThreshold: 0.75, name: 'Soul Siphon', description: 'Drains 5 lives from the castle directly if not broken within 8 seconds.', hazardType: 'soul_tether' },
      { phase: 3, hpThreshold: 0.50, name: 'Haunting Weft', description: 'Summons 2 Soul Collectors and 4 Grave Moths.', summonCreeps: [{ enemyId: 'soul_collector', count: 2 }, { enemyId: 'grave_moth', count: 4 }] },
      { phase: 4, hpThreshold: 0.25, name: 'Ethereal Flight', description: 'Becomes immune to physical damage and surges forward at +50% speed.', enrageSpeedMultiplier: 1.5 }
    ]
  },

  grondel: {
    id: 'grondel',
    name: 'Grondel the Mountain Breaker',
    title: 'Earth Giant',
    category: 'additional_boss',
    icon: '⛰️',
    elementalAffinity: 'earth',
    maxHp: 42000,
    speed: 26,
    armor: 60,
    magicShield: 25,
    introDialogue: 'Mountains break! Castles crumble! Grondel walks where he pleases!',
    musicTrack: 'boss_mountain_breaker.mp3',
    lore: 'A primordial mountain giant whose steps cause avalanches and whose granite fists splinter castle gates into dust.',
    dropLoot: { silver: 3100, gems: 210, tokens: 420, relicId: 'granite_fist' },
    phases: [
      { phase: 1, hpThreshold: 1.0, name: 'Granite Plating', description: 'Reduces all physical hits by 60% and completely resists knockback.' },
      { phase: 2, hpThreshold: 0.75, name: 'Avalanche Slam', description: 'Slams fists to cause falling rocks that temporarily block tower firing lines.', hazardType: 'falling_boulders' },
      { phase: 3, hpThreshold: 0.50, name: 'Stone Kin', description: 'Summons 2 Bone Crawlers and 2 Ironhide Behemoths.', summonCreeps: [{ enemyId: 'bone_crawler', count: 2 }, { enemyId: 'ironhide_behemoth', count: 2 }] },
      { phase: 4, hpThreshold: 0.25, name: 'Rampaging Giant', description: 'Charges forward with +70% movement speed and devastating footfalls.', enrageSpeedMultiplier: 1.7 }
    ]
  },

  xylar: {
    id: 'xylar',
    name: 'Xylar the Rift Emperor',
    title: 'Interdimensional Tyrant',
    category: 'additional_boss',
    icon: '🌌',
    elementalAffinity: 'arcane',
    maxHp: 37000,
    speed: 34,
    armor: 40,
    magicShield: 55,
    introDialogue: 'Ten thousand dimensions have fallen before my throne. Your realm will be no different.',
    musicTrack: 'boss_rift_emperor.mp3',
    lore: 'Interdimensional warlord conquering realities through cosmic tears and void legionaries.',
    dropLoot: { silver: 3200, gems: 220, tokens: 440, relicId: 'rift_crown' },
    phases: [
      { phase: 1, hpThreshold: 1.0, name: 'Rift Shield', description: 'Passively deflects 30% of ranged attacks into the ether.' },
      { phase: 2, hpThreshold: 0.75, name: 'Portal Surge', description: 'Opens mini-portals along the path, transporting lesser creeps forward.', hazardType: 'rift_surge' },
      { phase: 3, hpThreshold: 0.50, name: 'Dimensional Legion', description: 'Summons 2 Portal Mites and 2 Void Marksmen.', summonCreeps: [{ enemyId: 'portal_mite', count: 2 }, { enemyId: 'void_marksman', count: 2 }] },
      { phase: 4, hpThreshold: 0.25, name: 'Planar Overdrive', description: 'Teleports forward 100 units and charges at +60% speed.', enrageSpeedMultiplier: 1.6 }
    ]
  },

  arachnessa: {
    id: 'arachnessa',
    name: 'Queen Arachnessa',
    title: 'The Broodmother',
    category: 'additional_boss',
    icon: '🕷️',
    elementalAffinity: 'earth',
    maxHp: 31000,
    speed: 35,
    armor: 35,
    magicShield: 35,
    introDialogue: 'SSsss... my lovely children are so very hungry. Your soldiers will make fine cocoons!',
    musicTrack: 'boss_broodmother.mp3',
    lore: 'Giant arachnid matriarch residing in the deep subterranean chasm. Her silk entraps whole armies for her ravenous brood.',
    dropLoot: { silver: 2800, gems: 180, tokens: 360, relicId: 'spider_silk_cloak' },
    phases: [
      { phase: 1, hpThreshold: 1.0, name: 'Cocoon Webbing', description: 'Shoots webs at closest barracks, trapping soldiers inside cocoons.' },
      { phase: 2, hpThreshold: 0.75, name: 'Toxic Spray', description: 'Sprays virulent venom along the road, damaging hero units.', hazardType: 'toxic_pool' },
      { phase: 3, hpThreshold: 0.50, name: 'Egg Sack Hatch', description: 'Hatches 8 Cave Skitters and 2 Shardlings from pulsating egg sacks.', summonCreeps: [{ enemyId: 'cave_skitter', count: 8 }, { enemyId: 'shardling', count: 2 }] },
      { phase: 4, hpThreshold: 0.25, name: 'Skittering Frenzy', description: 'Scuttles wildly at +60% speed, dodging 30% of projectiles.', enrageSpeedMultiplier: 1.6 }
    ]
  },

  iron_cathedral: {
    id: 'iron_cathedral',
    name: 'The Iron Cathedral',
    title: 'Animated Fortress',
    category: 'additional_boss',
    icon: '🏰',
    elementalAffinity: 'earth',
    maxHp: 46000,
    speed: 24,
    armor: 65,
    magicShield: 30,
    introDialogue: 'GONG! GONG! The iron sanctuary marches forward to purify the unworthy!',
    musicTrack: 'boss_iron_cathedral.mp3',
    lore: 'A massive gothic fortress brought to unholy locomotion through steam engines and dark zealotry.',
    dropLoot: { silver: 3400, gems: 240, tokens: 480, relicId: 'iron_spire_bell' },
    phases: [
      { phase: 1, hpThreshold: 1.0, name: 'Sanctified Bulk', description: 'Fortress walls absorb 65% physical damage and cannot be moved.' },
      { phase: 2, hpThreshold: 0.75, name: 'Belfry Toll', description: 'Tolling bell sonic wave disorients heroes, silencing abilities for 5s.', hazardType: 'sonic_bell' },
      { phase: 3, hpThreshold: 0.50, name: 'Garrison Deploy', description: 'Spawns 4 Rust Soldiers and 2 Shield Beetles from internal barracks.', summonCreeps: [{ enemyId: 'rust_soldier', count: 4 }, { enemyId: 'shield_beetle', count: 2 }] },
      { phase: 4, hpThreshold: 0.25, name: 'Steam Juggernaut', description: 'Releases high-pressure boiler steam: speeds up by +50% and crushes barricades.', enrageSpeedMultiplier: 1.5 }
    ]
  },

  nethrion: {
    id: 'nethrion',
    name: 'Nethrion the Void Prophet',
    title: 'Oblivion Herald',
    category: 'additional_boss',
    icon: '🔮',
    elementalAffinity: 'shadow',
    maxHp: 34000,
    speed: 33,
    armor: 35,
    magicShield: 65,
    introDialogue: 'Hear the sacred whispers of the void... oblivion is not a curse, it is an awakening.',
    musicTrack: 'boss_void_prophet.mp3',
    lore: 'A mortal archmage who stared too long into the void abyss, returning as its high priest preaching absolute unmaking.',
    dropLoot: { silver: 3100, gems: 210, tokens: 420, relicId: 'prophet_scroll' },
    phases: [
      { phase: 1, hpThreshold: 1.0, name: 'Aura of Desolation', description: 'Absorbs 65% of incoming spell damage through dark void shielding.' },
      { phase: 2, hpThreshold: 0.75, name: 'Mind Flay', description: 'Curses player hero, lowering hero movement speed and attack speed by 50%.', hazardType: 'mind_curse' },
      { phase: 3, hpThreshold: 0.50, name: 'Void Heretics', description: 'Summons 2 Hexlings, 2 Void Wisps, and 1 Void Marksman.', summonCreeps: [{ enemyId: 'hexling', count: 2 }, { enemyId: 'void_wisp', count: 2 }, { enemyId: 'void_marksman', count: 1 }] },
      { phase: 4, hpThreshold: 0.25, name: 'Oblivion Surge', description: 'Gains 1200 shield and surges at +55% speed.', enrageSpeedMultiplier: 1.55 }
    ]
  },

  aurelith: {
    id: 'aurelith',
    name: 'Aurelith the Crystal Guardian',
    title: 'Prismatic Colossus',
    category: 'additional_boss',
    icon: '💎',
    elementalAffinity: 'arcane',
    maxHp: 40000,
    speed: 28,
    armor: 50,
    magicShield: 70,
    introDialogue: 'Intruders on the crystalline sanctum... your brittle bones shall be encased in diamond!',
    musicTrack: 'boss_crystal_guardian.mp3',
    lore: 'Ancient guardian carved from pure sapphire and diamond veins, charged with protecting the world primary arcane ley line.',
    dropLoot: { silver: 3300, gems: 230, tokens: 460, relicId: 'prismatic_diamond' },
    phases: [
      { phase: 1, hpThreshold: 1.0, name: 'Faceted Armor', description: 'Reflects 35% of all magic attacks and reduces physical hits by 50%.' },
      { phase: 2, hpThreshold: 0.75, name: 'Prismatic Beam', description: 'Fires a concentrated light beam that scorches a line along the track.', hazardType: 'prismatic_laser' },
      { phase: 3, hpThreshold: 0.50, name: 'Crystal Geodes', description: 'Summons 2 Crystal Juggernauts and 4 Crystal Bugs.', summonCreeps: [{ enemyId: 'crystal_juggernaut', count: 2 }, { enemyId: 'crystal_bug', count: 4 }] },
      { phase: 4, hpThreshold: 0.25, name: 'Resonant Overload', description: 'Pulses intense light, blinding towers and moving at +50% speed.', enrageSpeedMultiplier: 1.5 }
    ]
  },

  sand_king: {
    id: 'sand_king',
    name: 'The Eternal Sand King',
    title: 'Dune Monarch',
    category: 'additional_boss',
    icon: '🦂',
    elementalAffinity: 'earth',
    maxHp: 38000,
    speed: 34,
    armor: 45,
    magicShield: 35,
    introDialogue: 'The desert remembers every footprint. I shall bury your fortress beneath a thousand cubits of sand!',
    musicTrack: 'boss_sand_king.mp3',
    lore: 'Immortal Pharaoh buried beneath the Golden Dunes, commanding legions of sand golems and venomous scorpions.',
    dropLoot: { silver: 3200, gems: 220, tokens: 440, relicId: 'scarab_amulet' },
    phases: [
      { phase: 1, hpThreshold: 1.0, name: 'Dune Armor', description: 'Sand particles deflect 45% of incoming projectiles.' },
      { phase: 2, hpThreshold: 0.75, name: 'Whirlwind of Sand', description: 'Creates a roaring sandstorm, reducing tower attack range by 30%.', hazardType: 'sandstorm' },
      { phase: 3, hpThreshold: 0.50, name: 'Scarab Swarm', description: 'Summons 2 Sandstorm Brutes and 4 Sand Burrowers.', summonCreeps: [{ enemyId: 'sandstorm_brute', count: 2 }, { enemyId: 'sand_burrower', count: 4 }] },
      { phase: 4, hpThreshold: 0.25, name: 'Mirage Sprint', description: 'Creates mirages, gaining 40% evasion and +65% speed.', enrageSpeedMultiplier: 1.65 }
    ]
  },

  pale_astronomer: {
    id: 'pale_astronomer',
    name: 'The Pale Astronomer',
    title: 'Starfall Harbinger',
    category: 'additional_boss',
    icon: '🪐',
    elementalAffinity: 'arcane',
    maxHp: 36000,
    speed: 32,
    armor: 35,
    magicShield: 65,
    introDialogue: 'I charted the trajectory of your extinction three hundred years ago. It falls right on schedule.',
    musicTrack: 'boss_pale_astronomer.mp3',
    lore: 'A scholar of ancient cataclysms who deciphered the dark astrology predicting the eternal collapse of civilizations.',
    dropLoot: { silver: 3200, gems: 220, tokens: 440, relicId: 'celestial_astrolabe' },
    phases: [
      { phase: 1, hpThreshold: 1.0, name: 'Planetary Ward', description: 'Revolving orbs absorb 65% magic damage.' },
      { phase: 2, hpThreshold: 0.75, name: 'Meteor Fall', description: 'Pummels the path with falling stars, dealing heavy damage to defenders.', hazardType: 'falling_meteor' },
      { phase: 3, hpThreshold: 0.50, name: 'Comet Spirits', description: 'Summons 2 Lunar Sentinels and 4 Moon Rabbits.', summonCreeps: [{ enemyId: 'lunar_sentinel', count: 2 }, { enemyId: 'moon_rabbit', count: 4 }] },
      { phase: 4, hpThreshold: 0.25, name: 'Cosmic Eclipse', description: 'Blinds battlefield in an eclipse while charging with +60% velocity.', enrageSpeedMultiplier: 1.6 }
    ]
  }
};

// Merge Masterplan Expansion V Sovereign Collection Bosses (24 additional major bosses -> 54 total)
Object.assign(BOSS_ARCHIVE_DATA, EXPANSION_5_BOSSES);

import { EXPANSION7_BOSSES } from './expansion7Bosses';
// Merge Masterplan Expansion VII World Guardians (30 new bosses -> 84 major bosses total)
Object.assign(BOSS_ARCHIVE_DATA, EXPANSION7_BOSSES);

