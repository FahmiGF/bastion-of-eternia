/**
 * BASTION OF ETERNIA — MASTERPLAN EXPANSION VII
 * Map and Zone Interactions: 20 Interaction Types & Specific World Mechanics
 */

import { WorldInteractionType, WorldInteractionDefinition, MapInteractionState } from '../types/game';

export const WORLD_INTERACTION_TYPES_CATALOG: { type: WorldInteractionType; name: string; gameplayBehavior: string; icon: string }[] = [
  { type: 'ancient_switch', name: 'Ancient Switch', gameplayBehavior: 'Opens a route or activates a structure', icon: '🎚️' },
  { type: 'mana_crystal', name: 'Mana Crystal', gameplayBehavior: 'Provides temporary ability energy', icon: '💎' },
  { type: 'guardian_statue', name: 'Guardian Statue', gameplayBehavior: 'Activates a defensive support effect', icon: '🗿' },
  { type: 'ancient_gate', name: 'Ancient Gate', gameplayBehavior: 'Opens a hidden section', icon: '🚪' },
  { type: 'broken_bridge', name: 'Broken Bridge', gameplayBehavior: 'Requires a repair interaction', icon: '🌉' },
  { type: 'power_generator', name: 'Power Generator', gameplayBehavior: 'Activates nearby machinery', icon: '⚙️' },
  { type: 'weather_totem', name: 'Weather Totem', gameplayBehavior: 'Changes environmental conditions', icon: '⛅' },
  { type: 'portal_network', name: 'Portal Network', gameplayBehavior: 'Connects two map areas', icon: '🌀' },
  { type: 'resource_mine', name: 'Resource Mine', gameplayBehavior: 'Provides optional battle resources', icon: '⛏️' },
  { type: 'watchtower', name: 'Watchtower', gameplayBehavior: 'Reveals enemy information', icon: '🏰' },
  { type: 'ancient_bell', name: 'Ancient Bell', gameplayBehavior: 'Triggers a temporary world effect', icon: '🔔' },
  { type: 'spirit_shrine', name: 'Spirit Shrine', gameplayBehavior: 'Activates a limited support bonus', icon: '⛩️' },
  { type: 'dragon_monument', name: 'Dragon Monument', gameplayBehavior: 'Unlocks an optional encounter', icon: '🐉' },
  { type: 'water_control_valve', name: 'Water Control Valve', gameplayBehavior: 'Changes water levels', icon: '🚰' },
  { type: 'wind_turbine', name: 'Wind Turbine', gameplayBehavior: 'Activates wind currents', icon: '💨' },
  { type: 'crystal_resonator', name: 'Crystal Resonator', gameplayBehavior: 'Opens sealed paths', icon: '🔮' },
  { type: 'rune_pedestal', name: 'Rune Pedestal', gameplayBehavior: 'Activates a puzzle', icon: '📜' },
  { type: 'royal_lever', name: 'Royal Lever', gameplayBehavior: 'Opens hidden chambers', icon: '🕹️' },
  { type: 'astral_observatory', name: 'Astral Observatory', gameplayBehavior: 'Reveals secret locations', icon: '🔭' },
  { type: 'ancient_forge', name: 'Ancient Forge', gameplayBehavior: 'Provides optional tower enhancement', icon: '🌋' }
];

// Specific World Interaction Rules for Worlds 19 to 38 (20 Worlds)
export const WORLD_SPECIFIC_INTERACTIONS: Record<number, { worldName: string; interactionSummary: string; primaryType: WorldInteractionType; definitions: WorldInteractionDefinition[] }> = {
  19: {
    worldName: 'Verdant Expanse',
    interactionSummary: 'Grow roots to form temporary bridges across ravines.',
    primaryType: 'broken_bridge',
    definitions: [
      { id: 'int_w19_root_bridge', worldNumber: 19, type: 'broken_bridge', name: 'Living Root Bridge', description: 'Channels life magic into ancient roots, bridging the canyon.', gameplayBehavior: 'Creates a temporary lane shortcut for heroes.', interactionRange: 160, cooldownSeconds: 30, isOneTime: false, altersNavigation: true, afkAllowed: true, activationCondition: 'hero_proximity', audioEffect: 'roots_grow.mp3' }
    ]
  },
  20: {
    worldName: 'Sunken Empire',
    interactionSummary: 'Change water levels to open alternate routes and flood creeps.',
    primaryType: 'water_control_valve',
    definitions: [
      { id: 'int_w20_water_gate', worldNumber: 20, type: 'water_control_valve', name: 'Abyssal Sluice Gate', description: 'Drains water from flooded ruins.', gameplayBehavior: 'Slows creeps in lane by 60% with rush of water.', interactionRange: 150, cooldownSeconds: 45, isOneTime: false, altersNavigation: true, afkAllowed: true, activationCondition: 'manual_click', audioEffect: 'water_rush.mp3' }
    ]
  },
  21: {
    worldName: 'Skyreach Dominion',
    interactionSummary: 'Activate wind lifts and moving platforms for aerial superiority.',
    primaryType: 'wind_turbine',
    definitions: [
      { id: 'int_w21_wind_lift', worldNumber: 21, type: 'wind_turbine', name: 'Zephyr Wind Lift', description: 'Spins turbine to generate updraft.', gameplayBehavior: 'Lifts projectile speeds by +50% in air corridor.', interactionRange: 180, cooldownSeconds: 20, isOneTime: false, altersNavigation: false, afkAllowed: true, activationCondition: 'hero_proximity', audioEffect: 'wind_gust.mp3' }
    ]
  },
  22: {
    worldName: 'Frostfall Citadel',
    interactionSummary: 'Melt frozen gates and redirect water into ice obstacles.',
    primaryType: 'ancient_forge',
    definitions: [
      { id: 'int_w22_thermal_forge', worldNumber: 22, type: 'ancient_forge', name: 'Glacial Thermal Crucible', description: 'Ignites thermal boiler to shatter ice barriers.', gameplayBehavior: 'Melts barricades, freeing trapped kingdom artillery.', interactionRange: 140, cooldownSeconds: 0, isOneTime: true, altersNavigation: true, afkAllowed: false, activationCondition: 'silver_cost', audioEffect: 'ice_melt.mp3' }
    ]
  },
  23: {
    worldName: 'Sands of Avarra',
    interactionSummary: 'Reveal buried structures and uncover hidden routes in sandstorms.',
    primaryType: 'ancient_switch',
    definitions: [
      { id: 'int_w23_dune_switch', worldNumber: 23, type: 'ancient_switch', name: 'Sunken Pyramid Keystone', description: 'Depresses ancient sandstone switch.', gameplayBehavior: 'Unearths buried ballista battery.', interactionRange: 150, cooldownSeconds: 0, isOneTime: true, altersNavigation: false, afkAllowed: true, activationCondition: 'hero_proximity', audioEffect: 'stone_grind.mp3' }
    ]
  },
  24: {
    worldName: 'Iron Wastes',
    interactionSummary: 'Power machinery to activate automated turret defenses.',
    primaryType: 'power_generator',
    definitions: [
      { id: 'int_w24_generator', worldNumber: 24, type: 'power_generator', name: 'Dynamo Core Prime', description: 'Overcharges boiler pressure.', gameplayBehavior: 'Powers automated scrapfire turrets along track.', interactionRange: 160, cooldownSeconds: 40, isOneTime: false, altersNavigation: false, afkAllowed: true, activationCondition: 'mana_charge', audioEffect: 'steam_blast.mp3' }
    ]
  },
  25: {
    worldName: 'Emerald Abyss',
    interactionSummary: 'Grow vines across inaccessible sections and purge toxic spores.',
    primaryType: 'spirit_shrine',
    definitions: [
      { id: 'int_w25_spore_purge', worldNumber: 25, type: 'spirit_shrine', name: 'Canopy Purifier Shrine', description: 'Burns incense cleansing the surrounding fungal air.', gameplayBehavior: 'Nullifies enemy poison aura for 15s.', interactionRange: 200, cooldownSeconds: 35, isOneTime: false, altersNavigation: false, afkAllowed: true, activationCondition: 'hero_proximity', audioEffect: 'chime.mp3' }
    ]
  },
  26: {
    worldName: 'The Dreaming Vale',
    interactionSummary: 'Choose between illusionary routes and dispel mirages.',
    primaryType: 'crystal_resonator',
    definitions: [
      { id: 'int_w26_dream_crystal', worldNumber: 26, type: 'crystal_resonator', name: 'Lucid Resonator', description: 'Strikes dream crystal to dispel phantom paths.', gameplayBehavior: 'Forces illusionary enemy splits back into single lane.', interactionRange: 170, cooldownSeconds: 30, isOneTime: false, altersNavigation: true, afkAllowed: true, activationCondition: 'manual_click', audioEffect: 'crystal_ping.mp3' }
    ]
  },
  27: {
    worldName: 'Dragonfall Highlands',
    interactionSummary: 'Activate ancient dragon monuments to rain fire on bosses.',
    primaryType: 'dragon_monument',
    definitions: [
      { id: 'int_w27_dragon_monument', worldNumber: 27, type: 'dragon_monument', name: 'Altar of the Pyre Drake', description: 'Offers tribute to summon dragon strafe.', gameplayBehavior: 'Calls down napalm strafing run over entire boss wave.', interactionRange: 220, cooldownSeconds: 60, isOneTime: false, altersNavigation: false, afkAllowed: false, activationCondition: 'manual_click', audioEffect: 'dragon_roar.mp3' }
    ]
  },
  28: {
    worldName: 'The Last Horizon',
    interactionSummary: 'Connect portals between map regions to loop creeps.',
    primaryType: 'portal_network',
    definitions: [
      { id: 'int_w28_portal', worldNumber: 28, type: 'portal_network', name: 'Reality Rift Gate', description: 'Aligns dimensional wormhole.', gameplayBehavior: 'Teleports leading creep group back to start of path.', interactionRange: 250, cooldownSeconds: 50, isOneTime: false, altersNavigation: true, afkAllowed: true, activationCondition: 'mana_charge', audioEffect: 'portal_warp.mp3' }
    ]
  },
  29: {
    worldName: 'The Crimson Frontier',
    interactionSummary: 'Repair abandoned defensive structures across trenches.',
    primaryType: 'broken_bridge',
    definitions: [
      { id: 'int_w29_trench_repair', worldNumber: 29, type: 'broken_bridge', name: 'Reinforced Trench Gate', description: 'Repairs heavy oak and iron barricade.', gameplayBehavior: 'Physically halts creep movement for 10 seconds.', interactionRange: 150, cooldownSeconds: 40, isOneTime: false, altersNavigation: true, afkAllowed: true, activationCondition: 'hero_proximity', audioEffect: 'hammer_nail.mp3' }
    ]
  },
  30: {
    worldName: 'The Moonlit Kingdom',
    interactionSummary: 'Rotate lunar mirrors to activate gates and focus lunar rays.',
    primaryType: 'astral_observatory',
    definitions: [
      { id: 'int_w30_lunar_mirror', worldNumber: 30, type: 'astral_observatory', name: 'Silver Lunar Reflector', description: 'Adjusts mirror angle towards palace gate.', gameplayBehavior: 'Unlocks radiant moonbeam vaporizing shadows.', interactionRange: 180, cooldownSeconds: 30, isOneTime: false, altersNavigation: false, afkAllowed: true, activationCondition: 'manual_click', audioEffect: 'mirror_rotate.mp3' }
    ]
  },
  31: {
    worldName: 'The Forgotten Depths',
    interactionSummary: 'Operate underwater pressure mechanisms to vent hydrothermal steam.',
    primaryType: 'water_control_valve',
    definitions: [
      { id: 'int_w31_depth_vent', worldNumber: 31, type: 'water_control_valve', name: 'Abyssal Hydro-Valve', description: 'Releases high-pressure seabed geyser.', gameplayBehavior: 'Blasts creeps with boiling water dealing 1200 damage.', interactionRange: 160, cooldownSeconds: 25, isOneTime: false, altersNavigation: false, afkAllowed: true, activationCondition: 'hero_proximity', audioEffect: 'steam_hiss.mp3' }
    ]
  },
  32: {
    worldName: 'The Shattered Heavens',
    interactionSummary: 'Reconnect floating island bridges across gravity wells.',
    primaryType: 'crystal_resonator',
    definitions: [
      { id: 'int_w32_bridge_anchor', worldNumber: 32, type: 'crystal_resonator', name: 'Graviton Pylon', description: 'Charges magnetic field pulling floating island.', gameplayBehavior: 'Creates hero deployment platform overlooking lane.', interactionRange: 170, cooldownSeconds: 0, isOneTime: true, altersNavigation: true, afkAllowed: false, activationCondition: 'mana_charge', audioEffect: 'hum_charge.mp3' }
    ]
  },
  33: {
    worldName: 'The Ashen Wilds',
    interactionSummary: 'Activate cooled lava channels to create temporary walking paths.',
    primaryType: 'ancient_forge',
    definitions: [
      { id: 'int_w33_lava_crust', worldNumber: 33, type: 'ancient_forge', name: 'Basalt Magma Siphon', description: 'Pumps water over active lava bed.', gameplayBehavior: 'Solidifies lava into playable bridge for 15s.', interactionRange: 150, cooldownSeconds: 35, isOneTime: false, altersNavigation: true, afkAllowed: true, activationCondition: 'manual_click', audioEffect: 'lava_crust.mp3' }
    ]
  },
  34: {
    worldName: 'The Golden Empire',
    interactionSummary: 'Unlock royal vaults and ancient elevators for immense riches.',
    primaryType: 'royal_lever',
    definitions: [
      { id: 'int_w34_royal_vault', worldNumber: 34, type: 'royal_lever', name: 'Imperial Vault Lever', description: 'Pulls gilded lever opening Emperor treasury.', gameplayBehavior: 'Awards +1,500 instant gold and reveals secret stage.', interactionRange: 140, cooldownSeconds: 0, isOneTime: true, altersNavigation: false, afkAllowed: false, activationCondition: 'hero_proximity', audioEffect: 'vault_open.mp3' }
    ]
  },
  35: {
    worldName: 'The Hollow Gardens',
    interactionSummary: 'Restore enchanted garden machinery to spray life pollen.',
    primaryType: 'guardian_statue',
    definitions: [
      { id: 'int_w35_garden_pump', worldNumber: 35, type: 'guardian_statue', name: 'Chlorophyll Statue Fountain', description: 'Clears overgrown weeds from magical pump.', gameplayBehavior: 'Sprays invigorating mist healing bastion by +5 lives.', interactionRange: 160, cooldownSeconds: 60, isOneTime: false, altersNavigation: false, afkAllowed: true, activationCondition: 'hero_proximity', audioEffect: 'water_trickle.mp3' }
    ]
  },
  36: {
    worldName: 'The Eternal Archive',
    interactionSummary: 'Solve rune sequence interactions to unlock forbidden grimoires.',
    primaryType: 'rune_pedestal',
    definitions: [
      { id: 'int_w36_rune_puzzle', worldNumber: 36, type: 'rune_pedestal', name: 'Codex Pedestal Triad', description: 'Aligns arcane glyphs in correct order.', gameplayBehavior: 'Empowers all allied spells with zero cooldown for 8s.', interactionRange: 180, cooldownSeconds: 45, isOneTime: false, altersNavigation: false, afkAllowed: false, activationCondition: 'manual_click', audioEffect: 'rune_glow.mp3' }
    ]
  },
  37: {
    worldName: 'The Dragon Throne',
    interactionSummary: 'Activate ancient dragon seals to bind the awakened wyrms.',
    primaryType: 'dragon_monument',
    definitions: [
      { id: 'int_w37_throne_seal', worldNumber: 37, type: 'dragon_monument', name: 'Drakoryn Sovereign Seal', description: 'Channels magic into the coronation obelisk.', gameplayBehavior: 'Weakens dragon bosses, stripping 30% armor and immunity.', interactionRange: 200, cooldownSeconds: 40, isOneTime: false, altersNavigation: false, afkAllowed: true, activationCondition: 'hero_proximity', audioEffect: 'seal_chime.mp3' }
    ]
  },
  38: {
    worldName: 'The Origin Realm',
    interactionSummary: 'Align ancient world fragments to stabilize reality continuum.',
    primaryType: 'crystal_resonator',
    definitions: [
      { id: 'int_w38_origin_core', worldNumber: 38, type: 'crystal_resonator', name: 'Origin Core Fragment', description: 'Re-aligns the foundational core of Eternia.', gameplayBehavior: 'Restores the battlefield, staggering all enemies for 5 seconds.', interactionRange: 250, cooldownSeconds: 90, isOneTime: false, altersNavigation: false, afkAllowed: true, activationCondition: 'manual_click', audioEffect: 'cosmic_resonance.mp3' }
    ]
  }
};

// State tracker helper
export function executeWorldInteraction(
  definition: WorldInteractionDefinition,
  currentState?: MapInteractionState
): { success: boolean; updatedState: MapInteractionState; rewardSummary?: string } {
  const now = Date.now();
  if (currentState && currentState.completed && definition.isOneTime) {
    return { success: false, currentState } as any;
  }
  if (currentState && currentState.remainingCooldown > 0) {
    return { success: false, currentState } as any;
  }

  const newState: MapInteractionState = {
    interactionId: definition.id,
    isActivated: true,
    lastActivatedAt: now,
    remainingCooldown: definition.cooldownSeconds,
    completed: definition.isOneTime
  };

  return {
    success: true,
    updatedState: newState,
    rewardSummary: definition.rewardSummary
  };
}
