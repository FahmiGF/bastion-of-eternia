import { QuestDefinition } from '../types/game';

export const QUESTS_DATA: QuestDefinition[] = [
  {
    id: 'quest_smith_iron_vanguard',
    title: 'Reinforcing the Bastion Line',
    npcId: 'eldric_smith',
    type: 'story',
    description: 'Defend against the advancing horde and clear 50 combat waves to gather salvageable demonite.',
    targetCount: 50,
    progressType: 'waves_cleared',
    rewards: {
      silver: 1200,
      gems: 50,
      scrolls: 2,
      equipmentId: 'weapon_titan_claymore'
    }
  },
  {
    id: 'quest_mira_volatile_brew',
    title: "The Alchemist's Masterwork",
    npcId: 'mira_alchemist',
    type: 'crafting',
    description: 'Deploy battle supplies in intense combat: use 10 consumables during matches.',
    targetCount: 10,
    progressType: 'consumables_used',
    rewards: {
      silver: 800,
      gems: 40,
      scrolls: 1,
      equipmentId: 'amulet_astral_pendant'
    }
  },
  {
    id: 'quest_kael_forgotten_monarch',
    title: 'Echoes of the Nameless King',
    npcId: 'kael_archivist',
    type: 'secret',
    description: 'Unearth ancient secrets by finding 3 secret relics or hidden lore caches.',
    targetCount: 3,
    progressType: 'secrets_found',
    rewards: {
      silver: 2500,
      gems: 100,
      scrolls: 5,
      relicId: 'forgotten_crown'
    }
  },
  {
    id: 'quest_valerius_boss_slayer',
    title: 'Apex Predator of the Horde',
    npcId: 'commander_valerius',
    type: 'boss_hunt',
    description: 'Slay 8 elite Chapter Bosses to break the demon general hierarchy.',
    targetCount: 8,
    progressType: 'bosses_slain',
    rewards: {
      silver: 3000,
      gems: 150,
      scrolls: 3,
      equipmentId: 'armor_bastion_plate'
    }
  },
  {
    id: 'quest_torvald_fusion_mastery',
    title: 'Clockwork Resonance',
    npcId: 'torvald_tinker',
    type: 'mastery',
    description: 'Evolve or fuse 5 specialized siege towers during campaign combat.',
    targetCount: 5,
    progressType: 'towers_evolved',
    rewards: {
      silver: 2000,
      gems: 80,
      scrolls: 2,
      equipmentId: 'ring_chronos_band'
    }
  },
  {
    id: 'quest_seraphina_shatter_wrath',
    title: 'Purifying the Void Taint',
    npcId: 'seraphina_oracle',
    type: 'mastery',
    description: 'Trigger 25 elemental Shatter or Electrocute detonations against demonic ranks.',
    targetCount: 25,
    progressType: 'shatters_triggered',
    rewards: {
      silver: 1500,
      gems: 60,
      scrolls: 2,
      relicId: 'aegis_of_the_dawn'
    }
  },
  {
    id: 'quest_fenrick_daily_bounty',
    title: "Shadowbroker's Daily Delivery",
    npcId: 'fenrick_merchant',
    type: 'daily',
    description: 'Clear 20 waves in any difficulty mode to fulfill contraband contracts.',
    targetCount: 20,
    progressType: 'waves_cleared',
    rewards: {
      silver: 1000,
      gems: 50,
      scrolls: 1
    }
  },
  {
    id: 'quest_sylas_void_hunter',
    title: 'Stalking the Hollow Serpent',
    npcId: 'sylas_wanderer',
    type: 'boss_hunt',
    description: 'Hunt down and defeat 3 Abyssal bosses.',
    targetCount: 3,
    progressType: 'bosses_slain',
    rewards: {
      silver: 2200,
      gems: 90,
      scrolls: 2,
      relicId: 'heart_of_the_abyss'
    }
  }
];
