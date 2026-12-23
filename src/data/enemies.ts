import { EnemyDefinition } from '../types/game';

export const ENEMIES_DATA: Record<string, EnemyDefinition> = {
  // Tier 1: Goblin
  goblin: {
    id: 'goblin',
    name: 'Goblin Scout',
    tier: 1,
    maxHp: 28,
    speed: 75,
    rewardGold: 2,
    livesCost: 1,
    size: 14,
    color: '#84cc16',
    icon: '👺',
    lore: 'Lowly front-line raiders from the crags. Weak individually, but deadly in sudden swarms if rapid-firing defenses are not established early.',
    weakness: 'Vulnerable to rapid-fire archery, militia squires, and small splash damage.',
  },

  // Tier 2: Skeleton (Pops into 2 Goblins)
  skeleton: {
    id: 'skeleton',
    name: 'Undead Skeleton',
    tier: 2,
    maxHp: 65,
    speed: 65,
    rewardGold: 4,
    livesCost: 2,
    size: 16,
    color: '#e2e8f0',
    icon: '💀',
    lore: 'Resurrected foot soldiers of fallen kingdoms. Their cursed bone frames shatter upon fatal blows, giving birth to scurrying goblin scavengers.',
    weakness: 'Holy damage deals 1.5x damage. Piercing arrows and blunt artillery crumble bones quickly.',
    splitsInto: {
      enemyId: 'goblin',
      count: 2
    }
  },

  // Tier 3: Orc Warrior (Pops into 2 Skeletons)
  orc: {
    id: 'orc',
    name: 'Orc Marauder',
    tier: 3,
    maxHp: 160,
    speed: 52,
    rewardGold: 8,
    livesCost: 4,
    size: 20,
    color: '#15803d',
    icon: '👹',
    armor: 20,
    lore: 'Brutal war-bands forged in iron quarries. Their thick hide shrugs off minor physical blows. When killed, their thrall skeletons rise to continue the march.',
    weakness: 'Crossbow piercing bolts and magic attacks bypass their thick natural armor.',
    splitsInto: {
      enemyId: 'skeleton',
      count: 2
    }
  },

  // Tier 4: Dark Knight (Armored, Pops into 2 Orcs)
  dark_knight: {
    id: 'dark_knight',
    name: 'Dark Knight',
    tier: 4,
    maxHp: 380,
    speed: 44,
    rewardGold: 16,
    livesCost: 8,
    size: 24,
    color: '#334155',
    icon: '🛡️',
    armor: 50, // reduces physical damage by 50%
    lore: 'Corrupted paladins clad in impenetrable black cursed plate mail. Standard arrows and blades bounce harmlessly against their armor.',
    weakness: 'Magic damage completely ignores their 50% physical armor! Acid and Shatter combos melt them.',
    splitsInto: {
      enemyId: 'orc',
      count: 2
    }
  },

  // Tier 5: Wraith (Ghost / Ethereal, Physical Immune, Pops into 2 Dark Knights)
  wraith: {
    id: 'wraith',
    name: 'Spectral Wraith',
    tier: 5,
    maxHp: 750,
    speed: 58,
    rewardGold: 32,
    livesCost: 15,
    size: 26,
    color: '#a855f7',
    icon: '👻',
    physicalImmune: true, // Only Magic, Holy, Fire, True damage can hit!
    lore: 'Ethereal horrors drifting between the mortal veil. Physical swords and ordinary arrows pass cleanly through their spectral mist with zero effect.',
    weakness: 'ABSOLUTELY IMMUNE to physical attacks! Requires Mage, Archmage, Paladin, Cleric, or Demon fire.',
    splitsInto: {
      enemyId: 'dark_knight',
      count: 2
    }
  },

  // Special: Shadow Rogue (Camo/Stealth)
  shadow_rogue: {
    id: 'shadow_rogue',
    name: 'Shadow Rogue',
    tier: 3,
    maxHp: 140,
    speed: 85,
    rewardGold: 10,
    livesCost: 3,
    size: 16,
    color: '#1e1b4b',
    icon: '🥷',
    isStealth: true,
    lore: 'Infiltrators cloaked in void shadows. Towers without stealth detection will completely ignore them as they sprint toward the inner gate.',
    weakness: 'Requires Camo Detection (Archer Path 3, Ranger Elf, Paladin Aura, or Ranger Captain).',
    splitsInto: {
      enemyId: 'goblin',
      count: 3
    }
  },

  // Special: Wyvern (Flying - bypasses melee blockers)
  wyvern: {
    id: 'wyvern',
    name: 'Drakon Wyvern',
    tier: 4,
    maxHp: 320,
    speed: 70,
    rewardGold: 18,
    livesCost: 6,
    size: 22,
    color: '#0284c7',
    icon: '🐉',
    isFlying: true,
    lore: 'Winged beasts soaring above the canopy. Ground-based Barracks soldiers cannot intercept them. Requires ranged archers or aerial spells.',
    weakness: 'Cannot be blocked by soldiers. Sky Marksman Archer and Ballista flak bolts deal bonus anti-air damage.',
    splitsInto: {
      enemyId: 'goblin',
      count: 4
    }
  },

  // Special: Shieldbearer (Protective Aura)
  shieldbearer: {
    id: 'shieldbearer',
    name: 'Shieldbearer Ogre',
    tier: 4,
    maxHp: 520,
    speed: 40,
    rewardGold: 22,
    livesCost: 8,
    size: 26,
    color: '#b45309',
    icon: '🛡️',
    armor: 40,
    lore: 'Colossal ogres carrying fortress gates as mobile barricades. Radiates a protective shield aura to nearby creeps.',
    weakness: 'Heavy siege artillery and catastrophic magic rifts shatter their defensive formation.',
    splitsInto: {
      enemyId: 'orc',
      count: 1
    }
  },

  // Special: Necromancer (Spawns Skeletons)
  necromancer: {
    id: 'necromancer',
    name: 'Abyssal Necromancer',
    tier: 4,
    maxHp: 420,
    speed: 42,
    rewardGold: 25,
    livesCost: 10,
    size: 22,
    color: '#6b21a8',
    icon: '🧙‍♂️',
    magicShield: 30,
    lore: 'Cursed sorcerers chanting death rites as they march, steadily summoning fresh skeletons from the dirt.',
    weakness: 'Eliminate immediately using sniper target priority set to "Strong" or "First". Holy Smite banishes them.',
    splitsInto: {
      enemyId: 'skeleton',
      count: 3
    }
  },

  // ==================== BOSSES ====================
  troll_king: {
    id: 'troll_king',
    name: 'Troll King Grendel',
    tier: 5,
    maxHp: 3200,
    speed: 32,
    rewardGold: 150,
    livesCost: 25,
    size: 38,
    color: '#166534',
    icon: '👑',
    isBoss: true,
    armor: 30,
    lore: 'Ancient sovereign of the northern caverns. Possesses massive stone clubs and continuous natural vitality regeneration.',
    weakness: 'Focus fire with Champion duelist or Elven Sniper set to Strong. Apply Fire to suppress regeneration.',
    splitsInto: {
      enemyId: 'orc',
      count: 4
    }
  },

  corrupted_treant: {
    id: 'corrupted_treant',
    name: 'Yggdras the Blighted Ancient',
    tier: 5,
    maxHp: 4500,
    speed: 26,
    rewardGold: 200,
    livesCost: 35,
    size: 42,
    color: '#15803d',
    icon: '🌲',
    isBoss: true,
    armor: 45,
    lore: 'An ancient guardian of the Sylvan Canopy infected by abyssal rot. Crushes battle lines beneath suffocating thorn roots.',
    weakness: 'Vulnerable to Fire damage (Burn deals 2x damage). Chainsaw Ballistas and Fireball Mages shred bark armor.',
    splitsInto: {
      enemyId: 'orc',
      count: 3
    }
  },

  lich_lord: {
    id: 'lich_lord',
    name: 'Lich Lord Malakor',
    tier: 5,
    maxHp: 5800,
    speed: 30,
    rewardGold: 250,
    livesCost: 50,
    size: 40,
    color: '#581c87',
    icon: '☠️',
    isBoss: true,
    magicShield: 50,
    lore: 'Master of necromantic arts encased in frozen necrotic frost. Emits a chilling barrier absorbing spells.',
    weakness: 'Shatter Combo! Freeze with Blizzard then strike with True/Holy physical blows to break his phylactery.',
    splitsInto: {
      enemyId: 'wraith',
      count: 2
    }
  },

  dragon_tyrant: {
    id: 'dragon_tyrant',
    name: 'Ignis the Dragon Tyrant',
    tier: 5,
    maxHp: 11000,
    speed: 36,
    rewardGold: 500,
    livesCost: 75,
    size: 46,
    color: '#dc2626',
    icon: '🐲',
    isBoss: true,
    isFlying: true,
    armor: 35,
    lore: 'Winged calamity of the Nether. Soars across defenses unleashing torrents of infernal fire breath that burn through live barriers.',
    weakness: 'Anti-air Ballistas, Dragonbane Arrows, and Lord Commander Crown Aegis barrier.',
    splitsInto: {
      enemyId: 'wyvern',
      count: 4
    }
  },

  leviathan_king: {
    id: 'leviathan_king',
    name: 'Tiamat Deep Leviathan',
    tier: 5,
    maxHp: 16000,
    speed: 30,
    rewardGold: 750,
    livesCost: 90,
    size: 48,
    color: '#0369a1',
    icon: '🦑',
    isBoss: true,
    armor: 30,
    magicShield: 40,
    lore: 'Primeval titan of the Abyssal Trenches summoned by the planetary convergence. Drags ships and bastions beneath crushing tidal depths.',
    weakness: 'Electrocute combo! Combine Tideborne wet status with Stormforged lightning for devastating 2.5x critical stuns.',
    splitsInto: {
      enemyId: 'wraith',
      count: 3
    }
  },

  archdemon: {
    id: 'archdemon',
    name: 'Archdemon Baalor',
    tier: 5,
    maxHp: 24000,
    speed: 28,
    rewardGold: 1000,
    livesCost: 100,
    size: 52,
    color: '#7f1d1d',
    icon: '👿',
    isBoss: true,
    armor: 40,
    lore: 'The apex lord of Pandemonium. His mere arrival cracks open the foundations of the world with extinction-level hellfire.',
    weakness: 'Requires Tier 5 sovereign towers (Immortal Bastion, Archmage Singularity, Last Stand Champion).',
    splitsInto: {
      enemyId: 'wraith',
      count: 4
    }
  }
};

import { BESTIARY_DATA } from './bestiary';
Object.assign(ENEMIES_DATA, BESTIARY_DATA);

import { BOSS_ARCHIVE_DATA } from './bosses';
for (const [bossId, b] of Object.entries(BOSS_ARCHIVE_DATA)) {
  if (!ENEMIES_DATA[bossId]) {
    ENEMIES_DATA[bossId] = {
      id: b.id,
      name: `${b.name}, ${b.title}`,
      tier: 5,
      maxHp: b.maxHp,
      speed: b.speed,
      rewardGold: 1000,
      livesCost: 50,
      size: 45,
      color: '#9333ea',
      icon: b.icon,
      isBoss: true,
      armor: b.armor,
      magicShield: b.magicShield,
      lore: b.lore,
      weakness: `Phase transitions at 75%, 50%, 25% HP. Elemental affinity: ${b.elementalAffinity}`
    };
  }
}


