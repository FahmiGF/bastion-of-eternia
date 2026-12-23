import { BossArchiveEntry, BossDifficultyModifier } from '../types/game';

// ==============================================================================
// MASTERPLAN EXPANSION V: THE SOVEREIGN COLLECTION (24 ADDITIONAL MAJOR BOSSES)
// Total 54 Major Bosses in Bastion of Eternia!
// ==============================================================================

export const EXPANSION_5_BOSSES: Record<string, BossArchiveEntry> = {
  boss_varkhaz: {
    id: 'boss_varkhaz',
    name: 'Varkhaz',
    title: 'Lord of the Molten Core',
    category: 'sovereign_boss',
    icon: '🌋',
    elementalAffinity: 'fire',
    maxHp: 48000,
    speed: 34,
    armor: 55,
    magicShield: 40,
    introDialogue: 'The bedrock of Eternia groans under my weight! All shall melt before Varkhaz!',
    musicTrack: 'boss_varkhaz_molten_core.mp3',
    lore: 'An ancient volcanic sovereign residing in the deepest magma chamber of the Obsidian Kingdom, capable of superheating the surrounding earth.',
    dropLoot: { silver: 4500, gems: 300, tokens: 500, relicId: 'obsidian_heart' },
    phases: [
      { phase: 1, hpThreshold: 1.0, name: 'Magma Shell', description: 'Surrounds himself with molten slag, reflecting 20% of incoming physical damage.' },
      { phase: 2, hpThreshold: 0.75, name: 'Tectonic Rift', description: 'Splits the ground beneath player towers, disabling 2 towers for 5 seconds.', hazardType: 'tectonic_rift' },
      { phase: 3, hpThreshold: 0.50, name: 'Slag Minions', description: 'Summons 4 Volcanic Magma Golems and 6 Ash Lurkers.', summonCreeps: [{ enemyId: 'obsidian_golem', count: 4 }, { enemyId: 'ash_lurker', count: 6 }] },
      { phase: 4, hpThreshold: 0.25, name: 'Volcanic Cataclysm', description: 'Enters superheated meltdown, gaining +65% move speed and leaving persistent lava firepaths.', enrageSpeedMultiplier: 1.65 }
    ]
  },

  boss_crystalheart_titan: {
    id: 'boss_crystalheart_titan',
    name: 'The Crystalheart Titan',
    title: 'Pinnacle of Crystalheim',
    category: 'sovereign_boss',
    icon: '💎',
    elementalAffinity: 'arcane',
    maxHp: 52000,
    speed: 28,
    armor: 65,
    magicShield: 60,
    introDialogue: 'Flawless. Unyielding. Your fragile kingdom will shatter upon our prism faces!',
    musicTrack: 'boss_crystalheart_titan.mp3',
    lore: 'A towering monolith of compressed lapis and pure quartz, acting as the living tuning fork for Crystalheim magical resonance.',
    dropLoot: { silver: 4800, gems: 320, tokens: 520, relicId: 'pure_prism_core' },
    phases: [
      { phase: 1, hpThreshold: 1.0, name: 'Prismatic Dispersion', description: 'Reflects spell projectiles toward random lanes, reducing incoming magic damage by 40%.' },
      { phase: 2, hpThreshold: 0.75, name: 'Resonant Blast', description: 'Emits a sonic pulse that silences all heroes and pauses cooldown recovery for 4s.', hazardType: 'resonant_pulse' },
      { phase: 3, hpThreshold: 0.50, name: 'Crystal Geode Spawns', description: 'Summons 3 Resonating Shardlings and 3 Crystalline Behemoths.', summonCreeps: [{ enemyId: 'crystal_shardling', count: 3 }, { enemyId: 'prism_behemoth', count: 3 }] },
      { phase: 4, hpThreshold: 0.25, name: 'Shatter Overdrive', description: 'Shatters into prismatic shards that reform at 80% speed boost with immunity to crowd control.', enrageSpeedMultiplier: 1.8 }
    ]
  },

  boss_nymara: {
    id: 'boss_nymara',
    name: 'Nymara',
    title: 'Queen of the Depths',
    category: 'sovereign_boss',
    icon: '🧜‍♀️',
    elementalAffinity: 'water',
    maxHp: 46000,
    speed: 36,
    armor: 42,
    magicShield: 55,
    introDialogue: 'Listen closely to the song of the abyss. It is the last melody your lungs will ever feel.',
    musicTrack: 'boss_nymara_depths.mp3',
    lore: 'The sovereign monarch of the Drowned Dominion, wielding abyssal tides and controlling tidal sea leviathans with siren resonance.',
    dropLoot: { silver: 4400, gems: 290, tokens: 480, relicId: 'abyssal_siren_conch' },
    phases: [
      { phase: 1, hpThreshold: 1.0, name: 'Abyssal Fog', description: 'Covers the battlefield in ocean mist, decreasing tower accuracy and range by 25%.' },
      { phase: 2, hpThreshold: 0.75, name: 'Crushing Geyser', description: 'Erupts pressurized ocean geysers, knocking back hero units and stunning them for 3s.', hazardType: 'ocean_geyser' },
      { phase: 3, hpThreshold: 0.50, name: 'Trench Brood', description: 'Summons 4 Deepwater Sirens and 2 Abyssal Anglers.', summonCreeps: [{ enemyId: 'deepwater_siren', count: 4 }, { enemyId: 'abyssal_angler', count: 2 }] },
      { phase: 4, hpThreshold: 0.25, name: 'Tidal Surging Frenzy', description: 'Rides a colossal tidal wave, gaining +70% speed and regenerating 200 HP per second.', enrageSpeedMultiplier: 1.7 }
    ]
  },

  boss_hollow_saint: {
    id: 'boss_hollow_saint',
    name: 'The Hollow Saint',
    title: 'Warden of the Forgotten Souls',
    category: 'sovereign_boss',
    icon: '📿',
    elementalAffinity: 'shadow',
    maxHp: 50000,
    speed: 30,
    armor: 48,
    magicShield: 58,
    introDialogue: 'Pray not for salvation, mortals. Even the heavens have forsaken this hollow ground.',
    musicTrack: 'boss_hollow_saint.mp3',
    lore: 'Once the highest pontiff of the Eternian Church, now an undying spectral wraith who judges the living by their mortal sins.',
    dropLoot: { silver: 4600, gems: 310, tokens: 500, relicId: 'hollow_rosary' },
    phases: [
      { phase: 1, hpThreshold: 1.0, name: 'Shroud of Martyrdom', description: 'Diverts 30% of incoming damage to phantom souls floating beside him.' },
      { phase: 2, hpThreshold: 0.75, name: 'Bell of Requiem', description: 'Tolls a phantom church bell that drains 25% player gold and slows towers.', hazardType: 'bell_requiem' },
      { phase: 3, hpThreshold: 0.50, name: 'Sanctified Revenants', description: 'Summons 5 Hollow Templars and 3 Ghost Inquisitors.', summonCreeps: [{ enemyId: 'hollow_templar', count: 5 }, { enemyId: 'ghost_inquisitor', count: 3 }] },
      { phase: 4, hpThreshold: 0.25, name: 'Ethereal Ascension', description: 'Becomes fully intangible, dodging 40% of all attacks and flying at +55% movement rate.', enrageSpeedMultiplier: 1.55 }
    ]
  },

  boss_mechanus_prime: {
    id: 'boss_mechanus_prime',
    name: 'Mechanus Prime',
    title: 'The Clockwork Sovereign',
    category: 'sovereign_boss',
    icon: '⚙️',
    elementalAffinity: 'arcane',
    maxHp: 58000,
    speed: 32,
    armor: 70,
    magicShield: 45,
    introDialogue: 'Biological inefficiency detected. Initiating systematic kingdom disassembly.',
    musicTrack: 'boss_mechanus_prime.mp3',
    lore: 'The supreme intelligence that governs The Mechanical Age, possessing modular hydraulic limbs and an overclocked clockwork processor.',
    dropLoot: { silver: 5200, gems: 350, tokens: 550, relicId: 'cog_of_eternity' },
    phases: [
      { phase: 1, hpThreshold: 1.0, name: 'Reinforced Brass Hull', description: 'Reduces all physical damage taken by 50% until plating is broken.' },
      { phase: 2, hpThreshold: 0.75, name: 'Steam Vent Expulsion', description: 'Releases scalding steam clouds that blind heroes and inflict heavy burn damage.', hazardType: 'scalding_steam' },
      { phase: 3, hpThreshold: 0.50, name: 'Automaton Reinforcements', description: 'Deploys 4 Steam Drones and 2 Brass Siege Engines.', summonCreeps: [{ enemyId: 'steam_drone', count: 4 }, { enemyId: 'brass_siege_engine', count: 2 }] },
      { phase: 4, hpThreshold: 0.25, name: 'Overclock Protocol Omega', description: 'Gears spin at redline velocity, firing rapid missile barrages and gaining +75% speed.', enrageSpeedMultiplier: 1.75 }
    ]
  },

  boss_aetherion: {
    id: 'boss_aetherion',
    name: 'Aetherion',
    title: 'Sovereign of the Stars',
    category: 'sovereign_boss',
    icon: '👑',
    elementalAffinity: 'holy',
    maxHp: 65000,
    speed: 35,
    armor: 55,
    magicShield: 70,
    introDialogue: 'I witnessed the birth of your sun. I shall now oversee its quiet extinguishing.',
    musicTrack: 'boss_aetherion_apex.mp3',
    lore: 'The supreme astral ruler presiding over Eternity Crown, commanding gravitational singularities and cosmic light rays.',
    dropLoot: { silver: 6000, gems: 450, tokens: 750, relicId: 'sovereign_stellar_crown' },
    phases: [
      { phase: 1, hpThreshold: 1.0, name: 'Stellar Radiance', description: 'Generates a solar aegis that absorbs the first 10,000 damage dealt to him.' },
      { phase: 2, hpThreshold: 0.75, name: 'Supernova Collapse', description: 'Calls down a dying star that explodes at the crossroads, stunning all nearby towers.', hazardType: 'supernova_collapse' },
      { phase: 3, hpThreshold: 0.50, name: 'Constellation Warriors', description: 'Manifests 4 Astral Phantoms and 2 Star Weavers.', summonCreeps: [{ enemyId: 'astral_phantom', count: 4 }, { enemyId: 'star_weaver', count: 2 }] },
      { phase: 4, hpThreshold: 0.25, name: 'Cosmic Convergence', description: 'Channels the primordial core of Eternia, unleashing devastating starlight lasers at +80% speed.', enrageSpeedMultiplier: 1.8 }
    ]
  },

  boss_ashen_colossus: {
    id: 'boss_ashen_colossus',
    name: 'The Ashen Colossus',
    title: 'Walking Caldera',
    category: 'sovereign_boss',
    icon: '🗿',
    elementalAffinity: 'fire',
    maxHp: 54000,
    speed: 26,
    armor: 62,
    magicShield: 35,
    introDialogue: 'Stone cracks! Mountains fall! The colossus walks once more!',
    musicTrack: 'boss_ashen_colossus.mp3',
    lore: 'A massive geological titan sculpted from petrified basalt and glowing magma rivers, guarding the Obsidian Pass.',
    dropLoot: { silver: 4200, gems: 280, tokens: 460, relicId: 'basalt_core' },
    phases: [
      { phase: 1, hpThreshold: 1.0, name: 'Seismic Stomp', description: 'Shakes the foundation of the map, knocking towers out of alignment for 2s.' },
      { phase: 2, hpThreshold: 0.75, name: 'Ash Storm', description: 'Sprouts smoke vents that blind range towers, halving range.', hazardType: 'ash_storm' },
      { phase: 3, hpThreshold: 0.50, name: 'Caldera Eruption', description: 'Summons 4 Magma Crawlers and 2 Fire Giants.', summonCreeps: [{ enemyId: 'magma_crawler', count: 4 }, { enemyId: 'fire_giant', count: 2 }] },
      { phase: 4, hpThreshold: 0.25, name: 'Molten Fury', description: 'Body catches open fire, increasing move speed by 50% and doubling slam frequency.', enrageSpeedMultiplier: 1.5 }
    ]
  },

  boss_shard_queen: {
    id: 'boss_shard_queen',
    name: 'Shard Queen Vespera',
    title: 'Mistress of the Prisms',
    category: 'sovereign_boss',
    icon: '👸',
    elementalAffinity: 'arcane',
    maxHp: 44000,
    speed: 38,
    armor: 38,
    magicShield: 68,
    introDialogue: 'Every facet reflects your demise! Gaze into perfection and weep!',
    musicTrack: 'boss_shard_queen.mp3',
    lore: 'Queen of the crystalline spires who weaves hard-light illusions and directs razor-sharp crystal shards at high velocity.',
    dropLoot: { silver: 4300, gems: 290, tokens: 470, relicId: 'prismatic_diadem' },
    phases: [
      { phase: 1, hpThreshold: 1.0, name: 'Prism Mirage', description: 'Creates 2 mirror images that soak attacks and mimic her spells.' },
      { phase: 2, hpThreshold: 0.75, name: 'Shard Barrage', description: 'Fires rapid crystal darts in a 360-degree radial spray.', hazardType: 'shard_barrage' },
      { phase: 3, hpThreshold: 0.50, name: 'Crystal Vanguard', description: 'Summons 3 Crystal Knights and 3 Shard Stalkers.', summonCreeps: [{ enemyId: 'crystal_knight', count: 3 }, { enemyId: 'shard_stalker', count: 3 }] },
      { phase: 4, hpThreshold: 0.25, name: 'Resonant Scream', description: 'Shatters the air with high-frequency acoustics, running +60% faster.', enrageSpeedMultiplier: 1.6 }
    ]
  },

  boss_abyssal_leviathan: {
    id: 'boss_abyssal_leviathan',
    name: 'The Abyssal Leviathan',
    title: 'Terror of the Deep Trench',
    category: 'sovereign_boss',
    icon: '🐋',
    elementalAffinity: 'water',
    maxHp: 62000,
    speed: 30,
    armor: 50,
    magicShield: 45,
    introDialogue: 'The black fathoms hunger... your dry kingdom will be swallowed whole!',
    musicTrack: 'boss_leviathan.mp3',
    lore: 'A serpentine sea titan from the deepest oceanic trench, capable of generating whirlpools and tidal surges.',
    dropLoot: { silver: 4900, gems: 330, tokens: 530, relicId: 'leviathan_scale' },
    phases: [
      { phase: 1, hpThreshold: 1.0, name: 'Submerged Plating', description: 'Reduces all ranged projectile damage by 35%.' },
      { phase: 2, hpThreshold: 0.75, name: 'Whirlpool Vortex', description: 'Pulls nearby player troops into a spinning vortex.', hazardType: 'whirlpool_vortex' },
      { phase: 3, hpThreshold: 0.50, name: 'Deepsea Swarm', description: 'Summons 6 Trench Eels and 2 Abyssal Crabs.', summonCreeps: [{ enemyId: 'trench_eel', count: 6 }, { enemyId: 'abyssal_crab', count: 2 }] },
      { phase: 4, hpThreshold: 0.25, name: 'Tidal Breach', description: 'Breaches with crushing momentum, moving +70% faster and slamming defenses.', enrageSpeedMultiplier: 1.7 }
    ]
  },

  boss_bellkeeper: {
    id: 'boss_bellkeeper',
    name: 'The Pale Bellkeeper',
    title: 'Herald of the Crypt',
    category: 'sovereign_boss',
    icon: '🔔',
    elementalAffinity: 'shadow',
    maxHp: 47000,
    speed: 33,
    armor: 45,
    magicShield: 55,
    introDialogue: 'Toll the bell once for the fallen... toll it twice for those who remain!',
    musicTrack: 'boss_bellkeeper.mp3',
    lore: 'The silent custodian who rings the massive catacomb bells to wake departed legions from their tombs.',
    dropLoot: { silver: 4500, gems: 300, tokens: 490, relicId: 'spectral_chime' },
    phases: [
      { phase: 1, hpThreshold: 1.0, name: 'Toll of Slumber', description: 'Rings a heavy bell that reduces all tower fire rates by 25%.' },
      { phase: 2, hpThreshold: 0.75, name: 'Phantom Echo', description: 'Leaves trailing phantom images that detonate on contact with defenders.', hazardType: 'phantom_echo' },
      { phase: 3, hpThreshold: 0.50, name: 'Catacomb Wake', description: 'Summons 4 Tomb Guardians and 4 Crypt Shades.', summonCreeps: [{ enemyId: 'tomb_guardian', count: 4 }, { enemyId: 'crypt_shade', count: 4 }] },
      { phase: 4, hpThreshold: 0.25, name: 'Death Knell', description: 'Rings the final death knell, gaining +65% movement speed and life leech.', enrageSpeedMultiplier: 1.65 }
    ]
  },

  boss_grand_automaton: {
    id: 'boss_grand_automaton',
    name: 'The Grand Automaton',
    title: 'Colossus of Iron & Steam',
    category: 'sovereign_boss',
    icon: '🤖',
    elementalAffinity: 'arcane',
    maxHp: 56000,
    speed: 29,
    armor: 68,
    magicShield: 40,
    introDialogue: 'Heavy hydraulic pressure at maximum. Commencing kinetic purge.',
    musicTrack: 'boss_grand_automaton.mp3',
    lore: 'A massive four-legged mechanical quadruped powered by twin boilers, engineered to demolish fortress walls.',
    dropLoot: { silver: 4700, gems: 310, tokens: 510, relicId: 'reinforced_piston' },
    phases: [
      { phase: 1, hpThreshold: 1.0, name: 'Armored Bulwark', description: 'Reflects 25% of projectile damage back at attacking towers.' },
      { phase: 2, hpThreshold: 0.75, name: 'Steam Overpressure', description: 'Vents boiling steam, burning all units in close proximity.', hazardType: 'steam_overpressure' },
      { phase: 3, hpThreshold: 0.50, name: 'Factory Deployment', description: 'Deploys 4 Clockwork Spiders and 2 Gear Sprinters.', summonCreeps: [{ enemyId: 'clockwork_spider', count: 4 }, { enemyId: 'gear_sprinter', count: 2 }] },
      { phase: 4, hpThreshold: 0.25, name: 'Boiler Rupture', description: 'Runs in overdrive with safety limiters removed, gaining +70% speed.', enrageSpeedMultiplier: 1.7 }
    ]
  },

  boss_seraph_eternity: {
    id: 'boss_seraph_eternity',
    name: 'Seraph of Eternity',
    title: 'Winged Arbiter of Destiny',
    category: 'sovereign_boss',
    icon: '🕊️',
    elementalAffinity: 'holy',
    maxHp: 60000,
    speed: 37,
    armor: 52,
    magicShield: 68,
    introDialogue: 'The scales of destiny are balanced. Your reign is weighed and found wanting.',
    musicTrack: 'boss_seraph_eternity.mp3',
    lore: 'A six-winged celestial angel wielding twin blades of solar fire, dispatched to execute the ultimate sovereign verdict.',
    dropLoot: { silver: 5500, gems: 380, tokens: 620, relicId: 'seraphic_feather' },
    phases: [
      { phase: 1, hpThreshold: 1.0, name: 'Aegis of Radiance', description: 'Absorbs 35% of all damage into a holy halo.' },
      { phase: 2, hpThreshold: 0.75, name: 'Solar Smite', description: 'Calls down divine pillars of light that incinerate lane sections.', hazardType: 'solar_smite' },
      { phase: 3, hpThreshold: 0.50, name: 'Celestial Legion', description: 'Summons 4 Solar Valkyries and 2 Dawn Paladins.', summonCreeps: [{ enemyId: 'solar_valkyrie', count: 4 }, { enemyId: 'dawn_paladin', count: 2 }] },
      { phase: 4, hpThreshold: 0.25, name: 'Divine Judgment', description: 'Wings ignite into white solar fire, gliding forward at +75% speed.', enrageSpeedMultiplier: 1.75 }
    ]
  },

  boss_molten_architect: {
    id: 'boss_molten_architect',
    name: 'The Molten Architect',
    title: 'Master of the Obsidian Forges',
    category: 'sovereign_boss',
    icon: '⚒️',
    elementalAffinity: 'fire',
    maxHp: 49000,
    speed: 31,
    armor: 58,
    magicShield: 42,
    introDialogue: 'I designed the walls that cage you. I will dismantle them piece by fiery piece!',
    musicTrack: 'boss_molten_architect.mp3',
    lore: 'The legendary creator who forged the underground Obsidian Kingdom, wielding a titanic incandescent warhammer.',
    dropLoot: { silver: 4400, gems: 290, tokens: 480, relicId: 'forge_master_anvil' },
    phases: [
      { phase: 1, hpThreshold: 1.0, name: 'Forge Anvil Shield', description: 'Creates a magnetic field that deflects metallic arrows and cannonballs.' },
      { phase: 2, hpThreshold: 0.75, name: 'Lava Conduit', description: 'Opens magma sluices along the path, burning marching defenses.', hazardType: 'lava_sluice' },
      { phase: 3, hpThreshold: 0.50, name: 'Forged Automata', description: 'Summons 3 Obsidian Golems and 3 Flame Sentinels.', summonCreeps: [{ enemyId: 'obsidian_golem', count: 3 }, { enemyId: 'flame_sentinel', count: 3 }] },
      { phase: 4, hpThreshold: 0.25, name: 'Hammer of Creation', description: 'Strikes the ground rapidly, sending shockwaves and sprinting +60% faster.', enrageSpeedMultiplier: 1.6 }
    ]
  },

  boss_prism_warden: {
    id: 'boss_prism_warden',
    name: 'The Prism Warden',
    title: 'Guardian of the Spire',
    category: 'sovereign_boss',
    icon: '🛡️',
    elementalAffinity: 'arcane',
    maxHp: 51000,
    speed: 33,
    armor: 54,
    magicShield: 62,
    introDialogue: 'None shall disturb the silence of Crystalheim. The warden stands sentinel!',
    musicTrack: 'boss_prism_warden.mp3',
    lore: 'An ancient animated sentinel of solid crystalline quartz guarding the royal sanctum of Crystalheim.',
    dropLoot: { silver: 4600, gems: 300, tokens: 500, relicId: 'warden_crystal_shield' },
    phases: [
      { phase: 1, hpThreshold: 1.0, name: 'Reflective Aegis', description: 'Grants 30% resistance against all magic and energy attacks.' },
      { phase: 2, hpThreshold: 0.75, name: 'Prismatic Laser', description: 'Fires a high-powered beam across the lane that melts physical towers.', hazardType: 'prismatic_laser' },
      { phase: 3, hpThreshold: 0.50, name: 'Spire Sentinels', description: 'Summons 4 Quartz Sentries and 2 Amethyst Wardens.', summonCreeps: [{ enemyId: 'quartz_sentry', count: 4 }, { enemyId: 'amethyst_warden', count: 2 }] },
      { phase: 4, hpThreshold: 0.25, name: 'Resonant Overload', description: 'Overcharges inner quartz battery, gaining +65% speed and invulnerability to slow.', enrageSpeedMultiplier: 1.65 }
    ]
  },

  boss_forgotten_admiral: {
    id: 'boss_forgotten_admiral',
    name: 'The Forgotten Admiral',
    title: 'Captain of the Ghost Fleet',
    category: 'sovereign_boss',
    icon: '⚓',
    elementalAffinity: 'water',
    maxHp: 47000,
    speed: 35,
    armor: 44,
    magicShield: 52,
    introDialogue: 'All hands on deck! The sea claims its tithe from the living!',
    musicTrack: 'boss_ghost_fleet.mp3',
    lore: 'An undying naval commander whose flagship sank during the great flood, now commanding the sunken ghost armada.',
    dropLoot: { silver: 4500, gems: 295, tokens: 490, relicId: 'cursed_ship_wheel' },
    phases: [
      { phase: 1, hpThreshold: 1.0, name: 'Spectral Mist Plating', description: 'Dodges 25% of ranged attacks through ghostly intangibility.' },
      { phase: 2, hpThreshold: 0.75, name: 'Ghost Ship Broadside', description: 'Calls a phantom galleon to fire broadside cannonades across the map.', hazardType: 'phantom_broadside' },
      { phase: 3, hpThreshold: 0.50, name: 'Drowned Crew', description: 'Summons 6 Drowned Sailors and 2 Skeletal Cannoneers.', summonCreeps: [{ enemyId: 'drowned_sailor', count: 6 }, { enemyId: 'skeletal_cannoneer', count: 2 }] },
      { phase: 4, hpThreshold: 0.25, name: 'Dying Tide Charge', description: 'Draws on the oceanic abyss, charging forward at +70% speed.', enrageSpeedMultiplier: 1.7 }
    ]
  },

  boss_pale_matriarch: {
    id: 'boss_pale_matriarch',
    name: 'The Pale Matriarch',
    title: 'Mother of the Crypts',
    category: 'sovereign_boss',
    icon: '🥀',
    elementalAffinity: 'shadow',
    maxHp: 48500,
    speed: 32,
    armor: 46,
    magicShield: 60,
    introDialogue: 'Rest your weary bones, children. Darkness is the only eternal truth.',
    musicTrack: 'boss_pale_matriarch.mp3',
    lore: 'The supreme abbess of the Hollow Sanctuary, preserving ancestral memory through deathless necromantic rituals.',
    dropLoot: { silver: 4650, gems: 310, tokens: 505, relicId: 'pale_matriarch_veil' },
    phases: [
      { phase: 1, hpThreshold: 1.0, name: 'Veil of Shadows', description: 'Obscures her presence, making towers target other enemies first.' },
      { phase: 2, hpThreshold: 0.75, name: 'Wail of the Crypts', description: 'A terrifying shriek that slows all hero movement and ability recovery.', hazardType: 'crypt_wail' },
      { phase: 3, hpThreshold: 0.50, name: 'Hollow Children', description: 'Summons 6 Spectral Wisps and 2 Bone Harvesters.', summonCreeps: [{ enemyId: 'spectral_wisp', count: 6 }, { enemyId: 'bone_harvester', count: 2 }] },
      { phase: 4, hpThreshold: 0.25, name: 'Soul Siphon', description: 'Heals whenever creeps are slain and accelerates by +60% velocity.', enrageSpeedMultiplier: 1.6 }
    ]
  },

  boss_chrono_omega: {
    id: 'boss_chrono_omega',
    name: 'Chrono-Engine Omega',
    title: 'The Temporal Regulator',
    category: 'sovereign_boss',
    icon: '⏳',
    elementalAffinity: 'chrono',
    maxHp: 55000,
    speed: 34,
    armor: 56,
    magicShield: 56,
    introDialogue: 'Time is a closed loop. In every iteration, you perish right here.',
    musicTrack: 'boss_chrono_omega.mp3',
    lore: 'A mysterious temporal locomotive powered by a shattered chronosphere, regulating timeline variances with deadly precision.',
    dropLoot: { silver: 5100, gems: 340, tokens: 540, relicId: 'chrono_hourglass' },
    phases: [
      { phase: 1, hpThreshold: 1.0, name: 'Temporal Flux', description: 'Periodically shifts backward along the track by 10% distance when hit.' },
      { phase: 2, hpThreshold: 0.75, name: 'Time Dilation', description: 'Slows all player projectiles and cooldowns by 50% for 6 seconds.', hazardType: 'time_dilation' },
      { phase: 3, hpThreshold: 0.50, name: 'Paradox Phantoms', description: 'Summons 4 Chrono Shades and 2 Timeline Glitches.', summonCreeps: [{ enemyId: 'chrono_shade', count: 4 }, { enemyId: 'timeline_glitch', count: 2 }] },
      { phase: 4, hpThreshold: 0.25, name: 'Paradox Acceleration', description: 'Warps through localized timeline fractures, moving +75% faster.', enrageSpeedMultiplier: 1.75 }
    ]
  },

  boss_astral_judge: {
    id: 'boss_astral_judge',
    name: 'The Astral Judge',
    title: 'Keeper of the Cosmic Balance',
    category: 'sovereign_boss',
    icon: '⚖️',
    elementalAffinity: 'holy',
    maxHp: 59000,
    speed: 33,
    armor: 50,
    magicShield: 65,
    introDialogue: 'The scales have tipped. Your kingdom must pay the cosmic debt.',
    musicTrack: 'boss_astral_judge.mp3',
    lore: 'A silent cosmic entity holding golden scales that measure the magical entropy generated by kingdoms across the realm.',
    dropLoot: { silver: 5300, gems: 360, tokens: 580, relicId: 'scales_of_eternity' },
    phases: [
      { phase: 1, hpThreshold: 1.0, name: 'Verdict: Retribution', description: 'Reflects 20% of all holy and arcane damage back to the caster.' },
      { phase: 2, hpThreshold: 0.75, name: 'Judicial Starlight', description: 'Fires vertical starlight spears that pin hero units in place.', hazardType: 'starlight_spear' },
      { phase: 3, hpThreshold: 0.50, name: 'Arbiters of Law', description: 'Summons 3 Celestial Justiciars and 3 Star Arbiters.', summonCreeps: [{ enemyId: 'celestial_justiciar', count: 3 }, { enemyId: 'star_arbiter', count: 3 }] },
      { phase: 4, hpThreshold: 0.25, name: 'Absolute Verdict', description: 'Channels starlight into an overwhelming aura, advancing +70% faster.', enrageSpeedMultiplier: 1.7 }
    ]
  },

  boss_ember_monarch: {
    id: 'boss_ember_monarch',
    name: 'The Ember Monarch',
    title: 'Ruler of the Blazing Hearth',
    category: 'sovereign_boss',
    icon: '🔥',
    elementalAffinity: 'fire',
    maxHp: 47500,
    speed: 36,
    armor: 48,
    magicShield: 46,
    introDialogue: 'From a single spark, empires fall! Witness the supreme inferno!',
    musicTrack: 'boss_ember_monarch.mp3',
    lore: 'An ancient phoenix sovereign who burns continuously and rises rejuvenated from piles of volcanic embers.',
    dropLoot: { silver: 4500, gems: 300, tokens: 490, relicId: 'phoenix_ember_heart' },
    phases: [
      { phase: 1, hpThreshold: 1.0, name: 'Ember Shroud', description: 'Burns nearby melee units with an intense fire aura.' },
      { phase: 2, hpThreshold: 0.75, name: 'Inferno Wave', description: 'Launches a ring of fire outwards, igniting heroes and grass.', hazardType: 'inferno_wave' },
      { phase: 3, hpThreshold: 0.50, name: 'Phoenix Fledglings', description: 'Summons 4 Emberlings and 2 Fire Birds.', summonCreeps: [{ enemyId: 'emberling', count: 4 }, { enemyId: 'fire_bird', count: 2 }] },
      { phase: 4, hpThreshold: 0.25, name: 'Rebirth Flame', description: 'Revives with a 15% HP shield and +65% speed boost.', enrageSpeedMultiplier: 1.65 }
    ]
  },

  boss_crystal_devourer: {
    id: 'boss_crystal_devourer',
    name: 'The Crystal Devourer',
    title: 'Bane of the Prismatic Mines',
    category: 'sovereign_boss',
    icon: '🐛',
    elementalAffinity: 'earth',
    maxHp: 53000,
    speed: 31,
    armor: 64,
    magicShield: 50,
    introDialogue: 'Crunch... crunch... more gemstones for my chitin carapace!',
    musicTrack: 'boss_crystal_devourer.mp3',
    lore: 'A gargantuan segmented worm that burrowed beneath Crystalheim, consuming raw arcane geodes to fortify its crystal carapace.',
    dropLoot: { silver: 4700, gems: 320, tokens: 510, relicId: 'devourer_mandible' },
    phases: [
      { phase: 1, hpThreshold: 1.0, name: 'Crystal Carapace', description: 'Reduces all physical damage by 45%.' },
      { phase: 2, hpThreshold: 0.75, name: 'Subterranean Burrow', description: 'Burrows beneath the earth, surfacing further along the track.', hazardType: 'earth_burrow' },
      { phase: 3, hpThreshold: 0.50, name: 'Brood Hatchlings', description: 'Spawns 6 Crystal Grubs and 2 Gem Burrowers.', summonCreeps: [{ enemyId: 'crystal_grub', count: 6 }, { enemyId: 'gem_burrower', count: 2 }] },
      { phase: 4, hpThreshold: 0.25, name: 'Frenzied Burrower', description: 'Thrashes furiously above ground, gaining +60% move speed.', enrageSpeedMultiplier: 1.6 }
    ]
  },

  boss_abyssal_oracle: {
    id: 'boss_abyssal_oracle',
    name: 'The Abyssal Oracle',
    title: 'Seer of the Sunken Past',
    category: 'sovereign_boss',
    icon: '🔮',
    elementalAffinity: 'water',
    maxHp: 46000,
    speed: 34,
    armor: 40,
    magicShield: 62,
    introDialogue: 'The black tide remembers everything. It remembers when this land was nothing but ocean.',
    musicTrack: 'boss_abyssal_oracle.mp3',
    lore: 'A four-eyed deepsea oracle floating within an orb of pressurized abyssal saltwater, forecasting enemy actions.',
    dropLoot: { silver: 4500, gems: 310, tokens: 500, relicId: 'oracle_water_orb' },
    phases: [
      { phase: 1, hpThreshold: 1.0, name: 'Precognitive Sight', description: 'Grants 30% evasion against all single-target attacks.' },
      { phase: 2, hpThreshold: 0.75, name: 'Tide of Prophecy', description: 'Inverts player buffs, temporarily converting haste to slow.', hazardType: 'tide_prophecy' },
      { phase: 3, hpThreshold: 0.50, name: 'Abyssal Seers', description: 'Summons 4 Deep Diviners and 2 Coral Guardians.', summonCreeps: [{ enemyId: 'deep_diviner', count: 4 }, { enemyId: 'coral_guardian', count: 2 }] },
      { phase: 4, hpThreshold: 0.25, name: 'Deluge of Truth', description: 'Releases a drowning flood, speeding forward at +65% velocity.', enrageSpeedMultiplier: 1.65 }
    ]
  },

  boss_nameless_choir: {
    id: 'boss_nameless_choir',
    name: 'The Nameless Choir',
    title: 'Voice of the Lost Sanctuary',
    category: 'sovereign_boss',
    icon: '👥',
    elementalAffinity: 'shadow',
    maxHp: 49000,
    speed: 32,
    armor: 44,
    magicShield: 64,
    introDialogue: 'We are many. We are one. In our chorus, your identity will dissolve.',
    musicTrack: 'boss_nameless_choir.mp3',
    lore: 'A collective hive-mind of ancient priestly spirits merging their voices into a devastating psychic harmonium.',
    dropLoot: { silver: 4800, gems: 330, tokens: 520, relicId: 'spectral_hymnal' },
    phases: [
      { phase: 1, hpThreshold: 1.0, name: 'Dissonant Polyphony', description: 'Reduces the damage of multi-hit attacks by 40%.' },
      { phase: 2, hpThreshold: 0.75, name: 'Cacophony', description: 'Emits a shrieking psychic blast that silences hero abilities.', hazardType: 'cacophony' },
      { phase: 3, hpThreshold: 0.50, name: 'Choir Manifestations', description: 'Summons 5 Ghostly Choristers and 2 Silent Monks.', summonCreeps: [{ enemyId: 'ghost_chorister', count: 5 }, { enemyId: 'silent_monk', count: 2 }] },
      { phase: 4, hpThreshold: 0.25, name: 'Crescendo of the Void', description: 'Reaches a terrifying harmonic crescendo, speeding forward at +70% speed.', enrageSpeedMultiplier: 1.7 }
    ]
  },

  boss_eternal_machine: {
    id: 'boss_eternal_machine',
    name: 'The Eternal Machine',
    title: 'Heart of the Brass Citadel',
    category: 'sovereign_boss',
    icon: '⚙️',
    elementalAffinity: 'arcane',
    maxHp: 61000,
    speed: 28,
    armor: 72,
    magicShield: 48,
    introDialogue: 'Perpetual motion achieved. Entropy is eliminated. Your extinction is calculated.',
    musicTrack: 'boss_eternal_machine.mp3',
    lore: 'The central thermodynamic powerhouse of the Mechanical Age, maintaining infinite energy through brass gyroscopes.',
    dropLoot: { silver: 5400, gems: 370, tokens: 600, relicId: 'perpetual_gyroscope' },
    phases: [
      { phase: 1, hpThreshold: 1.0, name: 'Indestructible Frame', description: 'Takes 50% less damage from physical and explosion sources.' },
      { phase: 2, hpThreshold: 0.75, name: 'Kinetic Discharge', description: 'Fires brass cogwheels along the road that damage all towers.', hazardType: 'kinetic_discharge' },
      { phase: 3, hpThreshold: 0.50, name: 'Repair Drones', description: 'Summons 4 Nanite Repairers and 2 Brass Bulwarks.', summonCreeps: [{ enemyId: 'nanite_repairer', count: 4 }, { enemyId: 'brass_bulwark', count: 2 }] },
      { phase: 4, hpThreshold: 0.25, name: 'Perpetual Drive', description: 'Gears engage in hyper-velocity mode, moving +75% faster and crushing barriers.', enrageSpeedMultiplier: 1.75 }
    ]
  },

  boss_first_sovereign: {
    id: 'boss_first_sovereign',
    name: 'The First Sovereign',
    title: 'Architect of Bastion & Realm',
    category: 'sovereign_boss',
    icon: '👑',
    elementalAffinity: 'holy',
    maxHp: 75000,
    speed: 36,
    armor: 60,
    magicShield: 75,
    introDialogue: 'Before this kingdom had stone or water, I dreamed it into being. Now, I awake.',
    musicTrack: 'boss_first_sovereign_final.mp3',
    lore: 'The primordial founding sovereign who established the eternal balance of the realm, wielding the absolute authority of the cosmos.',
    dropLoot: { silver: 8000, gems: 600, tokens: 1000, relicId: 'sovereigns_origin_seal' },
    phases: [
      { phase: 1, hpThreshold: 1.0, name: 'Genesis Authority', description: 'Surrounded by 4 elemental sigils, gaining 35% global damage reduction.' },
      { phase: 2, hpThreshold: 0.75, name: 'Sovereign Command', description: 'Transforms player basic towers into hostile stone obstacles for 5 seconds.', hazardType: 'sovereign_command' },
      { phase: 3, hpThreshold: 0.50, name: 'The Sovereign Vanguard', description: 'Summons 2 Sovereign Champions and 2 Astral Archons.', summonCreeps: [{ enemyId: 'sovereign_champion', count: 2 }, { enemyId: 'astral_archon', count: 2 }] },
      { phase: 4, hpThreshold: 0.25, name: 'Eternity Unleashed', description: 'Unleashes the pure unfragmented essence of creation, rushing the fortress at +85% speed with unstoppable fury.', enrageSpeedMultiplier: 1.85 }
    ]
  }
};

// ==============================================================================
// 4 DIFFICULTY MODIFIERS FOR ALL MAJOR BOSSES
// ==============================================================================

export const BOSS_DIFFICULTY_MODIFIERS: Record<string, BossDifficultyModifier> = {
  normal: {
    difficulty: 'normal',
    name: 'Normal Difficulty',
    healthMultiplier: 1.0,
    damageMultiplier: 1.0,
    speedMultiplier: 1.0,
    rewardMultiplier: 1.0,
    extraAffixes: ['Standard Sovereign Encounter']
  },
  veteran: {
    difficulty: 'veteran',
    name: 'Veteran Challenge',
    healthMultiplier: 1.8,
    damageMultiplier: 1.3,
    speedMultiplier: 1.1,
    rewardMultiplier: 1.6,
    extraAffixes: ['Armor Plating (+20 Armor)', 'Swift March (+10% Speed)']
  },
  nightmare: {
    difficulty: 'nightmare',
    name: 'Nightmare Trial',
    healthMultiplier: 3.2,
    damageMultiplier: 1.8,
    speedMultiplier: 1.25,
    rewardMultiplier: 2.5,
    extraAffixes: ['Spell Shield (+25 Magic Shield)', 'Enrage Rush (+25% Speed on Low HP)', 'Void Thorns (15% Damage Reflection)']
  },
  eternal: {
    difficulty: 'eternal',
    name: 'Eternal Sovereign Apex',
    healthMultiplier: 5.5,
    damageMultiplier: 2.5,
    speedMultiplier: 1.4,
    rewardMultiplier: 4.0,
    extraAffixes: ['Sovereign Shield (Absorbs 25k DMG)', 'Death Wave (Explodes on phase transition)', 'Apex Fury (+40% Speed)', 'Unstoppable (Immune to Freeze/Stun)']
  }
};
