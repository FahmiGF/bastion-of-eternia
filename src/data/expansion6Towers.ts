/**
 * BASTION OF ETERNIA — MASTERPLAN EXPANSION VI
 * Data: New Tower Arsenal — 60 Additional Towers
 * 
 * 6 Tower Families x 10 Towers = 60 New Towers!
 * Complete with 3-Path 5-Tier Upgrade Trees, Attack Categories, and Authoritative Damage Stats.
 */

import { TowerDefinition, TowerFamily, AttackCategory, UpgradeNode, UpgradeTier } from '../types/game';

interface TowerRawData {
  id: string;
  name: string;
  family: TowerFamily;
  category: AttackCategory;
  role: string;
  signatureAbility: string;
  baseCost: number;
  damage: number;
  range: number;
  attackSpeed: number;
  splashRadius: number;
  unlockLevel: number;
  description: string;
}

const EXPANSION6_RAW_TOWERS: TowerRawData[] = [
  // --- 1. VERDANT TOWER FAMILY (10 Towers) ---
  { id: 't_thornwatch_archer', name: 'Thornwatch Archer', family: 'verdant', category: 'single_target', role: 'Single-target', signatureAbility: 'Piercing thorn arrows that penetrate through 3 armor plates.', baseCost: 450, damage: 65, range: 240, attackSpeed: 1.1, splashRadius: 0, unlockLevel: 150, description: 'Woodland scout trained to pinpoint weak spots in approaching vanguard.' },
  { id: 't_ancient_oak', name: 'Ancient Oak', family: 'verdant', category: 'support', role: 'Support', signatureAbility: 'Nearby tower reinforcement (+25% range and armor).', baseCost: 750, damage: 15, range: 180, attackSpeed: 0.5, splashRadius: 0, unlockLevel: 155, description: 'Ancient arboreal elder whose roots channel life energy into adjacent bastions.' },
  { id: 't_bloomfire_shrine', name: 'Bloomfire Shrine', family: 'verdant', category: 'splash', role: 'Splash', signatureAbility: 'Explosive seed bursts that scorch ground for 4 seconds.', baseCost: 650, damage: 85, range: 200, attackSpeed: 0.8, splashRadius: 65, unlockLevel: 160, description: 'Botanical incendiary shrine launching floral mortar seeds.' },
  { id: 't_vinebinder', name: 'Vinebinder', family: 'verdant', category: 'crowd_control', role: 'Control', signatureAbility: 'Temporary enemy slowing by 55% and root entangle.', baseCost: 500, damage: 30, range: 220, attackSpeed: 1.2, splashRadius: 40, unlockLevel: 165, description: 'Grasping enchanted briars that pin creeping hordes in place.' },
  { id: 't_spore_mortar', name: 'Spore Mortar', family: 'verdant', category: 'splash', role: 'Area damage', signatureAbility: 'Spore explosion leaving a lingering neurotoxin cloud.', baseCost: 800, damage: 110, range: 260, attackSpeed: 0.6, splashRadius: 80, unlockLevel: 170, description: 'Catapult mushroom hurling acidic fungal globes.' },
  { id: 't_emerald_sentinel', name: 'Emerald Sentinel', family: 'verdant', category: 'hybrid', role: 'Hybrid', signatureAbility: 'Ranged piercing javelins and melee shield defense.', baseCost: 700, damage: 75, range: 210, attackSpeed: 1.0, splashRadius: 20, unlockLevel: 175, description: 'Living armor forged from enchanted viridian jade.' },
  { id: 't_rootkeeper', name: 'Rootkeeper', family: 'verdant', category: 'summon', role: 'Summoner', signatureAbility: 'Summons protective living roots that physically block enemy lanes.', baseCost: 850, damage: 45, range: 190, attackSpeed: 0.7, splashRadius: 0, unlockLevel: 180, description: 'Mystic druid commanding underground root tendrils to obstruct corridors.' },
  { id: 't_wildheart_totem', name: 'Wildheart Totem', family: 'verdant', category: 'support', role: 'Support', signatureAbility: 'Conditional health regeneration and attack speed aura to all towers.', baseCost: 900, damage: 0, range: 250, attackSpeed: 0.4, splashRadius: 0, unlockLevel: 185, description: 'Tribal relic resonating with the primal heartbeat of the woods.' },
  { id: 't_forest_colossus', name: 'Forest Colossus', family: 'verdant', category: 'boss_specialist', role: 'Heavy damage', signatureAbility: 'Powerful ground strikes that shatter boss armor and deal 300% to heavies.', baseCost: 1200, damage: 240, range: 170, attackSpeed: 0.5, splashRadius: 50, unlockLevel: 190, description: 'Titanic wood-golem smashing ground with earth-shattering force.' },
  { id: 't_worldtree_beacon', name: 'Worldtree Beacon', family: 'verdant', category: 'support', role: 'Ultimate support', signatureAbility: 'Temporary formation boost (+40% damage, +30% attack speed to entire board).', baseCost: 1600, damage: 120, range: 350, attackSpeed: 0.3, splashRadius: 100, unlockLevel: 195, description: 'Towering radiant sapling channeling the core magic of the Worldtree.' },

  // --- 2. SKYREACH TOWER FAMILY (10 Towers) ---
  { id: 't_stormwing_ballista', name: 'Stormwing Ballista', family: 'skyreach', category: 'single_target', role: 'Single-target', signatureAbility: 'Charged aerial bolts dealing triple damage to flying targets.', baseCost: 500, damage: 80, range: 270, attackSpeed: 1.0, splashRadius: 0, unlockLevel: 200, description: 'High-altitude ballista armed with gale-charged harpoons.' },
  { id: 't_cloudbreaker_cannon', name: 'Cloudbreaker Cannon', family: 'skyreach', category: 'splash', role: 'Splash', signatureAbility: 'Windburst shells knocking back ground units by 40px.', baseCost: 750, damage: 95, range: 220, attackSpeed: 0.7, splashRadius: 70, unlockLevel: 205, description: 'Heavy aerostatic cannon firing sonic air charges.' },
  { id: 't_thunder_spire', name: 'Thunder Spire', family: 'skyreach', category: 'multi_chain', role: 'Chain damage', signatureAbility: 'Lightning chains bouncing up to 6 targets with zero damage drop.', baseCost: 850, damage: 60, range: 230, attackSpeed: 1.3, splashRadius: 0, unlockLevel: 210, description: 'Copper-sheathed spire attracting thunderstorm surges.' },
  { id: 't_windcaller', name: 'Windcaller', family: 'skyreach', category: 'crowd_control', role: 'Control', signatureAbility: 'Gale pushback and 50% slow in a directional cone.', baseCost: 600, damage: 25, range: 200, attackSpeed: 1.4, splashRadius: 50, unlockLevel: 215, description: 'Zephyr shrine redirecting mountain updrafts against invading ranks.' },
  { id: 't_skywatch_observatory', name: 'Skywatch Observatory', family: 'skyreach', category: 'detection', role: 'Detection', signatureAbility: 'Reveals concealed, burrowed, and cloaked enemies across the realm.', baseCost: 650, damage: 10, range: 320, attackSpeed: 0.5, splashRadius: 0, unlockLevel: 220, description: 'Prismatic crystal telescope exposing invisible infiltrators.' },
  { id: 't_tempest_engine', name: 'Tempest Engine', family: 'skyreach', category: 'splash', role: 'Area damage', signatureAbility: 'Storm field dealing continuous lightning pulses to all enemies within radius.', baseCost: 950, damage: 55, range: 190, attackSpeed: 2.0, splashRadius: 100, unlockLevel: 225, description: 'Hovering electrostatic turbine creating miniature vortexes.' },
  { id: 't_falcon_guardian', name: 'Falcon Guardian', family: 'skyreach', category: 'summon', role: 'Summoner', signatureAbility: 'Flying support companion hunting stragglers and fast runners.', baseCost: 800, damage: 50, range: 260, attackSpeed: 1.5, splashRadius: 0, unlockLevel: 230, description: 'Aeriel roost dispatching razor-taloned celestial raptors.' },
  { id: 't_aether_conductor', name: 'Aether Conductor', family: 'skyreach', category: 'support', role: 'Support', signatureAbility: 'Attack-speed coordination synchronizing firing cycles for +35% DPS.', baseCost: 1100, damage: 20, range: 240, attackSpeed: 0.8, splashRadius: 0, unlockLevel: 235, description: 'Harmonic resonator harmonizing the cadence of artillery.' },
  { id: 't_celestial_harpoon', name: 'Celestial Harpoon', family: 'skyreach', category: 'boss_specialist', role: 'Boss damage', signatureAbility: 'Focused heavy strikes tearing chunks out of world boss armor.', baseCost: 1400, damage: 320, range: 280, attackSpeed: 0.4, splashRadius: 0, unlockLevel: 240, description: 'Star-forged javelin launcher designed to ground dragons.' },
  { id: 't_horizon_beacon', name: 'Horizon Beacon', family: 'skyreach', category: 'hybrid', role: 'Hybrid', signatureAbility: 'Alternating attack patterns between solar beams and cosmic pulses.', baseCost: 1550, damage: 130, range: 290, attackSpeed: 1.0, splashRadius: 40, unlockLevel: 245, description: 'Floating citadel pinnacle channeling skyward aurora currents.' },

  // --- 3. FROSTFALL TOWER FAMILY (10 Towers) ---
  { id: 't_glacial_ballista', name: 'Glacial Ballista', family: 'frostfall', category: 'single_target', role: 'Precision damage', signatureAbility: 'Deep freeze bolts applying brittle status (+30% incoming damage).', baseCost: 520, damage: 75, range: 250, attackSpeed: 1.0, splashRadius: 0, unlockLevel: 250, description: 'Carved ice siege engine firing adamantine icicles.' },
  { id: 't_icebound_bastion', name: 'Icebound Bastion', family: 'frostfall', category: 'support', role: 'Defensive support', signatureAbility: 'Frost armor shielding nearby towers against ranged strikes.', baseCost: 780, damage: 25, range: 180, attackSpeed: 0.6, splashRadius: 0, unlockLevel: 255, description: 'Fortified cryo-pillar encasing adjacent emplacements in protective frost.' },
  { id: 't_frost_nova_tower', name: 'Frost Nova Tower', family: 'frostfall', category: 'crowd_control', role: 'Area control', signatureAbility: 'Radial freeze nova halting all enemies in 120px for 2.5 seconds.', baseCost: 850, damage: 40, range: 200, attackSpeed: 0.5, splashRadius: 120, unlockLevel: 260, description: 'Pulse tower detonating absolute-zero shockwaves.' },
  { id: 't_winterglass_cannon', name: 'Winterglass Cannon', family: 'frostfall', category: 'splash', role: 'Splash damage', signatureAbility: 'Shattering ice orbs showering shrapnel in a wide area.', baseCost: 820, damage: 105, range: 210, attackSpeed: 0.7, splashRadius: 75, unlockLevel: 265, description: 'Heavy bombard loaded with pressurized cryo-crystal glass.' },
  { id: 't_snowfall_shrine', name: 'Snowfall Shrine', family: 'frostfall', category: 'support', role: 'Formation support', signatureAbility: 'Coolant aura increasing allied spell recharge speed by 25%.', baseCost: 900, damage: 0, range: 220, attackSpeed: 0.4, splashRadius: 0, unlockLevel: 270, description: 'Altar maintaining sub-zero tranquility across the battle lines.' },
  { id: 't_frozen_sentinel', name: 'Frozen Sentinel', family: 'frostfall', category: 'single_target', role: 'Durable damage', signatureAbility: 'Piercing frost lances that never miss and slow targets by 40%.', baseCost: 760, damage: 85, range: 230, attackSpeed: 1.1, splashRadius: 0, unlockLevel: 275, description: 'Living gargoyle chiseled from blue mountain glacier.' },
  { id: 't_permafrost_engine', name: 'Permafrost Engine', family: 'frostfall', category: 'crowd_control', role: 'Terrain control', signatureAbility: 'Permanently converts ground corridor into slippery ice lane.', baseCost: 1050, damage: 35, range: 190, attackSpeed: 1.5, splashRadius: 80, unlockLevel: 280, description: 'Thermal-siphon mechanism freezing the very bedrock beneath invading feet.' },
  { id: 't_blizzard_observatory', name: 'Blizzard Observatory', family: 'frostfall', category: 'multi_chain', role: 'Multi-target attacks', signatureAbility: 'Summons hail showers targeting up to 8 enemies simultaneously.', baseCost: 1150, damage: 65, range: 270, attackSpeed: 1.2, splashRadius: 30, unlockLevel: 285, description: 'Meteorological spire conjuring localized blizzards.' },
  { id: 't_crystalflake_guardian', name: 'Crystalflake Guardian', family: 'frostfall', category: 'summon', role: 'Summoning', signatureAbility: 'Spawns floating crystalline frost elementals that patrol.', baseCost: 980, damage: 55, range: 210, attackSpeed: 0.8, splashRadius: 0, unlockLevel: 290, description: 'Crystalline incubator raising animated snowflakes with razor edges.' },
  { id: 't_eternal_glacier', name: 'Eternal Glacier', family: 'frostfall', category: 'boss_specialist', role: 'Ultimate area damage', signatureAbility: 'Glacial avalanche crushing everything in lane and freezing bosses for 4s.', baseCost: 1650, damage: 280, range: 250, attackSpeed: 0.4, splashRadius: 110, unlockLevel: 295, description: 'Monolithic ice citadel channeling primordial winter.' },

  // --- 4. SANDS OF AVARRA TOWER FAMILY (10 Towers) ---
  { id: 't_sunstone_archer', name: 'Sunstone Archer', family: 'avarra', category: 'single_target', role: 'Single-target', signatureAbility: 'Sun-imbued arrows causing blinding glare and burning.', baseCost: 480, damage: 70, range: 240, attackSpeed: 1.1, splashRadius: 0, unlockLevel: 300, description: 'Desert marksman carrying composite bows fitted with glowing sunstones.' },
  { id: 't_dune_mortar', name: 'Dune Mortar', family: 'avarra', category: 'splash', role: 'Splash', signatureAbility: 'Quicksand shell creating a sinkhole that drags enemies toward center.', baseCost: 720, damage: 90, range: 230, attackSpeed: 0.7, splashRadius: 80, unlockLevel: 305, description: 'Heavy earthen catapult launching compressed sandstone boulders.' },
  { id: 't_pharaohs_guardian', name: 'Pharaoh\'s Guardian', family: 'avarra', category: 'hybrid', role: 'Hybrid', signatureAbility: 'Dual golden scythe sweeps dealing wide physical and fire damage.', baseCost: 850, damage: 110, range: 170, attackSpeed: 0.9, splashRadius: 50, unlockLevel: 310, description: 'Golden automaton warrior honoring the eternal rulers of Avarra.' },
  { id: 't_sandstorm_obelisk', name: 'Sandstorm Obelisk', family: 'avarra', category: 'crowd_control', role: 'Control', signatureAbility: 'Swirling dust clouds obscuring tower positions and reducing enemy accuracy.', baseCost: 680, damage: 30, range: 210, attackSpeed: 1.3, splashRadius: 90, unlockLevel: 315, description: 'Carved hieroglyphic pillar summoning choking desert gales.' },
  { id: 't_scarab_foundry', name: 'Scarab Foundry', family: 'avarra', category: 'summon', role: 'Summoner', signatureAbility: 'Releases swarms of metallic scarabs that devour enemy armor.', baseCost: 890, damage: 40, range: 200, attackSpeed: 1.6, splashRadius: 0, unlockLevel: 320, description: 'Alchemical workshop producing self-replicating gold beetles.' },
  { id: 't_solar_ballista', name: 'Solar Ballista', family: 'avarra', category: 'single_target', role: 'Sniper', signatureAbility: 'Concentrated beam of solar plasma piercing in a straight line.', baseCost: 980, damage: 160, range: 300, attackSpeed: 0.6, splashRadius: 15, unlockLevel: 325, description: 'Precision glass lenses focusing pure desert daylight into a death ray.' },
  { id: 't_mirage_spire', name: 'Mirage Spire', family: 'avarra', category: 'crowd_control', role: 'Deception', signatureAbility: 'Creates illusionary targets causing enemies to attack empty space.', baseCost: 820, damage: 15, range: 220, attackSpeed: 0.8, splashRadius: 60, unlockLevel: 330, description: 'Heat-haze emitter projecting false bastions on the sand.' },
  { id: 't_desert_oracle', name: 'Desert Oracle', family: 'avarra', category: 'support', role: 'Support', signatureAbility: 'Grants all towers in range 30% critical strike chance.', baseCost: 1100, damage: 20, range: 240, attackSpeed: 0.5, splashRadius: 0, unlockLevel: 335, description: 'Mystic seer communing with the ancient spirits of the dunes.' },
  { id: 't_golden_colossus', name: 'Golden Colossus', family: 'avarra', category: 'boss_specialist', role: 'Heavy damage', signatureAbility: 'Crushing stomp dealing massive earth damage and stunning bosses.', baseCost: 1500, damage: 310, range: 180, attackSpeed: 0.45, splashRadius: 70, unlockLevel: 340, description: 'Giant bronze and gold titan excavated from the royal necropolis.' },
  { id: 't_avarras_heart', name: 'Avarra\'s Heart', family: 'avarra', category: 'hybrid', role: 'Ultimate hybrid', signatureAbility: 'Blazing supernova eruption purifying all lesser enemies instantly.', baseCost: 1750, damage: 220, range: 280, attackSpeed: 0.8, splashRadius: 120, unlockLevel: 345, description: 'Pulsing solar artifact recovered from the sun god\'s inner sanctum.' },

  // --- 5. IRON WASTES TOWER FAMILY (10 Towers) ---
  { id: 't_scrapfire_cannon', name: 'Scrapfire Cannon', family: 'iron_wastes', category: 'splash', role: 'Splash', signatureAbility: 'Canister shot spewing shrapnel and rivets over clustered units.', baseCost: 550, damage: 80, range: 210, attackSpeed: 1.0, splashRadius: 60, unlockLevel: 350, description: 'Recycled foundry cannon firing pressurized metal refuse.' },
  { id: 't_railgun_bastion', name: 'Railgun Bastion', family: 'iron_wastes', category: 'single_target', role: 'High-velocity sniper', signatureAbility: 'Electromagnetic slugs punching through shields with infinite pierce.', baseCost: 950, damage: 240, range: 330, attackSpeed: 0.4, splashRadius: 0, unlockLevel: 355, description: 'Dual superconducting rails accelerating tungsten darts to Mach 5.' },
  { id: 't_geargrinder', name: 'Geargrinder', family: 'iron_wastes', category: 'crowd_control', role: 'Close combat', signatureAbility: 'Rotating industrial buzzsaws shredding physical armor by 80%.', baseCost: 650, damage: 95, range: 130, attackSpeed: 2.2, splashRadius: 35, unlockLevel: 360, description: 'Hazardous mechanical mill situated directly on the lane edge.' },
  { id: 't_magnetic_sentinel', name: 'Magnetic Sentinel', family: 'iron_wastes', category: 'support', role: 'Debuff support', signatureAbility: 'Electromagnetic pull dragging metallic enemies and clustering them.', baseCost: 750, damage: 30, range: 200, attackSpeed: 0.9, splashRadius: 80, unlockLevel: 365, description: 'Heavy coil electromagnet disrupting armored mechanical troops.' },
  { id: 't_siege_foundry', name: 'Siege Foundry', family: 'iron_wastes', category: 'summon', role: 'Automaton summoner', signatureAbility: 'Fabricates rolling steam-tanks that rumble down the lane.', baseCost: 1100, damage: 70, range: 190, attackSpeed: 0.5, splashRadius: 40, unlockLevel: 370, description: 'Autonomous smelter churning out armored tracked drones.' },
  { id: 't_steamburst_turret', name: 'Steamburst Turret', family: 'iron_wastes', category: 'dot', role: 'Area DoT', signatureAbility: 'Superheated steam geyser cooking all enemies in radius over 5s.', baseCost: 700, damage: 45, range: 170, attackSpeed: 1.8, splashRadius: 75, unlockLevel: 375, description: 'High-pressure boiler releasing scorching vapors.' },
  { id: 't_war_machine_assembly', name: 'War Machine Assembly', family: 'iron_wastes', category: 'hybrid', role: 'Heavy artillery', signatureAbility: 'Rotating twin miniguns alternating with mortar salvos.', baseCost: 1300, damage: 140, range: 240, attackSpeed: 1.4, splashRadius: 50, unlockLevel: 380, description: 'Modular mechanical platform sporting multiple weapon mounts.' },
  { id: 't_clockwork_sniper', name: 'Clockwork Sniper', family: 'iron_wastes', category: 'single_target', role: 'Targeted execution', signatureAbility: 'Spring-loaded clockwork round executing targets below 25% health.', baseCost: 1050, damage: 180, range: 310, attackSpeed: 0.7, splashRadius: 0, unlockLevel: 385, description: 'Precision mechanical rifle equipped with gyroscopic stabilizers.' },
  { id: 't_ironclad_guardian', name: 'Ironclad Guardian', family: 'iron_wastes', category: 'boss_specialist', role: 'Heavy frontline', signatureAbility: 'Rocket punch sending heavy enemies flying backwards.', baseCost: 1450, damage: 290, range: 160, attackSpeed: 0.6, splashRadius: 55, unlockLevel: 390, description: 'Rivet-plated mechanized biped built to brawl with giants.' },
  { id: 't_the_grand_reactor', name: 'The Grand Reactor', family: 'iron_wastes', category: 'hybrid', role: 'Nuclear core', signatureAbility: 'Overcharges all mechanical towers by +50% and unleashes core meltdowns.', baseCost: 1800, damage: 260, range: 260, attackSpeed: 0.7, splashRadius: 130, unlockLevel: 395, description: 'Unstable fusion generator pulsing with raw industrial fission.' },

  // --- 6. DREAMING VALE TOWER FAMILY (10 Towers) ---
  { id: 't_moonveil_archer', name: 'Moonveil Archer', family: 'dreaming_vale', category: 'single_target', role: 'Single-target', signatureAbility: 'Moonlight arrows passing through physical barriers without resistance.', baseCost: 520, damage: 75, range: 260, attackSpeed: 1.1, splashRadius: 0, unlockLevel: 400, description: 'Ethereal ranger cloaked in dreamlight shooting phasing projectiles.' },
  { id: 't_dreamcatcher_spire', name: 'Dreamcatcher Spire', family: 'dreaming_vale', category: 'crowd_control', role: 'Sleep & Slow', signatureAbility: 'Sends passing enemies into deep slumber for 3.5 seconds.', baseCost: 750, damage: 20, range: 210, attackSpeed: 0.6, splashRadius: 70, unlockLevel: 405, description: 'Woven wicker and gossamer spire capturing enemy consciousness.' },
  { id: 't_illusionist_tower', name: 'Illusionist Tower', family: 'dreaming_vale', category: 'multi_chain', role: 'Mirage chains', signatureAbility: 'Spawns phantom copies of attacking bolts, multiplying hits by 3x.', baseCost: 900, damage: 70, range: 240, attackSpeed: 1.2, splashRadius: 0, unlockLevel: 410, description: 'Mirrored citadel bending visual reality into lethal kaleidoscopic bursts.' },
  { id: 't_phantom_lantern', name: 'Phantom Lantern', family: 'dreaming_vale', category: 'detection', role: 'Detection & Fear', signatureAbility: 'Exposes stealth and causes 20% of lesser enemies to flee in terror.', baseCost: 680, damage: 35, range: 270, attackSpeed: 0.8, splashRadius: 50, unlockLevel: 415, description: 'Spectral beacon fueled by ghostly dream essence.' },
  { id: 't_starlight_mortar', name: 'Starlight Mortar', family: 'dreaming_vale', category: 'splash', role: 'Falling stars', signatureAbility: 'Calls down radiant cosmic comets that detonate in blinding flash.', baseCost: 880, damage: 125, range: 250, attackSpeed: 0.65, splashRadius: 85, unlockLevel: 420, description: 'Astronomer shrine drawing celestial meteors from slumber skies.' },
  { id: 't_memory_guardian', name: 'Memory Guardian', family: 'dreaming_vale', category: 'support', role: 'Cooldown rewind', signatureAbility: 'Time-reversal aura reducing active hero ability cooldowns by 30%.', baseCost: 1150, damage: 40, range: 200, attackSpeed: 0.5, splashRadius: 0, unlockLevel: 425, description: 'Monk preserving the untainted memories of the golden age.' },
  { id: 't_echo_cannon', name: 'Echo Cannon', family: 'dreaming_vale', category: 'splash', role: 'Resonant blast', signatureAbility: 'Each hit repeats itself 1 second later as a resonant echo for 70% damage.', baseCost: 1020, damage: 110, range: 230, attackSpeed: 0.8, splashRadius: 65, unlockLevel: 430, description: 'Acoustic bell cannon amplifying psychic ripples through space.' },
  { id: 't_dreamweaver_shrine', name: 'Dreamweaver Shrine', family: 'dreaming_vale', category: 'support', role: 'Shield weaver', signatureAbility: 'Weaves protective dream shields over all placed towers on the map.', baseCost: 1250, damage: 0, range: 300, attackSpeed: 0.35, splashRadius: 0, unlockLevel: 435, description: 'Enchanted loom spinning astral threads into impenetrable wards.' },
  { id: 't_reverie_engine', name: 'Reverie Engine', family: 'dreaming_vale', category: 'hybrid', role: 'Psychic storm', signatureAbility: 'Bathes entire corridor in purple psychic flame ignoring armor completely.', baseCost: 1600, damage: 165, range: 240, attackSpeed: 1.1, splashRadius: 90, unlockLevel: 440, description: 'Complex apparatus spinning lucid dreams into pure kinetic energy.' },
  { id: 't_the_sleepless_crown', name: 'The Sleepless Crown', family: 'dreaming_vale', category: 'boss_specialist', role: 'Ultimate sovereign', signatureAbility: 'Banishes non-boss units to nightmare realm and inflicts 400% on bosses.', baseCost: 1950, damage: 350, range: 280, attackSpeed: 0.5, splashRadius: 100, unlockLevel: 450, description: 'Coronated spire hovering with the unfathomable majesty of the dream monarch.' }
];

export type Expansion6TowerDefinition = TowerDefinition & { 
  upgrades: { top: UpgradeNode[]; middle: UpgradeNode[]; bottom: UpgradeNode[] }; 
  cost: number; 
  damage: number; 
  range: number; 
  attackSpeed: number; 
  type: string;
  projectileSpeed?: number;
};

// Helper to generate full 3-path 5-tier upgrade trees for all 60 towers
function buildFullTowerDefinition(raw: TowerRawData): Expansion6TowerDefinition {
  const path1Names = ['Sharpened Precision', 'Enhanced Velocity', 'Overcharged Capacitor', 'Mastery Calibration', 'Apex Ascendancy'];
  const path2Names = ['Expanded Munitions', 'Impact Blast', 'Rapid Cycle', 'Sovereign Barrage', 'Cataclysmic Volley'];
  const path3Names = ['Arcane Attunement', 'Tactical Insight', 'Field Resonance', 'Eternal Conduit', 'Transcendence'];

  const topUpgrades: UpgradeNode[] = ([1, 2, 3, 4, 5] as UpgradeTier[]).map((tier, idx) => ({
    id: `${raw.id}_top_${tier}`,
    name: `${raw.name} - ${path1Names[idx]}`,
    tier,
    cost: Math.round(raw.baseCost * (0.6 + tier * 0.7)),
    description: `Increases primary damage by +${tier * 25}% and attack speed by +${tier * 10}%.`,
    statBoosts: {
      damage: tier * 18,
      range: tier * 12,
      attackSpeed: tier * 0.08
    }
  }));

  const middleUpgrades: UpgradeNode[] = ([1, 2, 3, 4, 5] as UpgradeTier[]).map((tier, idx) => ({
    id: `${raw.id}_mid_${tier}`,
    name: `${raw.name} - ${path2Names[idx]}`,
    tier,
    cost: Math.round(raw.baseCost * (0.7 + tier * 0.75)),
    description: `Expands area splash radius by +${tier * 15}px and multi-target penetration.`,
    statBoosts: {
      damage: tier * 15,
      range: tier * 15,
      attackSpeed: tier * 0.06,
      splashRadius: tier * 15
    }
  }));

  const bottomUpgrades: UpgradeNode[] = ([1, 2, 3, 4, 5] as UpgradeTier[]).map((tier, idx) => ({
    id: `${raw.id}_bot_${tier}`,
    name: `${raw.name} - ${path3Names[idx]}`,
    tier,
    cost: Math.round(raw.baseCost * (0.8 + tier * 0.8)),
    description: `Boosts aura efficiency, reduces cooldowns by ${tier * 8}%, and unlocks mastery buffs.`,
    statBoosts: {
      damage: tier * 22,
      range: tier * 20,
      attackSpeed: tier * 0.1
    }
  }));

  const familyColors: Partial<Record<TowerFamily, { color: string; accent: string; icon: string }>> = {
    verdant: { color: '#16a34a', accent: '#15803d', icon: '🌿' },
    skyreach: { color: '#0ea5e9', accent: '#0369a1', icon: '⚡' },
    frostfall: { color: '#06b6d4', accent: '#0e7490', icon: '❄️' },
    avarra: { color: '#f59e0b', accent: '#b45309', icon: '🏜️' },
    iron_wastes: { color: '#78716c', accent: '#44403c', icon: '⚙️' },
    dreaming_vale: { color: '#a855f7', accent: '#7e22ce', icon: '🌌' }
  };

  const palette = familyColors[raw.family] || { color: '#8b5cf6', accent: '#6d28d9', icon: '🔮' };

  return {
    id: raw.id,
    name: raw.name,
    title: raw.name,
    class: raw.category === 'splash' ? 'artillery' : raw.category === 'support' ? 'support' : 'ranged',
    faction: raw.family === 'verdant' ? 'sylvan' : raw.family === 'iron_wastes' ? 'machina' : 'solaris',
    race: 'construct',
    rarity: raw.unlockLevel > 350 ? 'legendary' : raw.unlockLevel > 250 ? 'epic' : 'rare',
    baseCost: raw.baseCost,
    description: raw.description,
    color: palette.color,
    accentColor: palette.accent,
    icon: palette.icon,
    baseStats: {
      range: raw.range,
      damage: raw.damage,
      attackSpeed: raw.attackSpeed,
      pierce: 5,
      splashRadius: raw.splashRadius,
      damageType: 'arcane'
    },
    upgradePaths: [topUpgrades, middleUpgrades, bottomUpgrades],
    cost: raw.baseCost,
    range: raw.range,
    damage: raw.damage,
    attackSpeed: raw.attackSpeed,
    projectileSpeed: 550,
    type: raw.category === 'splash' ? 'splash' : raw.category === 'support' ? 'support' : 'single',
    upgrades: {
      top: topUpgrades,
      middle: middleUpgrades,
      bottom: bottomUpgrades
    }
  };
}

export const EXPANSION6_TOWERS: Expansion6TowerDefinition[] = EXPANSION6_RAW_TOWERS.map(buildFullTowerDefinition);

export function getExpansion6TowersCount(): number {
  return EXPANSION6_TOWERS.length;
}

export function getTowerFamilyCount(family: TowerFamily): number {
  return EXPANSION6_RAW_TOWERS.filter(t => t.family === family).length;
}


export const EXPANSION_6_TOWERS_MAP: Record<string, TowerDefinition> = {};
EXPANSION6_TOWERS.forEach(t => {
  EXPANSION_6_TOWERS_MAP[t.id] = t;
});

