/**
 * BASTION OF ETERNIA — MASTERPLAN EXPANSION VII
 * Data: Ascendant Kingdoms — 60 New Towers
 * 
 * 6 Tower Branches x 10 Towers = 60 New Towers
 * Fully equipped with 3-Path 5-Tier Upgrade Trees (BTD 5-2-0 rule compliant),
 * Stat Boosts, Family Metadata, and Authoritative Damage Stats.
 */

import { TowerDefinition, TowerFamily, AttackCategory, UpgradeNode, UpgradeTier } from '../types/game';

export interface Expansion7TowerRaw {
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

export const EXPANSION7_RAW_TOWERS: Expansion7TowerRaw[] = [
  // ============================================================================
  // 1. ANCIENT NATURE TOWERS (10 Towers)
  // ============================================================================
  { id: 'elderwood_guardian', name: 'Elderwood Guardian', family: 'ancient_nature', category: 'support', role: 'Support', signatureAbility: 'Strengthens nearby towers with +25% range and armor regeneration.', baseCost: 550, damage: 20, range: 190, attackSpeed: 0.8, splashRadius: 0, unlockLevel: 100, description: 'Ancient sentient elder spreading root nourishment to surrounding bastions.' },
  { id: 'thornstorm_archer', name: 'Thornstorm Archer', family: 'ancient_nature', category: 'single_target', role: 'Single-target', signatureAbility: 'Piercing thorn shots that pass through multiple armored enemies.', baseCost: 480, damage: 72, range: 250, attackSpeed: 1.2, splashRadius: 0, unlockLevel: 105, description: 'Sylvan marksman launching barbs coated with petrifying sap.' },
  { id: 'wildroot_colossus', name: 'Wildroot Colossus', family: 'ancient_nature', category: 'splash', role: 'Splash', signatureAbility: 'Ground shockwave erupting beneath creep formations for heavy seismic damage.', baseCost: 750, damage: 110, range: 180, attackSpeed: 0.7, splashRadius: 70, unlockLevel: 110, description: 'Giant elemental formed of ironwood logs and granite roots.' },
  { id: 'bloomheart_shrine', name: 'Bloomheart Shrine', family: 'ancient_nature', category: 'support', role: 'Healing support', signatureAbility: 'Restores allied structures and shields bastion heart from damage leaks.', baseCost: 680, damage: 0, range: 220, attackSpeed: 0.5, splashRadius: 0, unlockLevel: 115, description: 'Radiant botanical shrine emitting tranquilizing pollen.' },
  { id: 'vine_prison', name: 'Vine Prison', family: 'ancient_nature', category: 'crowd_control', role: 'Control', signatureAbility: 'Temporarily entangles and slows enemies by 60% for 3 seconds.', baseCost: 520, damage: 35, range: 210, attackSpeed: 1.0, splashRadius: 50, unlockLevel: 120, description: 'Living creeping vines that anchor invaders to the track.' },
  { id: 'sporeburst_cannon', name: 'Sporeburst Cannon', family: 'ancient_nature', category: 'splash', role: 'Area damage', signatureAbility: 'Spore explosions showering toxic gas clouds over passing columns.', baseCost: 820, damage: 125, range: 240, attackSpeed: 0.65, splashRadius: 85, unlockLevel: 125, description: 'High-pressure fungal bombard firing compressed spore clusters.' },
  { id: 'ancient_treant', name: 'Ancient Treant', family: 'ancient_nature', category: 'summon', role: 'Summoner', signatureAbility: 'Creates temporary root guardians that physically brawl and block creeps.', baseCost: 880, damage: 50, range: 170, attackSpeed: 0.6, splashRadius: 0, unlockLevel: 130, description: 'Awakened forest lord summoning seedling minions to hold the line.' },
  { id: 'verdant_oracle', name: 'Verdant Oracle', family: 'ancient_nature', category: 'detection', role: 'Detection', signatureAbility: 'Reveals hidden/stealth enemies and strips elemental resistances.', baseCost: 620, damage: 40, range: 280, attackSpeed: 0.9, splashRadius: 0, unlockLevel: 135, description: 'Mystic seer harnessing woodland clairvoyance.' },
  { id: 'worldseed_tower', name: 'Worldseed Tower', family: 'ancient_nature', category: 'hybrid', role: 'Hybrid', signatureAbility: 'Grows progressively stronger during long waves (+10% DMG every 30s).', baseCost: 1150, damage: 140, range: 260, attackSpeed: 0.9, splashRadius: 40, unlockLevel: 140, description: 'Conduit growing ancient branches that expand damage over combat duration.' },
  { id: 'emerald_sovereign', name: 'Emerald Sovereign', family: 'ancient_nature', category: 'boss_specialist', role: 'Ultimate', signatureAbility: 'Creates a powerful nature field dealing 350% damage to boss behemoths.', baseCost: 1850, damage: 380, range: 300, attackSpeed: 0.5, splashRadius: 110, unlockLevel: 150, description: 'Apex primordial monarch commanding the absolute wrath of nature.' },

  // ============================================================================
  // 2. STORM AND LIGHTNING TOWERS (10 Towers)
  // ============================================================================
  { id: 'thunderlord_spire', name: 'Thunderlord Spire', family: 'storm', category: 'multi_chain', role: 'Chain damage', signatureAbility: 'Lightning jumps between up to 6 targets dealing escalating voltage.', baseCost: 650, damage: 60, range: 230, attackSpeed: 1.4, splashRadius: 0, unlockLevel: 155, description: 'Tesla capacitor spire discharging arcing chain lightning.' },
  { id: 'stormbreaker_cannon', name: 'Stormbreaker Cannon', family: 'storm', category: 'splash', role: 'Splash', signatureAbility: 'Storm-impact projectiles causing secondary electric burst ripples.', baseCost: 780, damage: 115, range: 220, attackSpeed: 0.8, splashRadius: 75, unlockLevel: 160, description: 'Heavy galvanized cannon firing charged storm spheres.' },
  { id: 'volt_sniper', name: 'Volt Sniper', family: 'storm', category: 'single_target', role: 'Single-target', signatureAbility: 'Charged precision shots that inflict shock overload on heavy targets.', baseCost: 850, damage: 210, range: 330, attackSpeed: 0.5, splashRadius: 0, unlockLevel: 165, description: 'Superconducting rifle focusing high-voltage plasma at extreme range.' },
  { id: 'tempest_conductor', name: 'Tempest Conductor', family: 'storm', category: 'support', role: 'Support', signatureAbility: 'Improves nearby allied tower attack speed by +35% with electric current.', baseCost: 720, damage: 25, range: 200, attackSpeed: 0.7, splashRadius: 0, unlockLevel: 170, description: 'Aura conductor exciting projectile fire rates through static induction.' },
  { id: 'cloudcaller', name: 'Cloudcaller', family: 'storm', category: 'crowd_control', role: 'Control', signatureAbility: 'Creates a slowing wind zone reducing movement speed by 50% in 120px.', baseCost: 680, damage: 30, range: 210, attackSpeed: 1.1, splashRadius: 90, unlockLevel: 175, description: 'Aeromancer obelisk conjuring gale vortices.' },
  { id: 'lightning_cage', name: 'Lightning Cage', family: 'storm', category: 'crowd_control', role: 'Control', signatureAbility: 'Briefly immobilizes selected enemies in a crackling high-voltage grid.', baseCost: 820, damage: 45, range: 190, attackSpeed: 1.0, splashRadius: 60, unlockLevel: 180, description: 'Pylon network locking advancing creep clusters in an electrostatic fence.' },
  { id: 'stormhawk_nest', name: 'Stormhawk Nest', family: 'storm', category: 'summon', role: 'Summoner', signatureAbility: 'Deploys flying stormhawk companions that strafe ground and aerial creeps.', baseCost: 950, damage: 55, range: 260, attackSpeed: 1.5, splashRadius: 0, unlockLevel: 185, description: 'High aerie breeding tempest raptors with razor talons.' },
  { id: 'thunderforge', name: 'Thunderforge', family: 'storm', category: 'hybrid', role: 'Hybrid', signatureAbility: 'Builds charge between attacks, releasing catastrophic burst every 4th hit.', baseCost: 1100, damage: 130, range: 240, attackSpeed: 0.9, splashRadius: 45, unlockLevel: 190, description: 'Armored power station cycling kinetic energy into thunderous strikes.' },
  { id: 'skybreaker_engine', name: 'Skybreaker Engine', family: 'storm', category: 'splash', role: 'Area damage', signatureAbility: 'Periodic electrical pulses blasting 360-degrees around perimeter.', baseCost: 1350, damage: 170, range: 250, attackSpeed: 0.7, splashRadius: 95, unlockLevel: 195, description: 'Rotary dynamo generating rhythmic omni-directional EMP shockwaves.' },
  { id: 'eternal_tempest', name: 'Eternal Tempest', family: 'storm', category: 'boss_specialist', role: 'Ultimate', signatureAbility: 'Large storm-field attack tearing through armor and vaporizing swarms.', baseCost: 1950, damage: 360, range: 290, attackSpeed: 0.6, splashRadius: 120, unlockLevel: 200, description: 'Apex cloud citadel channeling the perpetual fury of the tempest.' },

  // ============================================================================
  // 3. ANCIENT DRAGON TOWERS (10 Towers)
  // ============================================================================
  { id: 'dragonfang_ballista', name: 'Dragonfang Ballista', family: 'dragonforged', category: 'single_target', role: 'Precision attacks', signatureAbility: 'Fires adamantine dragon fangs that impale and bleed massive creeps.', baseCost: 580, damage: 95, range: 270, attackSpeed: 0.9, splashRadius: 0, unlockLevel: 205, description: 'Siege ballista stringed with wyrm sinew launching carved dragon tusks.' },
  { id: 'emberwing_cannon', name: 'Emberwing Cannon', family: 'dragonforged', category: 'splash', role: 'Explosive projectiles', signatureAbility: 'Explosive fiery projectiles leaving burning patches on the lane.', baseCost: 750, damage: 105, range: 210, attackSpeed: 0.75, splashRadius: 70, unlockLevel: 210, description: 'Dragon-mouthed mortar firing volcanic magma embers.' },
  { id: 'wyrmkeeper_shrine', name: 'Wyrmkeeper Shrine', family: 'dragonforged', category: 'support', role: 'Summon support', signatureAbility: 'Buffs all dragon towers and summons with +30% attack damage and fire speed.', baseCost: 820, damage: 20, range: 220, attackSpeed: 0.5, splashRadius: 0, unlockLevel: 215, description: 'Altar tended by dragon shamans chanting ancient wyrm blessings.' },
  { id: 'scaled_guardian', name: 'Scaled Guardian', family: 'dragonforged', category: 'support', role: 'Defensive support', signatureAbility: 'Emits dragon-scale aura absorbing 25% of ranged creep projectile damage.', baseCost: 790, damage: 40, range: 180, attackSpeed: 0.8, splashRadius: 0, unlockLevel: 220, description: 'Living dragonewt vanguard brandishing volcanic obsidian shields.' },
  { id: 'ancient_dragonfire_furnace', name: 'Dragonfire Furnace', family: 'dragonforged', category: 'dot', role: 'Damage over time', signatureAbility: 'Continuous cone of ancient dragon breath incinerating enemy armor.', baseCost: 920, damage: 55, range: 160, attackSpeed: 2.5, splashRadius: 50, unlockLevel: 225, description: 'Continuous flamethrower crucible stoked with draconic brimstone.' },
  { id: 'drakecaller_tower', name: 'Drakecaller Tower', family: 'dragonforged', category: 'summon', role: 'Dragon companion', signatureAbility: 'Summons temporary flying fire drakes that patrol the lane.', baseCost: 1050, damage: 65, range: 250, attackSpeed: 1.1, splashRadius: 30, unlockLevel: 230, description: 'Signal beacon alerting juvenile fire drakes to strike invaders.' },
  { id: 'ancient_nest', name: 'Ancient Nest', family: 'dragonforged', category: 'summon', role: 'Summon specialization', signatureAbility: 'Hatches swarms of razor wyrmlings that relentlessly swarm priority targets.', baseCost: 1180, damage: 45, range: 210, attackSpeed: 1.8, splashRadius: 0, unlockLevel: 235, description: 'Geothermal incubator brooding eggs of ancient flying wyrms.' },
  { id: 'molten_scale_spire', name: 'Molten Scale Spire', family: 'dragonforged', category: 'splash', role: 'Splash attacks', signatureAbility: 'Hurls molten dragon scales that shatter into searing shrapnel.', baseCost: 1250, damage: 160, range: 240, attackSpeed: 0.7, splashRadius: 80, unlockLevel: 240, description: 'Foundry launching superheated dragon scales at advancing columns.' },
  { id: 'dragonheart_obelisk', name: 'Dragonheart Obelisk', family: 'dragonforged', category: 'boss_specialist', role: 'Boss-focused damage', signatureAbility: 'Concentrated beam of primordial dragonfire dealing 400% against bosses.', baseCost: 1650, damage: 290, range: 280, attackSpeed: 0.6, splashRadius: 20, unlockLevel: 245, description: 'Pulsing ruby crystal carved with runes of the first dragon king.' },
  { id: 'first_dragon_monument', name: 'First Dragon Monument', family: 'dragonforged', category: 'boss_specialist', role: 'Ultimate attack', signatureAbility: 'Unleashes dragon apocalypse: catastrophic meteor strike and global burn.', baseCost: 2100, damage: 420, range: 320, attackSpeed: 0.45, splashRadius: 130, unlockLevel: 250, description: 'Monument erected to the primogenitor of all dragons, channeler of world-fire.' },

  // ============================================================================
  // 4. SHADOW AND VOID TOWERS (10 Towers)
  // ============================================================================
  { id: 'ascendant_voidpiercer', name: 'Voidpiercer', family: 'void', category: 'single_target', role: 'Debuffs & Pierce', signatureAbility: 'Piercing void lance bypassing all physical armor and stripping magic wards.', baseCost: 620, damage: 110, range: 290, attackSpeed: 0.75, splashRadius: 0, unlockLevel: 255, description: 'Dark obelisk projecting beams of collapsed anti-matter.' },
  { id: 'nightfall_cannon', name: 'Nightfall Cannon', family: 'void', category: 'splash', role: 'Splash shrapnel', signatureAbility: 'Void shells detonating in shadowy shrapnel that blinds passing units.', baseCost: 760, damage: 95, range: 210, attackSpeed: 0.8, splashRadius: 75, unlockLevel: 260, description: 'Heavy black-iron bombard firing hollowed singularity charges.' },
  { id: 'phantom_archer', name: 'Phantom Archer', family: 'void', category: 'single_target', role: 'Rapid ethereal', signatureAbility: 'Ethereal arrows that phase directly into enemy armor without resistance.', baseCost: 540, damage: 68, range: 260, attackSpeed: 1.3, splashRadius: 0, unlockLevel: 265, description: 'Ghostly marksman shooting spiritual arrows from the nether realm.' },
  { id: 'riftbinder', name: 'Riftbinder', family: 'void', category: 'crowd_control', role: 'Control & Anchor', signatureAbility: 'Opens localized void rifts dragging nearby creeps into the event horizon.', baseCost: 840, damage: 40, range: 200, attackSpeed: 1.2, splashRadius: 80, unlockLevel: 270, description: 'Interdimensional anchor tethering creeps to gravimetric sinkholes.' },
  { id: 'shadow_monarch', name: 'Shadow Monarch', family: 'void', category: 'summon', role: 'Aura & Thralls', signatureAbility: 'Reanimates slain enemies as shadow thralls to fight on player side.', baseCost: 1100, damage: 85, range: 230, attackSpeed: 0.85, splashRadius: 30, unlockLevel: 275, description: 'Sovereign shadow master raising an army from enemy casualties.' },
  { id: 'eclipse_shrine', name: 'Eclipse Shrine', family: 'void', category: 'support', role: 'Debuff aura', signatureAbility: 'Continuous darkness aura stripping enemy shields and reducing magic resistance by 40%.', baseCost: 920, damage: 25, range: 240, attackSpeed: 0.6, splashRadius: 0, unlockLevel: 280, description: 'Dark moon shrine bathing battlefield in debilitating eclipse rays.' },
  { id: 'wraith_beacon', name: 'Wraith Beacon', family: 'void', category: 'detection', role: 'Detection & Fear', signatureAbility: 'Reveals all cloaked units and causes 15% of lesser units to panic and flee.', baseCost: 690, damage: 35, range: 270, attackSpeed: 0.9, splashRadius: 60, unlockLevel: 285, description: 'Haunted beacon burning spectral soulfire.' },
  { id: 'abyssal_mirror', name: 'Abyssal Mirror', family: 'void', category: 'hybrid', role: 'Damage duplication', signatureAbility: 'Duplicates 50% of projectile damage dealt by adjacent allied towers.', baseCost: 1250, damage: 70, range: 220, attackSpeed: 1.0, splashRadius: 40, unlockLevel: 290, description: 'Dark obsidian mirror reflecting energy attacks into double volleys.' },
  { id: 'darkstar_engine', name: 'Darkstar Engine', family: 'void', category: 'splash', role: 'Singularity pull', signatureAbility: 'Fires miniature dark stars collapsing creep density into clustered targets.', baseCost: 1550, damage: 220, range: 250, attackSpeed: 0.65, splashRadius: 100, unlockLevel: 295, description: 'Gravitational engine compressing void matter into vortex bombs.' },
  { id: 'the_nameless_spire', name: 'The Nameless Spire', family: 'void', category: 'boss_specialist', role: 'Ultimate annihilation', signatureAbility: 'Annihilates non-boss creeps instantly and deals massive void true damage to bosses.', baseCost: 2200, damage: 450, range: 310, attackSpeed: 0.4, splashRadius: 110, unlockLevel: 300, description: 'Ancient alien monument projecting raw cosmic void collapse.' },

  // ============================================================================
  // 5. HOLY AND CELESTIAL TOWERS (10 Towers)
  // ============================================================================
  { id: 'dawnlight_archer', name: 'Dawnlight Archer', family: 'celestial', category: 'single_target', role: 'Single-target', signatureAbility: 'Blinding light arrows that burn creeps and reduce their attack damage by 30%.', baseCost: 510, damage: 78, range: 260, attackSpeed: 1.15, splashRadius: 0, unlockLevel: 305, description: 'Holy archer drawing pure morning sunlight into golden arrows.' },
  { id: 'sunforged_bastion', name: 'Sunforged Bastion', family: 'celestial', category: 'support', role: 'Holy armor', signatureAbility: 'Grants holy shields to adjacent towers and pulses holy retribution on contact.', baseCost: 760, damage: 35, range: 170, attackSpeed: 0.8, splashRadius: 0, unlockLevel: 310, description: 'Golden fortress pillar blessed by the priests of the high sun.' },
  { id: 'radiant_cathedral', name: 'Radiant Cathedral', family: 'celestial', category: 'support', role: 'Global holy aura', signatureAbility: 'Bestows +20% holy bonus damage to all deployed towers across the entire map.', baseCost: 1200, damage: 0, range: 350, attackSpeed: 0.4, splashRadius: 0, unlockLevel: 315, description: 'Cathedral spire chanting hymns of triumph over darkness.' },
  { id: 'starfall_mortar', name: 'Starfall Mortar', family: 'celestial', category: 'splash', role: 'Falling stars', signatureAbility: 'Calls down radiant shooting stars that explode with holy radiance.', baseCost: 890, damage: 130, range: 260, attackSpeed: 0.6, splashRadius: 85, unlockLevel: 320, description: 'Celestial telescope focusing cosmic meteorites onto enemy lines.' },
  { id: 'solar_guardian', name: 'Solar Guardian', family: 'celestial', category: 'hybrid', role: 'Retaliatory sunfire', signatureAbility: 'Retaliates with solar flares whenever creeps advance into range.', baseCost: 820, damage: 90, range: 200, attackSpeed: 1.0, splashRadius: 35, unlockLevel: 325, description: 'Living avatar of sunlight burning approach paths with holy light.' },
  { id: 'halo_beacon', name: 'Halo Beacon', family: 'celestial', category: 'support', role: 'Healing & Life', signatureAbility: 'Generates bonus castle lives on wave completion and cleanses debuffs.', baseCost: 950, damage: 15, range: 220, attackSpeed: 0.5, splashRadius: 0, unlockLevel: 330, description: 'Angelic halo hovering over the battlefield radiating pure restoration.' },
  { id: 'celestial_ballista', name: 'Celestial Ballista', family: 'celestial', category: 'single_target', role: 'Divine lance', signatureAbility: 'High-velocity holy lances piercing through up to 8 creeps in a straight vector.', baseCost: 1050, damage: 240, range: 320, attackSpeed: 0.55, splashRadius: 15, unlockLevel: 335, description: 'Heavy golden ballista stringed with seraph hair.' },
  { id: 'moonlit_shrine', name: 'Moonlit Shrine', family: 'celestial', category: 'support', role: 'Spell cooldown', signatureAbility: 'Reduces player and hero active spell cooldowns by 25%.', baseCost: 980, damage: 30, range: 230, attackSpeed: 0.6, splashRadius: 0, unlockLevel: 340, description: 'Silver shrine communing with the crescent moon to restore arcane energy.' },
  { id: 'astral_colossus', name: 'Astral Colossus', family: 'celestial', category: 'boss_specialist', role: 'Melee giant', signatureAbility: 'Crushing divine hammer strikes that stun elite and boss creeps for 2.5s.', baseCost: 1600, damage: 320, range: 190, attackSpeed: 0.5, splashRadius: 65, unlockLevel: 345, description: 'Titan chiseled from stardust wielding a radiant warhammer.' },
  { id: 'eternal_radiance', name: 'Eternal Radiance', family: 'celestial', category: 'boss_specialist', role: 'Ultimate solar beam', signatureAbility: 'Channels a persistent ray of pure solar plasma, obliterating waves effortlessly.', baseCost: 2050, damage: 400, range: 300, attackSpeed: 0.5, splashRadius: 100, unlockLevel: 350, description: 'Pinnacle celestial obelisk focusing the zenith sun of eternity.' },

  // ============================================================================
  // 6. ARCANE AND ALCHEMY TOWERS (10 Towers)
  // ============================================================================
  { id: 'spellweaver', name: 'Spellweaver', family: 'arcane', category: 'multi_chain', role: 'Chain missiles', signatureAbility: 'Fires arcane darts that splinter into 5 seeker missiles homing on targets.', baseCost: 590, damage: 65, range: 240, attackSpeed: 1.3, splashRadius: 0, unlockLevel: 355, description: 'Enchanted loom weaving spell threads into lethal homing needles.' },
  { id: 'arcane_repeater', name: 'Arcane Repeater', family: 'arcane', category: 'single_target', role: 'Rapid fire', signatureAbility: 'Gatling array of magic bolts firing at extremely rapid intervals.', baseCost: 740, damage: 42, range: 210, attackSpeed: 3.2, splashRadius: 0, unlockLevel: 360, description: 'Mechanical rotating wand chamber firing uninterrupted mana volleys.' },
  { id: 'mana_reactor', name: 'Mana Reactor', family: 'arcane', category: 'support', role: 'Economy & Mana', signatureAbility: 'Generates 180 bonus Gold and +15% cooldown speed every battle wave.', baseCost: 850, damage: 10, range: 180, attackSpeed: 0.4, splashRadius: 0, unlockLevel: 365, description: 'Containment vessel harvesting leyline current for tactical riches.' },
  { id: 'alchemists_furnace', name: 'Alchemist\'s Furnace', family: 'arcane', category: 'dot', role: 'Caustic acid', signatureAbility: 'Splashes corrosive alchemical brew melting 75% of enemy armor over 4s.', baseCost: 720, damage: 60, range: 190, attackSpeed: 1.2, splashRadius: 60, unlockLevel: 370, description: 'Pressurized smelter boiling vitriol and alchemical acids.' },
  { id: 'rune_cannon', name: 'Rune Cannon', family: 'arcane', category: 'splash', role: 'Runic blast', signatureAbility: 'Explosive runic shells etching glowing glyph traps that detonate on contact.', baseCost: 910, damage: 120, range: 250, attackSpeed: 0.7, splashRadius: 75, unlockLevel: 375, description: 'Artificer mortar carving explosive detonating glyphs into ordnance.' },
  { id: 'potion_launcher', name: 'Potion Launcher', family: 'arcane', category: 'splash', role: 'Elemental debuffs', signatureAbility: 'Launches randomized potions causing freeze, burn, poison or paralysis.', baseCost: 880, damage: 85, range: 230, attackSpeed: 1.0, splashRadius: 65, unlockLevel: 380, description: 'Rotary sling hurling volatile experimental flasks.' },
  { id: 'enchantment_shrine', name: 'Enchantment Shrine', family: 'arcane', category: 'support', role: 'True damage buff', signatureAbility: 'Infuses adjacent allied tower projectiles with +25% True Damage.', baseCost: 1100, damage: 0, range: 200, attackSpeed: 0.5, splashRadius: 0, unlockLevel: 385, description: 'Mystic altar imbuing mortal arrows and bolts with primordial ether.' },
  { id: 'mana_convergence', name: 'Mana Convergence', family: 'arcane', category: 'splash', role: 'Mana shockwaves', signatureAbility: 'Absorbs slain creep mana, triggering massive radial detonations every 10 kills.', baseCost: 1350, damage: 190, range: 250, attackSpeed: 0.8, splashRadius: 90, unlockLevel: 390, description: 'Siphon nexus harvesting kinetic death essence into spell eruptions.' },
  { id: 'transmutation_engine', name: 'Transmutation Engine', family: 'arcane', category: 'support', role: 'Bonus loot & Silver', signatureAbility: 'Transmutes defeated enemies into 30% additional Silver and Gems.', baseCost: 1450, damage: 50, range: 220, attackSpeed: 0.6, splashRadius: 50, unlockLevel: 395, description: 'Philosopher mechanism turning base matter into kingdom treasure.' },
  { id: 'grand_arcanum', name: 'Grand Arcanum', family: 'arcane', category: 'boss_specialist', role: 'Ultimate time warp', signatureAbility: 'Freezes time for all non-boss creeps for 5s and shreds bosses with dimensional tears.', baseCost: 2150, damage: 390, range: 280, attackSpeed: 0.5, splashRadius: 115, unlockLevel: 400, description: 'Ultimate arcane spire commanded by the high grandmaster of the academy.' }
];

// Helper to construct fully compliant 3-Path 5-Tier TowerDefinitions
export function buildExpansion7Tower(raw: Expansion7TowerRaw): TowerDefinition & { 
  upgrades: { top: UpgradeNode[]; middle: UpgradeNode[]; bottom: UpgradeNode[] }; 
  cost: number; 
  damage: number; 
  range: number; 
  attackSpeed: number; 
  type: string;
  projectileSpeed?: number;
} {
  const path1Names = ['Sharpened Precision', 'Force Amplification', 'Piercing Focus', 'Apex Overload', 'Ascendant Sovereign'];
  const path2Names = ['Rapid Modulation', 'Frequency Boost', 'Burst Capacitor', 'Hyper Barrage', 'Perpetual Cycle'];
  const path3Names = ['Arcane Resonance', 'Range Extension', 'Tactical Aura', 'Eternal Bastion', 'Transcendence'];

  const topUpgrades: UpgradeNode[] = ([1, 2, 3, 4, 5] as UpgradeTier[]).map((tier, idx) => ({
    id: `${raw.id}_top_${tier}`,
    name: `${raw.name} - ${path1Names[idx]}`,
    tier,
    cost: Math.round(raw.baseCost * (0.65 + tier * 0.7)),
    description: `Increases attack damage by +${tier * 25}% and boosts armor shred by +${tier * 12}%.`,
    statBoosts: {
      damage: tier * 20,
      range: tier * 10,
      attackSpeed: tier * 0.05
    }
  }));

  const middleUpgrades: UpgradeNode[] = ([1, 2, 3, 4, 5] as UpgradeTier[]).map((tier, idx) => ({
    id: `${raw.id}_mid_${tier}`,
    name: `${raw.name} - ${path2Names[idx]}`,
    tier,
    cost: Math.round(raw.baseCost * (0.7 + tier * 0.75)),
    description: `Increases attack speed by +${tier * 20}% and widens area radius by +${tier * 12}px.`,
    statBoosts: {
      damage: tier * 12,
      range: tier * 12,
      attackSpeed: tier * 0.12,
      splashRadius: tier * 12
    }
  }));

  const bottomUpgrades: UpgradeNode[] = ([1, 2, 3, 4, 5] as UpgradeTier[]).map((tier, idx) => ({
    id: `${raw.id}_bot_${tier}`,
    name: `${raw.name} - ${path3Names[idx]}`,
    tier,
    cost: Math.round(raw.baseCost * (0.75 + tier * 0.8)),
    description: `Expands support coverage by +${tier * 25}px and unlocks mastery aura synergy.`,
    statBoosts: {
      damage: tier * 15,
      range: tier * 25,
      attackSpeed: tier * 0.08
    }
  }));

  const paletteMap: Record<string, { color: string; accent: string; icon: string }> = {
    ancient_nature: { color: '#15803d', accent: '#166534', icon: '🌲' },
    storm: { color: '#0284c7', accent: '#0369a1', icon: '⚡' },
    dragonforged: { color: '#dc2626', accent: '#991b1b', icon: '🐉' },
    void: { color: '#7c3aed', accent: '#5b21b6', icon: '🌑' },
    celestial: { color: '#eab308', accent: '#ca8a04', icon: '☀️' },
    arcane: { color: '#9333ea', accent: '#7e22ce', icon: '🔮' }
  };

  const palette = paletteMap[raw.family] || { color: '#6366f1', accent: '#4f46e5', icon: '🏰' };

  return {
    id: raw.id,
    name: raw.name,
    title: raw.name,
    class: raw.category === 'splash' ? 'artillery' : raw.category === 'support' ? 'support' : 'ranged',
    faction: raw.family === 'ancient_nature' ? 'sylvan' : raw.family === 'dragonforged' ? 'ignis' : raw.family === 'void' ? 'umbra' : 'solaris',
    race: 'construct',
    rarity: raw.unlockLevel >= 300 ? 'legendary' : raw.unlockLevel >= 200 ? 'epic' : 'rare',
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
      damageType: raw.family === 'ancient_nature' ? 'nature' : raw.family === 'storm' ? 'lightning' : raw.family === 'dragonforged' ? 'fire' : raw.family === 'void' ? 'chaos' : 'holy'
    },
    upgradePaths: [topUpgrades, middleUpgrades, bottomUpgrades],
    cost: raw.baseCost,
    range: raw.range,
    damage: raw.damage,
    attackSpeed: raw.attackSpeed,
    projectileSpeed: 580,
    type: raw.category === 'splash' ? 'splash' : raw.category === 'support' ? 'support' : 'single',
    upgrades: {
      top: topUpgrades,
      middle: middleUpgrades,
      bottom: bottomUpgrades
    }
  };
}

export const EXPANSION7_TOWERS: (TowerDefinition & {
  upgrades: { top: UpgradeNode[]; middle: UpgradeNode[]; bottom: UpgradeNode[] };
  cost: number;
  damage: number;
  range: number;
  attackSpeed: number;
  type: string;
})[] = EXPANSION7_RAW_TOWERS.map(buildExpansion7Tower);

export const EXPANSION_7_TOWERS_MAP: Record<string, TowerDefinition> = {};
EXPANSION7_TOWERS.forEach(t => {
  EXPANSION_7_TOWERS_MAP[t.id] = t;
});
