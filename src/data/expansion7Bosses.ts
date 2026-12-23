/**
 * BASTION OF ETERNIA — MASTERPLAN EXPANSION VII
 * 30 World Guardians (3 Major Bosses for each of the 10 New Worlds)
 * Complete with Authoritative Multi-Phase State Machines and Reward Protection
 * Total Major Bosses across Bastion of Eternia: 84!
 */

import { BossArchiveEntry } from '../types/game';

export const EXPANSION7_BOSSES: Record<string, BossArchiveEntry> = {
  // ============================================================================
  // WORLD 29: THE CRIMSON FRONTIER (3 Bosses)
  // ============================================================================
  warbound_sentinel: {
    id: 'warbound_sentinel',
    name: 'Warbound Sentinel',
    title: 'Automaton of the Blood Redoubt',
    category: 'world_boss',
    icon: '🤖',
    elementalAffinity: 'physical',
    maxHp: 65000,
    speed: 30,
    armor: 60,
    magicShield: 35,
    introDialogue: 'Trench perimeter breached. Target acquisition locked. Deploying siege protocol.',
    musicTrack: 'boss_crimson_war.mp3',
    lore: 'An ancient siege guardian left active inside the crimson trenches, executing its original defense protocols indefinitely.',
    dropLoot: { silver: 4500, gems: 250, tokens: 500, relicId: 'trench_iron_core' },
    phases: [
      { phase: 1, hpThreshold: 1.0, name: 'Shield Protocol', description: 'Deploys an impenetrable frontline tower shield absorbing 50% physical damage.' },
      { phase: 2, hpThreshold: 0.75, name: 'Trench Artillery', description: 'Fires bunker-buster mortar rounds that scorch a 150px circle for 6s.', hazardType: 'shrapnel_burst' },
      { phase: 3, hpThreshold: 0.50, name: 'Canister Volley', description: 'Launches shrapnel canisters across the track, stunning player bastions for 3s.', hazardType: 'shrapnel_burst' },
      { phase: 4, hpThreshold: 0.25, name: 'Berserk Overdrive', description: 'Ejects coolant, boosting move speed by 70% and ignoring armor-piercing strikes.', enrageSpeedMultiplier: 1.7 }
    ]
  },
  bloodstone_colossus: {
    id: 'bloodstone_colossus',
    name: 'Bloodstone Colossus',
    title: 'Monolith of the Fallen',
    category: 'world_boss',
    icon: '🗿',
    elementalAffinity: 'chaos',
    maxHp: 85000,
    speed: 26,
    armor: 70,
    magicShield: 40,
    introDialogue: 'The blood of a thousand battles flows through this stone. You shall be ground to dust!',
    musicTrack: 'boss_crimson_war.mp3',
    lore: 'Formed from crimson limestone soaked in centuries of war magic, radiating an aura of undying fury.',
    dropLoot: { silver: 6000, gems: 320, tokens: 650, relicId: 'bloodstone_heart' },
    phases: [
      { phase: 1, hpThreshold: 1.0, name: 'Granite Armor', description: 'Unbreakable stone plates shedding status effects after 1s.' },
      { phase: 2, hpThreshold: 0.75, name: 'Monolith Siphon', description: 'Drains 15% attack speed from all towers within 200px.' },
      { phase: 3, hpThreshold: 0.50, name: 'Crimson Quake', description: 'Ground smash fracturing nearby terrain, halting allied reload times.' },
      { phase: 4, hpThreshold: 0.25, name: 'Blood Enrage', description: 'Gains 100% life-steal on nearby player barricades and doubles attack damage.', enrageSpeedMultiplier: 1.6 }
    ]
  },
  general_varkor: {
    id: 'general_varkor',
    name: 'General Varkor',
    title: 'Warlord of the Crimson Horde',
    category: 'world_boss',
    icon: '👹',
    elementalAffinity: 'fire',
    maxHp: 120000,
    speed: 34,
    armor: 65,
    magicShield: 50,
    introDialogue: 'My legions conquered three empires. Your meager towers will burn to ash before sundown!',
    musicTrack: 'boss_warlord_apex.mp3',
    lore: 'The supreme military commander who turned the frontier into an ocean of blood. His halberd burns with inextinguishable netherfire.',
    dropLoot: { silver: 10000, gems: 500, tokens: 1000, relicId: 'varkors_halberd' },
    phases: [
      { phase: 1, hpThreshold: 1.0, name: 'Legion Formation', description: 'Marches behind a phalanx of shielded elite guards.' },
      { phase: 2, hpThreshold: 0.75, name: 'Artillery Barrage', description: 'Calls off-map trebuchet barrages targeting high-value player towers.' },
      { phase: 3, hpThreshold: 0.50, name: 'War Cry of the Horde', description: 'Inspires all marching creeps, granting them +40% speed and 30% damage resistance.' },
      { phase: 4, hpThreshold: 0.25, name: 'Last Stand of the Warlord', description: 'Halberd erupts in netherfire, gaining 2.0x movement speed and cleaving defense lines.', enrageSpeedMultiplier: 2.0 }
    ]
  },

  // ============================================================================
  // WORLD 30: THE MOONLIT KINGDOM (3 Bosses)
  // ============================================================================
  lunar_stalker: {
    id: 'lunar_stalker',
    name: 'Lunar Stalker',
    title: 'Shadow of the Crescent Moon',
    category: 'world_boss',
    icon: '🐺',
    elementalAffinity: 'shadow',
    maxHp: 70000,
    speed: 42,
    armor: 45,
    magicShield: 60,
    introDialogue: 'You cannot strike what the moonlight conceals...',
    musicTrack: 'boss_moonlit_hymn.mp3',
    lore: 'A spectral predatory beast that leaps through moonlight reflections, striking from invisible vectors.',
    dropLoot: { silver: 4800, gems: 260, tokens: 520, relicId: 'lunar_fang' },
    phases: [
      { phase: 1, hpThreshold: 1.0, name: 'Moonlit Stealth', description: 'Becomes invisible between attacks, requiring detection towers.' },
      { phase: 2, hpThreshold: 0.75, name: 'Shadow Mirror', description: 'Spawns 2 decoy shadows that absorb single-target tower projectiles.' },
      { phase: 3, hpThreshold: 0.50, name: 'Phantom Pounce', description: 'Leaps 200px forward along track, bypassing close-range bastions.' },
      { phase: 4, hpThreshold: 0.25, name: 'Lunar Eclipse Frenzy', description: 'Multiplies into 3 illusory copies, each dealing damage.', enrageSpeedMultiplier: 1.6 }
    ]
  },
  silver_moon_guardian: {
    id: 'silver_moon_guardian',
    name: 'Silver Moon Guardian',
    title: 'Sentinel of the Selunite Spires',
    category: 'world_boss',
    icon: '🌙',
    elementalAffinity: 'holy',
    maxHp: 95000,
    speed: 28,
    armor: 75,
    magicShield: 70,
    introDialogue: 'None may tread the sacred moonlit halls without the Queen\'s blessing.',
    musicTrack: 'boss_moonlit_hymn.mp3',
    lore: 'Carved from silver ore mined from meteorites, sworn to defend the moon gates for eternity.',
    dropLoot: { silver: 6500, gems: 350, tokens: 700, relicId: 'silver_aegis' },
    phases: [
      { phase: 1, hpThreshold: 1.0, name: 'Silver Radiance', description: 'Reflects 30% of incoming magic projectiles back at attacking towers.' },
      { phase: 2, hpThreshold: 0.75, name: 'Gravity Wells', description: 'Distorts local gravity, pulling player projectiles off course.' },
      { phase: 3, hpThreshold: 0.50, name: 'Crescent Judgement', description: 'Channels solar eclipse rays in a wide forward cone.' },
      { phase: 4, hpThreshold: 0.25, name: 'Supernova Core', description: 'Detonates silver energy pulse, granting CC immunity and +65% speed.', enrageSpeedMultiplier: 1.65 }
    ]
  },
  queen_selunara: {
    id: 'queen_selunara',
    name: 'Queen Selunara',
    title: 'The Moon Sovereign',
    category: 'world_boss',
    icon: '👑',
    elementalAffinity: 'arcane',
    maxHp: 135000,
    speed: 32,
    armor: 55,
    magicShield: 85,
    introDialogue: 'The moon watches, the moon judges, and the moon shall bury your kingdom in cold starlight.',
    musicTrack: 'boss_selunara_apex.mp3',
    lore: 'Eternal monarch of the night skies whose silver sceptre controls the tides and dreams of mortals.',
    dropLoot: { silver: 11000, gems: 550, tokens: 1100, relicId: 'crown_of_selunara' },
    phases: [
      { phase: 1, hpThreshold: 1.0, name: 'Lunar Shielding', description: 'Protected by revolving lunar spheres absorbing all status debuffs.' },
      { phase: 2, hpThreshold: 0.75, name: 'Slumbering Mist', description: 'Sends nearby towers to sleep for 4 seconds with tranquilizer pollen.' },
      { phase: 3, hpThreshold: 0.50, name: 'Astral Tidal Surge', description: 'Floods lane with moon tides that reverse player projectile direction.' },
      { phase: 4, hpThreshold: 0.25, name: 'Full Moon Cataclysm', description: 'Calls a falling moon fragment, dealing catastrophic field damage.', enrageSpeedMultiplier: 1.8 }
    ]
  },

  // ============================================================================
  // WORLD 31: THE FORGOTTEN DEPTHS (3 Bosses)
  // ============================================================================
  abyssal_maw: {
    id: 'abyssal_maw',
    name: 'Abyssal Maw',
    title: 'Terror of the Mariana Trench',
    category: 'world_boss',
    icon: '🦈',
    elementalAffinity: 'water',
    maxHp: 75000,
    speed: 38,
    armor: 50,
    magicShield: 55,
    introDialogue: 'Gurgling guttural roar echoing from the deep underwater chasm...',
    musicTrack: 'boss_abyssal_depths.mp3',
    lore: 'A prehistoric sea leviathan with jaws capable of shearing iron dreadnoughts in half.',
    dropLoot: { silver: 5000, gems: 280, tokens: 550, relicId: 'abyssal_tooth' },
    phases: [
      { phase: 1, hpThreshold: 1.0, name: 'Deep Submersion', description: 'Swims beneath the water track, avoiding non-piercing attacks.' },
      { phase: 2, hpThreshold: 0.75, name: 'Whirlpool Vortex', description: 'Summons a whirlpool slowing nearby towers by 50%.' },
      { phase: 3, hpThreshold: 0.50, name: 'Breaching Chomp', description: 'Breaches water surface, destroying obstacles in a 100px radius.' },
      { phase: 4, hpThreshold: 0.25, name: 'Blood Frenzy', description: 'Gains 80% attack speed and charges forward.', enrageSpeedMultiplier: 1.8 }
    ]
  },
  drowned_leviathan: {
    id: 'drowned_leviathan',
    name: 'Drowned Leviathan',
    title: 'Behemoth of Sunken Fleets',
    category: 'world_boss',
    icon: '🐙',
    elementalAffinity: 'water',
    maxHp: 105000,
    speed: 26,
    armor: 70,
    magicShield: 65,
    introDialogue: 'Down into the crushing black where light never penetrates!',
    musicTrack: 'boss_abyssal_depths.mp3',
    lore: 'A kraken encrusted with sunken ship hulls and rusted cannons, dragging civilizations into the dark abyss.',
    dropLoot: { silver: 7000, gems: 380, tokens: 750, relicId: 'kraken_ship_anchor' },
    phases: [
      { phase: 1, hpThreshold: 1.0, name: 'Tentacle Barricade', description: 'Spawns 4 grasping tentacles that intercept projectile volleys.' },
      { phase: 2, hpThreshold: 0.75, name: 'Hydro-Jet Blast', description: 'Fires high-pressure hydrothermal vents pushing creeps forward.' },
      { phase: 3, hpThreshold: 0.50, name: 'Sunken Hull Battery', description: 'Cannon ports fire ghost ship salvoes across player towers.' },
      { phase: 4, hpThreshold: 0.25, name: 'Crushing Maelstrom', description: 'Creates a massive whirlpool pulling all player summons to their doom.', enrageSpeedMultiplier: 1.7 }
    ]
  },
  emperor_thalassor: {
    id: 'emperor_thalassor',
    name: 'Emperor Thalassor',
    title: 'Sovereign of the Seven Seas',
    category: 'world_boss',
    icon: '🔱',
    elementalAffinity: 'water',
    maxHp: 150000,
    speed: 30,
    armor: 65,
    magicShield: 80,
    introDialogue: 'The surface world was always a temporary illusion. Return to the primeval tide!',
    musicTrack: 'boss_thalassor_apex.mp3',
    lore: 'Ancient merfolk emperor wielding the Trident of the Abyss, commanding sea creatures and tidal waves.',
    dropLoot: { silver: 12500, gems: 600, tokens: 1200, relicId: 'abyssal_trident' },
    phases: [
      { phase: 1, hpThreshold: 1.0, name: 'Water Aegis', description: 'Shielded by a roaring water vortex that deflects 40% damage.' },
      { phase: 2, hpThreshold: 0.75, name: 'Tidal Wave Tsunami', description: 'Washes lane in water currents, disorienting all ground towers for 5s.' },
      { phase: 3, hpThreshold: 0.50, name: 'Abyssal Guard Call', description: 'Summons elite sirens and trench guardians to form defensive walls.' },
      { phase: 4, hpThreshold: 0.25, name: 'Wrath of the Ocean King', description: 'Trident pulses true water damage, striking all heroes simultaneously.', enrageSpeedMultiplier: 1.9 }
    ]
  },

  // ============================================================================
  // WORLD 32: THE SHATTERED HEAVENS (3 Bosses)
  // ============================================================================
  skybreaker: {
    id: 'skybreaker',
    name: 'Skybreaker',
    title: 'Gargoyle of the Cloud Peaks',
    category: 'world_boss',
    icon: '🦅',
    elementalAffinity: 'lightning',
    maxHp: 80000,
    speed: 40,
    armor: 55,
    magicShield: 60,
    introDialogue: 'The sky belongs to those with wings. Fall into the endless void!',
    musicTrack: 'boss_shattered_heavens.mp3',
    lore: 'An ancient winged beast soaring through fractured sky islands, swooping down with supersonic speed.',
    dropLoot: { silver: 5500, gems: 300, tokens: 600, relicId: 'skybreaker_quill' },
    phases: [
      { phase: 1, hpThreshold: 1.0, name: 'Aerial Strafing', description: 'Flying unit immune to ground melee attacks and traps.' },
      { phase: 2, hpThreshold: 0.75, name: 'Gale Shockwave', description: 'Flaps colossal wings, creating crosswinds that slow allied projectile speeds.' },
      { phase: 3, hpThreshold: 0.50, name: 'Cloudburst Cloak', description: 'Conceals self and surrounding airborne creeps in dense storm clouds.' },
      { phase: 4, hpThreshold: 0.25, name: 'Dive-Bomb Impact', description: 'Dives directly onto the track, creating an electric earthquake.', enrageSpeedMultiplier: 1.7 }
    ]
  },
  fallen_seraph: {
    id: 'fallen_seraph',
    name: 'Fallen Seraph',
    title: 'Corrupted Archon of the Firmament',
    category: 'world_boss',
    icon: '🪽',
    elementalAffinity: 'chaos',
    maxHp: 110000,
    speed: 32,
    armor: 65,
    magicShield: 75,
    introDialogue: 'Heaven was too small for our ambitions. We broke the sky, and now we break you.',
    musicTrack: 'boss_shattered_heavens.mp3',
    lore: 'A celestial angel banished during the War of Sovereigns whose wings now burn with violet dark matter.',
    dropLoot: { silver: 7500, gems: 400, tokens: 800, relicId: 'fallen_seraph_feather' },
    phases: [
      { phase: 1, hpThreshold: 1.0, name: 'Dual Radiance', description: 'Alternates between holy shielding and void projectile bursts.' },
      { phase: 2, hpThreshold: 0.75, name: 'Judgement Swords', description: 'Calls down swords of dark starlight pinning heroes.' },
      { phase: 3, hpThreshold: 0.50, name: 'Firmament Collapse', description: 'Shatters surrounding floating bridges, restricting hero movement.' },
      { phase: 4, hpThreshold: 0.25, name: 'Dark Halo Overdrive', description: 'Unlocks forbidden seraph wings, moving with 1.8x speed and emitting continuous void bursts.', enrageSpeedMultiplier: 1.8 }
    ]
  },
  aetherion_prime: {
    id: 'aetherion_prime',
    name: 'Aetherion Prime',
    title: 'Lord of the Shattered Sky',
    category: 'world_boss',
    icon: '✨',
    elementalAffinity: 'arcane',
    maxHp: 165000,
    speed: 32,
    armor: 70,
    magicShield: 90,
    introDialogue: 'I am the architect of the celestial spheres. Bow before the eternal zenith!',
    musicTrack: 'boss_aetherion_apex.mp3',
    lore: 'The supreme celestial entity that held the clouds aloft before the great celestial fracturing.',
    dropLoot: { silver: 13500, gems: 650, tokens: 1300, relicId: 'aetherion_core_shard' },
    phases: [
      { phase: 1, hpThreshold: 1.0, name: 'Celestial Sphere', description: 'Impenetrable cosmic bubble deflecting the first 20,000 damage.' },
      { phase: 2, hpThreshold: 0.75, name: 'Gravity Inversion', description: 'Inverts gravity, lifting all ground units and confusing creep targeting.' },
      { phase: 3, hpThreshold: 0.50, name: 'Solar Flare Salvo', description: 'Fires 6 tracking solar beams that ignite targeted bastions.' },
      { phase: 4, hpThreshold: 0.25, name: 'Starfall Apocalypse', description: 'Pummels the entire battlefield with continuous stellar flares.', enrageSpeedMultiplier: 2.0 }
    ]
  },

  // ============================================================================
  // WORLD 33: THE ASHEN WILDS (3 Bosses)
  // ============================================================================
  magma_tyrant: {
    id: 'magma_tyrant',
    name: 'Magma Tyrant',
    title: 'Scourge of the Lava Caldera',
    category: 'world_boss',
    icon: '🌋',
    elementalAffinity: 'fire',
    maxHp: 85000,
    speed: 28,
    armor: 75,
    magicShield: 40,
    introDialogue: 'Boiling blood, melted iron! Everything returns to the furnace!',
    musicTrack: 'boss_ashen_wilds.mp3',
    lore: 'A towering bipedal titan sculpted from hardening volcanic basalt and molten slag.',
    dropLoot: { silver: 5800, gems: 320, tokens: 620, relicId: 'magma_heart_core' },
    phases: [
      { phase: 1, hpThreshold: 1.0, name: 'Lava Trail', description: 'Leaves a scorched molten path that damages all nearby heroes.' },
      { phase: 2, hpThreshold: 0.75, name: 'Volcanic Eruption', description: 'Detonates surrounding basalt rocks, stunning towers with flying debris.' },
      { phase: 3, hpThreshold: 0.50, name: 'Magma Core Ejection', description: 'Fires balls of magma that leave burning zones on tower platforms.' },
      { phase: 4, hpThreshold: 0.25, name: 'Pyroclastic Surge', description: 'Gains 100% fire damage bonus and moves with volcanic momentum.', enrageSpeedMultiplier: 1.7 }
    ]
  },
  ashen_behemoth: {
    id: 'ashen_behemoth',
    name: 'Ashen Behemoth',
    title: 'Goliath of the Scorched Wastes',
    category: 'world_boss',
    icon: '🦏',
    elementalAffinity: 'fire',
    maxHp: 115000,
    speed: 25,
    armor: 85,
    magicShield: 45,
    introDialogue: 'The ground trembles beneath suffocating ash!',
    musicTrack: 'boss_ashen_wilds.mp3',
    lore: 'An ancient quadrupedal behemoth whose thick hide has turned into solid obsidian volcanic rock.',
    dropLoot: { silver: 8000, gems: 420, tokens: 850, relicId: 'ashen_horn' },
    phases: [
      { phase: 1, hpThreshold: 1.0, name: 'Obsidian Plate', description: 'Reduces all physical attack damage by 60%.' },
      { phase: 2, hpThreshold: 0.75, name: 'Ash Cloud', description: 'Blinds all towers in a choking cloud, reducing range by 35%.' },
      { phase: 3, hpThreshold: 0.50, name: 'Cataclysmic Stomp', description: 'Crushes the earth, opening lava fissures along the defense line.' },
      { phase: 4, hpThreshold: 0.25, name: 'Ashbound Rampage', description: 'Shatters outer armor for +80% move speed and unconditional CC immunity.', enrageSpeedMultiplier: 1.8 }
    ]
  },
  ignivar_the_eternal: {
    id: 'ignivar_the_eternal',
    name: 'Ignivar the Eternal',
    title: 'The Primordial Fire God',
    category: 'world_boss',
    icon: '🔥',
    elementalAffinity: 'fire',
    maxHp: 175000,
    speed: 30,
    armor: 70,
    magicShield: 70,
    introDialogue: 'I was born when the world was fire. And in fire, your eternity shall burn!',
    musicTrack: 'boss_ignivar_apex.mp3',
    lore: 'The supreme elemental god of the earth interior, resurrected by the ashen convergence.',
    dropLoot: { silver: 14500, gems: 700, tokens: 1400, relicId: 'flame_of_the_primordial' },
    phases: [
      { phase: 1, hpThreshold: 1.0, name: 'Living Flame Body', description: 'Immune to all burn, stun, and ice effects.' },
      { phase: 2, hpThreshold: 0.75, name: 'Superheated Magma Sea', description: 'Turns lower half of map into lava, dealing continuous damage to heroes.' },
      { phase: 3, hpThreshold: 0.50, name: 'Primordial Flare', description: 'Detonates fiery solar flares blinding all towers for 4s.' },
      { phase: 4, hpThreshold: 0.25, name: 'Hellfire Cataclysm', description: 'Becomes a supernova sun, raining continuous fireballs across the screen.', enrageSpeedMultiplier: 2.1 }
    ]
  },

  // ============================================================================
  // WORLD 34: THE GOLDEN EMPIRE (3 Bosses)
  // ============================================================================
  royal_executioner: {
    id: 'royal_executioner',
    name: 'Royal Executioner',
    title: 'Headsman of the Imperial Palace',
    category: 'world_boss',
    icon: '🪓',
    elementalAffinity: 'physical',
    maxHp: 90000,
    speed: 34,
    armor: 70,
    magicShield: 40,
    introDialogue: 'Guilty of high treason against the Golden Throne. Execution commenced.',
    musicTrack: 'boss_golden_empire.mp3',
    lore: 'An imposing armored headsman carrying an oversized guillotine blade inscribed with imperial warrants.',
    dropLoot: { silver: 6200, gems: 340, tokens: 680, relicId: 'executioners_crest' },
    phases: [
      { phase: 1, hpThreshold: 1.0, name: 'Heavy Guillotine', description: 'Attacks cleave through multiple frontline units with 100% crit.' },
      { phase: 2, hpThreshold: 0.75, name: 'Iron Chains', description: 'Flings barbed chains, dragging the highest DPS hero directly into melee.' },
      { phase: 3, hpThreshold: 0.50, name: 'Royal Decapitation', description: 'Spins with massive guillotine, dismembering temporary barricades.' },
      { phase: 4, hpThreshold: 0.25, name: 'Execution Frenzy', description: 'Executes any allied unit falling below 25% HP instantly.', enrageSpeedMultiplier: 1.8 }
    ]
  },
  sunstone_titan: {
    id: 'sunstone_titan',
    name: 'Sunstone Titan',
    title: 'Automaton of the Solar Sceptre',
    category: 'world_boss',
    icon: '☀️',
    elementalAffinity: 'holy',
    maxHp: 125000,
    speed: 26,
    armor: 80,
    magicShield: 60,
    introDialogue: 'Constructed to guard the emperor treasury for ten thousand seasons.',
    musicTrack: 'boss_golden_empire.mp3',
    lore: 'A massive gold-plated automaton powered by giant carved sunstones excavated from royal tombs.',
    dropLoot: { silver: 8500, gems: 450, tokens: 900, relicId: 'sunstone_battery' },
    phases: [
      { phase: 1, hpThreshold: 1.0, name: 'Gilded Reflectors', description: 'Golden mirror armor that redirects 25% of ranged arrows back to bastions.' },
      { phase: 2, hpThreshold: 0.75, name: 'Solar Beam Pulse', description: 'Emits a blinding solar laser rotating across the path corridor.' },
      { phase: 3, hpThreshold: 0.50, name: 'Overcharged Capacitor', description: 'Explodes in golden plasma whenever armor plates are broken.' },
      { phase: 4, hpThreshold: 0.25, name: 'Solar Meltdown', description: 'Melts external casing, charging through towers at +75% speed.', enrageSpeedMultiplier: 1.75 }
    ]
  },
  emperor_aurion: {
    id: 'emperor_aurion',
    name: 'Emperor Aurion',
    title: 'The Golden Sovereign',
    category: 'world_boss',
    icon: '👑',
    elementalAffinity: 'holy',
    maxHp: 185000,
    speed: 32,
    armor: 75,
    magicShield: 80,
    introDialogue: 'Every stone in this empire was bought with gold and blood. You will bow before your emperor!',
    musicTrack: 'boss_aurion_apex.mp3',
    lore: 'The undying golden emperor who achieved physical immortality through forbidden sun alchemy.',
    dropLoot: { silver: 15500, gems: 750, tokens: 1500, relicId: 'imperial_sceptre_of_aurion' },
    phases: [
      { phase: 1, hpThreshold: 1.0, name: 'Imperial Decree', description: 'Disables all economic gold generation from player towers while active.' },
      { phase: 2, hpThreshold: 0.75, name: 'Golden Guard Cohort', description: 'Summons an escort of 8 gilded paladins with impenetrable tower shields.' },
      { phase: 3, hpThreshold: 0.50, name: 'Sovereign Sun Pillar', description: 'Summons massive golden beams that vaporize player summon units.' },
      { phase: 4, hpThreshold: 0.25, name: 'Ascendance to the Golden Sun', description: 'Ascends into pure solar energy, raining down radiant wrath on the bastion.', enrageSpeedMultiplier: 2.1 }
    ]
  },

  // ============================================================================
  // WORLD 35: THE HOLLOW GARDENS (3 Bosses)
  // ============================================================================
  thorn_matriarch: {
    id: 'thorn_matriarch',
    name: 'Thorn Matriarch',
    title: 'Briar Queen of the Deep Woods',
    category: 'world_boss',
    icon: '🥀',
    elementalAffinity: 'nature',
    maxHp: 95000,
    speed: 32,
    armor: 60,
    magicShield: 55,
    introDialogue: 'The thorns thirst for the flesh of intruders...',
    musicTrack: 'boss_hollow_gardens.mp3',
    lore: 'A monstrous dryad corrupted by dark rot, commanding grasping briars that strangle the life from travelers.',
    dropLoot: { silver: 6500, gems: 360, tokens: 720, relicId: 'corrupted_briar_root' },
    phases: [
      { phase: 1, hpThreshold: 1.0, name: 'Thorn Carapace', description: 'Deals 200 physical damage to any melee unit striking her.' },
      { phase: 2, hpThreshold: 0.75, name: 'Grasping Roots', description: 'Roots all player heroes in place for 4 seconds.' },
      { phase: 3, hpThreshold: 0.50, name: 'Spore Eruption', description: 'Envelops towers in poisonous vines, disabling reload for 3s.' },
      { phase: 4, hpThreshold: 0.25, name: 'Blight Bloom', description: 'Detonates toxic fungal bulbs across the lane corridor.', enrageSpeedMultiplier: 1.7 }
    ]
  },
  pale_gardener: {
    id: 'pale_gardener',
    name: 'Pale Gardener',
    title: 'Caretaker of the Rotten Arboretum',
    category: 'world_boss',
    icon: '👨‍🌾',
    elementalAffinity: 'shadow',
    maxHp: 130000,
    speed: 28,
    armor: 65,
    magicShield: 70,
    introDialogue: 'Time to prune the unwanted weeds from my lady\'s garden.',
    musicTrack: 'boss_hollow_gardens.mp3',
    lore: 'A silent, pale wraith carrying razor pruning shears that can snip through armor like dead grass.',
    dropLoot: { silver: 9000, gems: 480, tokens: 950, relicId: 'spectral_pruning_shears' },
    phases: [
      { phase: 1, hpThreshold: 1.0, name: 'Silent Pruning', description: 'Snips target armor by 50% on every basic strike.' },
      { phase: 2, hpThreshold: 0.75, name: 'Ghost Spores', description: 'Releases hallucinogenic spores creating ghost clones of dead creeps.' },
      { phase: 3, hpThreshold: 0.50, name: 'Death Blossom Harvest', description: 'Harvests soul essence, restoring 10% max HP if not staggered in 5s.' },
      { phase: 4, hpThreshold: 0.25, name: 'Spectral Reaping', description: 'Moves with swift ghostly steps, cleaving all bastions along the track.', enrageSpeedMultiplier: 1.8 }
    ]
  },
  the_rooted_queen: {
    id: 'the_rooted_queen',
    name: 'The Rooted Queen',
    title: 'Sovereign of the Overgrown Abyss',
    category: 'world_boss',
    icon: '👸',
    elementalAffinity: 'nature',
    maxHp: 195000,
    speed: 28,
    armor: 70,
    magicShield: 85,
    introDialogue: 'You enter a kingdom that has outlasted all memory. Become sustenance for the roots!',
    musicTrack: 'boss_rooted_queen_apex.mp3',
    lore: 'The ancient mother tree fused with the soul of the elven queen, commanding the subterranean roots of the continent.',
    dropLoot: { silver: 16500, gems: 800, tokens: 1600, relicId: 'heart_of_the_rooted_queen' },
    phases: [
      { phase: 1, hpThreshold: 1.0, name: 'Guardian of the Garden', description: 'Uses root-based area attacks and calls smaller forest guardians.' },
      { phase: 2, hpThreshold: 0.75, name: 'Living Kingdom', description: 'Activates ancient trees changing sections of the arena and spawning reinforcements.' },
      { phase: 3, hpThreshold: 0.50, name: 'Primordial Sap Burst', description: 'Douses defense line in sticky sap, reducing attack speed by 50%.' },
      { phase: 4, hpThreshold: 0.25, name: 'Worldtree Awakening', description: 'Unleashes arena-wide cataclysmic root eruptions with high damage.', enrageSpeedMultiplier: 2.2 }
    ]
  },

  // ============================================================================
  // WORLD 36: THE ETERNAL ARCHIVE (3 Bosses)
  // ============================================================================
  living_manuscript: {
    id: 'living_manuscript',
    name: 'Living Manuscript',
    title: 'Grimoire of Forbidden Knowledge',
    category: 'world_boss',
    icon: '📜',
    elementalAffinity: 'arcane',
    maxHp: 100000,
    speed: 36,
    armor: 50,
    magicShield: 80,
    introDialogue: 'Your defeat was written on parchment long before you drew your first breath.',
    musicTrack: 'boss_eternal_archive.mp3',
    lore: 'A massive sentient tome fluttering with thousands of enchanted vellum pages inscribed with deadly curses.',
    dropLoot: { silver: 7000, gems: 380, tokens: 750, relicId: 'vellum_of_the_grand_spell' },
    phases: [
      { phase: 1, hpThreshold: 1.0, name: 'Paper Storm', description: 'Swirling page vortex absorbing projectile damage.' },
      { phase: 2, hpThreshold: 0.75, name: 'Curse Inscription', description: 'Writes explosive glyphs beneath player towers that detonate after 3s.' },
      { phase: 3, hpThreshold: 0.50, name: 'Eldritch Scroll Binding', description: 'Encases 2 random towers in parchment seals, silencing them for 5s.' },
      { phase: 4, hpThreshold: 0.25, name: 'Final Chapter', description: 'Releases a swarm of flying razor origami beasts.', enrageSpeedMultiplier: 1.8 }
    ]
  },
  rune_keeper: {
    id: 'rune_keeper',
    name: 'Rune Keeper',
    title: 'Guardian of the Arcane Codex',
    category: 'world_boss',
    icon: '🧙‍♂️',
    elementalAffinity: 'arcane',
    maxHp: 140000,
    speed: 30,
    armor: 60,
    magicShield: 90,
    introDialogue: 'The seals of the high mages are inviolable. Begone from the grand archive!',
    musicTrack: 'boss_eternal_archive.mp3',
    lore: 'An immortal archmage bound to the library foundations, wielding the 24 primordial runes of power.',
    dropLoot: { silver: 9500, gems: 500, tokens: 1000, relicId: 'primordial_rune_matrix' },
    phases: [
      { phase: 1, hpThreshold: 1.0, name: 'Runic Barrier', description: 'Immune to magic damage; only vulnerable to physical artillery.' },
      { phase: 2, hpThreshold: 0.75, name: 'Spell Duplication', description: 'Copies player active spells and casts them back at the player.' },
      { phase: 3, hpThreshold: 0.50, name: 'Overload Convergence', description: 'Detonates runic nodes across the floor in cascading ripples.' },
      { phase: 4, hpThreshold: 0.25, name: 'Primordial Runic Cascade', description: 'Channels all 24 runes simultaneously, surging forward with CC immunity.', enrageSpeedMultiplier: 1.85 }
    ]
  },
  the_grand_archivist: {
    id: 'the_grand_archivist',
    name: 'The Grand Archivist',
    title: 'Sovereign of the Forgotten Lexicon',
    category: 'world_boss',
    icon: '🔮',
    elementalAffinity: 'arcane',
    maxHp: 210000,
    speed: 32,
    armor: 70,
    magicShield: 100,
    introDialogue: 'I have archived the death of ten thousand realms. Yours is simply the next page in my book.',
    musicTrack: 'boss_archivist_apex.mp3',
    lore: 'The supreme scholar who recorded the creation and fall of every world since the dawn of time.',
    dropLoot: { silver: 18000, gems: 850, tokens: 1700, relicId: 'lexicon_of_creation' },
    phases: [
      { phase: 1, hpThreshold: 1.0, name: 'Archive Phasing', description: 'Teleports between 3 library sanctums, resetting player targeting priorities.' },
      { phase: 2, hpThreshold: 0.75, name: 'Temporal Rewind', description: 'Rewinds player wave timer and revives defeated elite escorts once.' },
      { phase: 3, hpThreshold: 0.50, name: 'Erudition Cataclysm', description: 'Summons floating grimoires that silence hero ultimate skills.' },
      { phase: 4, hpThreshold: 0.25, name: 'Cosmic Dissolution', description: 'Erases sections of the lane, firing lethal beams of pure conceptual truth.', enrageSpeedMultiplier: 2.2 }
    ]
  },

  // ============================================================================
  // WORLD 37: THE DRAGON THRONE (3 Bosses)
  // ============================================================================
  ancient_wyrm: {
    id: 'ancient_wyrm',
    name: 'Ancient Wyrm',
    title: 'Old One of the Brimstone Peaks',
    category: 'world_boss',
    icon: '🐲',
    elementalAffinity: 'fire',
    maxHp: 110000,
    speed: 36,
    armor: 75,
    magicShield: 60,
    introDialogue: 'Searing roar rattling the dragon throne mountains...',
    musicTrack: 'boss_dragon_throne.mp3',
    lore: 'A wingless elder wyrm tunneling through the volcanic core, surfacing to swallow siege armies whole.',
    dropLoot: { silver: 7500, gems: 400, tokens: 800, relicId: 'ancient_wyrm_horn' },
    phases: [
      { phase: 1, hpThreshold: 1.0, name: 'Subterranean Burrow', description: 'Burrows beneath the track, dodging aerial and missile artillery.' },
      { phase: 2, hpThreshold: 0.75, name: 'Magma Spew', description: 'Coats track in pools of boiling lava that destroy temporary structures.' },
      { phase: 3, hpThreshold: 0.50, name: 'Tremor Breaching', description: 'Surges out from underground beneath highest-value tower, stunning it.' },
      { phase: 4, hpThreshold: 0.25, name: 'Wyrm Frenzy', description: 'Thrills through the path at double velocity.', enrageSpeedMultiplier: 2.0 }
    ]
  },
  dragon_sovereign: {
    id: 'dragon_sovereign',
    name: 'Dragon Sovereign',
    title: 'Lord of the Winged Apocalypse',
    category: 'world_boss',
    icon: '🐉',
    elementalAffinity: 'fire',
    maxHp: 155000,
    speed: 38,
    armor: 80,
    magicShield: 70,
    introDialogue: 'Mortal rulers claim thrones of stone. My throne is forged in the ashes of their vanity!',
    musicTrack: 'boss_dragon_throne.mp3',
    lore: 'The supreme winged dragon warlord, undisputed monarch of the northern dragon flights.',
    dropLoot: { silver: 10500, gems: 550, tokens: 1100, relicId: 'sovereign_dragon_scale' },
    phases: [
      { phase: 1, hpThreshold: 1.0, name: 'Aerial Mastery', description: 'Flies above lane, dropping napalm incendiary canisters.' },
      { phase: 2, hpThreshold: 0.75, name: 'Roar of the Dragon King', description: 'Terrifies all heroes and defenders, stunning them for 4 seconds.' },
      { phase: 3, hpThreshold: 0.50, name: 'Dragonflight Escort', description: 'Summons 4 crimson drakes that circle overhead shielding the sovereign.' },
      { phase: 4, hpThreshold: 0.25, name: 'Apocalyptic Strafe', description: 'Coats entire defense perimeter in lingering white dragonfire.', enrageSpeedMultiplier: 2.0 }
    ]
  },
  drakoryn: {
    id: 'drakoryn',
    name: 'Drakoryn',
    title: 'The Primordial Dragon Sovereign',
    category: 'world_boss',
    icon: '👑',
    elementalAffinity: 'fire',
    maxHp: 240000,
    speed: 34,
    armor: 85,
    magicShield: 85,
    introDialogue: 'I was here before the first kingdom rose. I shall be here when your bones turn to sand.',
    musicTrack: 'boss_drakoryn_apex.mp3',
    lore: 'The mythical dragon god of the first era, the primordial mother of all fire and devastation.',
    dropLoot: { silver: 20000, gems: 900, tokens: 1800, relicId: 'heart_of_drakoryn' },
    phases: [
      { phase: 1, hpThreshold: 1.0, name: 'Primordial Dragonscales', description: 'Immune to all armor shred and takes 40% reduced true damage.' },
      { phase: 2, hpThreshold: 0.75, name: 'Dragon God Summon', description: 'Calls 2 Ancient Wyrms to march alongside her down the track.' },
      { phase: 3, hpThreshold: 0.50, name: 'Supervolcano Rupture', description: 'Ignites the entire valley floor with boiling dragon blood.' },
      { phase: 4, hpThreshold: 0.25, name: 'World-Furnace Cataclysm', description: 'Breaths absolute primordial fire wiping non-boss units and melting towers.', enrageSpeedMultiplier: 2.3 }
    ]
  },

  // ============================================================================
  // WORLD 38: THE ORIGIN REALM (3 Bosses)
  // ============================================================================
  fragment_guardian: {
    id: 'fragment_guardian',
    name: 'Fragment Guardian',
    title: 'Sentinel of the Broken Foundation',
    category: 'world_boss',
    icon: '🔮',
    elementalAffinity: 'chaos',
    maxHp: 120000,
    speed: 34,
    armor: 70,
    magicShield: 80,
    introDialogue: 'Reality unravels at the seam. Do not attempt to cross the origin line.',
    musicTrack: 'boss_origin_realm.mp3',
    lore: 'A cosmic guardian constructed from the primeval shards of the universe when the gods first shaped matter.',
    dropLoot: { silver: 8500, gems: 450, tokens: 900, relicId: 'shard_of_the_origin' },
    phases: [
      { phase: 1, hpThreshold: 1.0, name: 'Reality Warp', description: 'Randomly teleports creeps forward by 50px along the route.' },
      { phase: 2, hpThreshold: 0.75, name: 'Fragment Explosion', description: 'Splits off 4 lesser shard sentinels that inherit half his health.' },
      { phase: 3, hpThreshold: 0.50, name: 'Dimensional Rift', description: 'Spawns rift tears that pull player missiles into the void.' },
      { phase: 4, hpThreshold: 0.25, name: 'Cosmic Shift', description: 'Inverts player control inputs and accelerates creep velocity.', enrageSpeedMultiplier: 1.8 }
    ]
  },
  first_architect: {
    id: 'first_architect',
    name: 'The First Architect',
    title: 'Builder of the Seven Realities',
    category: 'world_boss',
    icon: '📐',
    elementalAffinity: 'arcane',
    maxHp: 180000,
    speed: 30,
    armor: 80,
    magicShield: 90,
    introDialogue: 'I designed every law of physics that allows your kingdom to exist. I can unmake them just as easily.',
    musicTrack: 'boss_origin_realm.mp3',
    lore: 'The supreme cosmic entity that drafted the blueprints for time, space, magic, and life.',
    dropLoot: { silver: 12000, gems: 600, tokens: 1200, relicId: 'compass_of_creation' },
    phases: [
      { phase: 1, hpThreshold: 1.0, name: 'Geometric Shields', description: 'Shields himself behind rotating platonic solids with elemental immunities.' },
      { phase: 2, hpThreshold: 0.75, name: 'Blueprint Revision', description: 'Redraws the track path dynamically, confusing player defense formations.' },
      { phase: 3, hpThreshold: 0.50, name: 'Deconstruction Beam', description: 'Deconstructs nearest player tower into raw silver matter.' },
      { phase: 4, hpThreshold: 0.25, name: 'Singularity Grid', description: 'Compresses the geometric matrix, accelerating forward at 1.9x speed.', enrageSpeedMultiplier: 1.9 }
    ]
  },
  the_origin_king: {
    id: 'the_origin_king',
    name: 'The Origin King',
    title: 'Alpha and Omega of Eternia',
    category: 'world_boss',
    icon: '👑',
    elementalAffinity: 'chaos',
    maxHp: 300000,
    speed: 32,
    armor: 90,
    magicShield: 100,
    introDialogue: 'Before the light, there was the Origin. After the darkness, only the Origin remains. Behold the end!',
    musicTrack: 'boss_origin_king_apex.mp3',
    lore: 'The foundational sovereign from whom all magic, life, and realms originated. The absolute final boss of the Ascendant Campaign.',
    dropLoot: { silver: 25000, gems: 1200, tokens: 2500, relicId: 'the_origin_crown' },
    phases: [
      { phase: 1, hpThreshold: 1.0, name: 'Primordial Genesis', description: 'Surrounded by the aura of creation, immune to all non-ultimate attacks.' },
      { phase: 2, hpThreshold: 0.75, name: 'Shatter Continuum', description: 'Tears open dimensional fractures, calling bosses from worlds 29-37 to assist.' },
      { phase: 3, hpThreshold: 0.50, name: 'Void Annihilation Field', description: 'Disables all hero abilities and strikes the castle with cataclysmic beams.' },
      { phase: 4, hpThreshold: 0.25, name: 'The Final Singularity', description: 'Becomes an all-consuming cosmic singularity pulling everything into eternity.', enrageSpeedMultiplier: 2.5 }
    ]
  }
};
