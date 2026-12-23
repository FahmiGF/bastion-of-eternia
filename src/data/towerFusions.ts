import { TowerEvolution, TowerFusionRecipe } from '../types/game';

export const TOWER_FUSIONS_DATA: Record<string, TowerFusionRecipe> = {
  fusion_tempest_furnace: {
    id: 'fusion_tempest_furnace',
    name: 'Tempest Furnace',
    towerAId: 'ember_cannon',
    towerBId: 'stormcaller',
    resultTowerId: 'tempest_furnace',
    requiredTier: 3,
    costGold: 1200,
    description: 'Combines the intense pyroclastic heat of the Ember Cannon with electric currents of the Stormcaller, erupting superheated plasma storm clouds across the track.',
    icon: '🌋'
  },
  fusion_glacial_arcanum: {
    id: 'fusion_glacial_arcanum',
    name: 'Glacial Arcanum',
    towerAId: 'frost_witch',
    towerBId: 'chrono_tower',
    resultTowerId: 'glacial_arcanum',
    requiredTier: 3,
    costGold: 1350,
    description: 'Fuses freezing cryogenic frost with temporal chronomancy, creating absolute zero pockets that stop creep movement completely.',
    icon: '❄️'
  },
  fusion_titan_siege_engine: {
    id: 'fusion_titan_siege_engine',
    name: 'Titan Siege Engine',
    towerAId: 'ballista',
    towerBId: 'iron_golem',
    resultTowerId: 'titan_siege_engine',
    requiredTier: 3,
    costGold: 1400,
    description: 'Mounts a colossal hydraulic balistraria onto a living iron construct, bombarding the entire battlefield with armor-shattering kinetic slugs.',
    icon: '⚙️'
  },
  fusion_blightheart_spire: {
    id: 'fusion_blightheart_spire',
    name: 'Blightheart Spire',
    towerAId: 'necromancer',
    towerBId: 'alchemist_lab',
    resultTowerId: 'blightheart_spire',
    requiredTier: 3,
    costGold: 1300,
    description: 'Combines profane necromancy with unstable bio-alchemy. Enemies that die near this spire explode into noxious spore clouds that resurrect as plague shades.',
    icon: '☣️'
  },
  fusion_radiant_sanctuary: {
    id: 'fusion_radiant_sanctuary',
    name: 'Radiant Sanctuary',
    towerAId: 'sun_priestess',
    towerBId: 'paladin',
    resultTowerId: 'radiant_sanctuary',
    requiredTier: 3,
    costGold: 1500,
    description: 'Erects an impenetrable holy dome blessed by the Sun Order. Continuously regenerates castle lives, purges debuffs, and disintegrates demonic units.',
    icon: '🏛️'
  }
};

export const TOWER_EVOLUTIONS_DATA: TowerEvolution[] = [
  {
    baseTowerId: 'ember_cannon',
    evolvedTowerId: 'dragonfire_cannon',
    requiredLevel: 10,
    costSilver: 2500,
    requiredMaterial: { id: 'dragon_scale', count: 5 }
  },
  {
    baseTowerId: 'dragonfire_cannon',
    evolvedTowerId: 'dragonheart_citadel',
    requiredLevel: 20,
    costSilver: 5000,
    requiredMaterial: { id: 'phoenix_feather', count: 2 }
  },
  {
    baseTowerId: 'squire',
    evolvedTowerId: 'grand_paladin',
    requiredLevel: 10,
    costSilver: 2000,
    requiredMaterial: { id: 'iron_ore', count: 10 }
  },
  {
    baseTowerId: 'archer',
    evolvedTowerId: 'astral_sharpshooter',
    requiredLevel: 10,
    costSilver: 2200,
    requiredMaterial: { id: 'ether_dust', count: 8 }
  }
];
