import { CodexCategory, CodexEntry } from '../types/game';
import { BESTIARY_DATA } from './bestiary';
import { BOSS_ARCHIVE_DATA } from './bosses';
import { TOWERS_DATA } from './towers';
import { TOWER_SPELLS_DATA } from './spells';
import { BATTLE_POTIONS_DATA } from './potions';
import { TOWER_SKINS_DATA, THEMED_COLLECTIONS } from './towerSkins';
import { CAMPAIGN_WORLDS } from './campaignWorlds';
import { SECRET_RELICS_DATA } from './secrets';
import { HEROES_DATA } from './heroes';
import { NPCS_DATA } from './npcs';

export const CODEX_CATEGORIES: { id: CodexCategory; title: string; icon: string; description: string }[] = [
  { id: 'bestiary', title: 'Grand Bestiary', icon: '📖👹', description: 'Catalog of 50 common, advanced, and elite monsters across Eternia.' },
  { id: 'bosses', title: 'Eternal Boss Archive', icon: '👑☠️', description: 'The 30 supreme world, secret, and additional boss titans.' },
  { id: 'towers', title: 'Tower Arsenal', icon: '🏰🏹', description: 'Over 80 unique defensive structures and war machines.' },
  { id: 'skins', title: 'Cosmetic Wardrobe', icon: '🎨✨', description: '15 themed skin collections across all rarities.' },
  { id: 'spells', title: 'Tower Spellbook', icon: '📜✨', description: '30+ tower-specific spellbooks with 3 upgrade branches.' },
  { id: 'potions', title: 'Battle Alchemy', icon: '🧪⚗️', description: '10 player consumables and 10 tower catalyst potions.' },
  { id: 'atlas', title: 'Atlas of Eternia', icon: '🗺️🌍', description: '12 campaign worlds spanning 144 tactical battlegrounds.' },
  { id: 'relics', title: 'Relics & Curios', icon: '🏺💎', description: 'Secret artifacts uncovering forgotten magical arts.' },
  { id: 'heroes', title: 'Commanders Roster', icon: '🛡️⚔️', description: '12 playable heroes with unique movement and abilities.' },
  { id: 'npcs', title: 'Citadel Guilds', icon: '🏛️🤝', description: '10 Citadel NPCs, quest givers, and artisans.' },
  { id: 'secrets', title: 'Mysteries & Puzzles', icon: '🗝️🔍', description: 'Hidden chambers, environmental detonation triggers, and altars.' },
  { id: 'achievements', title: 'Hall of Trophies', icon: '🏆🎖️', description: 'Milestone achievements and kingdom commendations.' },
  { id: 'materials', title: 'Crafting & Forging', icon: '🔨⚙️', description: 'Blacksmithing, Alchemy, Rune Workshops, and Relic Forges.' },
  { id: 'music', title: 'Orchestral Score', icon: '🎵🎻', description: 'Dynamic battle soundtracks and unique boss combat themes.' },
  { id: 'lore', title: 'Annals of Creation', icon: '📜🌌', description: 'The historical chronology, dynasties, and the First Cataclysm.' }
];

export function generateCodexEntries(): CodexEntry[] {
  const entries: CodexEntry[] = [];

  // 1. Bestiary
  for (const [id, mob] of Object.entries(BESTIARY_DATA)) {
    entries.push({
      id: `codex_bestiary_${id}`,
      category: 'bestiary',
      title: mob.name,
      subtitle: `${mob.classification.replace('_', ' ').toUpperCase()} • HP ${mob.maxHp}`,
      icon: mob.icon,
      description: mob.loreBackground || mob.lore || 'Ancient beast of Eternia.',
      isUnlocked: true,
      details: {
        affinity: mob.elementalAffinity,
        weakness: mob.weakness,
        resistances: mob.resistances,
        abilities: mob.specialAbilities
      }
    });
  }

  // 2. Bosses
  for (const [id, boss] of Object.entries(BOSS_ARCHIVE_DATA)) {
    entries.push({
      id: `codex_boss_${id}`,
      category: 'bosses',
      title: `${boss.name}, ${boss.title}`,
      subtitle: `${boss.category.replace('_', ' ').toUpperCase()} • HP ${boss.maxHp}`,
      icon: boss.icon,
      description: boss.lore,
      isUnlocked: true,
      details: {
        affinity: boss.elementalAffinity,
        phasesCount: boss.phases.length,
        music: boss.musicTrack,
        intro: boss.introDialogue
      }
    });
  }

  // 3. Towers
  for (const [id, tower] of Object.entries(TOWERS_DATA)) {
    entries.push({
      id: `codex_tower_${id}`,
      category: 'towers',
      title: tower.name,
      subtitle: `${tower.rarity.toUpperCase()} ${tower.class.toUpperCase()} • Cost ${tower.baseCost}g`,
      icon: tower.icon,
      description: tower.description,
      isUnlocked: true,
      details: {
        faction: tower.faction,
        race: tower.race,
        baseDmg: tower.baseStats.damage,
        range: tower.baseStats.range
      }
    });
  }

  // 4. Skins
  for (const [id, skin] of Object.entries(TOWER_SKINS_DATA)) {
    entries.push({
      id: `codex_skin_${id}`,
      category: 'skins',
      title: skin.name,
      subtitle: `${skin.rarity.toUpperCase()} • Theme: ${skin.theme}`,
      icon: skin.icon,
      description: skin.loreDescription,
      isUnlocked: true,
      details: {
        towerId: skin.towerId,
        costTokens: skin.costTokens
      }
    });
  }

  // 5. Spells
  for (const [id, spell] of Object.entries(TOWER_SPELLS_DATA)) {
    entries.push({
      id: `codex_spell_${id}`,
      category: 'spells',
      title: spell.name,
      subtitle: `Tower: ${spell.towerId} • CD ${spell.baseCooldown}s`,
      icon: spell.icon,
      description: spell.description,
      isUnlocked: true,
      details: {
        branches: Object.keys(spell.branches)
      }
    });
  }

  // 6. Potions
  for (const [id, pot] of Object.entries(BATTLE_POTIONS_DATA)) {
    entries.push({
      id: `codex_pot_${id}`,
      category: 'potions',
      title: pot.name,
      subtitle: `${pot.type.toUpperCase()} • ${pot.rarity.toUpperCase()}`,
      icon: pot.icon,
      description: pot.description,
      isUnlocked: true,
      details: {
        duration: pot.duration,
        costSilver: pot.costSilver
      }
    });
  }

  // 7. Atlas
  for (const world of CAMPAIGN_WORLDS) {
    entries.push({
      id: `codex_atlas_${world.id}`,
      category: 'atlas',
      title: `World ${world.worldNumber}: ${world.name}`,
      subtitle: world.subtitle,
      icon: world.icon,
      description: world.lore,
      isUnlocked: true,
      details: {
        stagesCount: world.stagesCount
      }
    });
  }

  // 8. Relics
  for (const relic of Object.values(SECRET_RELICS_DATA)) {
    entries.push({
      id: `codex_relic_${relic.id}`,
      category: 'relics',
      title: relic.name,
      subtitle: 'Ancient Relic',
      icon: relic.icon,
      description: relic.lore,
      isUnlocked: true,
      details: {
        effect: relic.effectDescription,
        discovery: relic.discoveryMethod
      }
    });
  }

  // 9. Heroes
  for (const [id, hero] of Object.entries(HEROES_DATA)) {
    entries.push({
      id: `codex_hero_${id}`,
      category: 'heroes',
      title: `${hero.name}, ${hero.title}`,
      subtitle: `Hero Commander • ${hero.faction.toUpperCase()}`,
      icon: hero.icon,
      description: hero.description,
      isUnlocked: true,
      details: {
        faction: hero.faction,
        race: hero.race,
        signature: hero.signatureAbility.name,
        ultimate: hero.ultimateAbility.name,
        third: hero.thirdAbility ? hero.thirdAbility.name : 'None'
      }
    });
  }

  // 10. NPCs
  for (const [id, npc] of Object.entries(NPCS_DATA)) {
    entries.push({
      id: `codex_npc_${id}`,
      category: 'npcs',
      title: `${npc.name}, ${npc.title}`,
      subtitle: `Role: ${npc.role.toUpperCase()}`,
      icon: npc.icon,
      description: npc.greeting,
      isUnlocked: true,
      details: {
        dialoguesCount: npc.dialogues.length
      }
    });
  }

  // 11. Secrets
  entries.push({
    id: 'codex_secret_1',
    category: 'secrets',
    title: 'The Catacomb Altar',
    subtitle: 'Hidden Shrine Mechanism',
    icon: '🗝️',
    description: 'Trigger all 4 mana crystals simultaneously to reveal the path to The Nameless Architect.',
    isUnlocked: true
  });
  entries.push({
    id: 'codex_secret_2',
    category: 'secrets',
    title: 'Detonation Barrel Chaining',
    subtitle: 'Tactical Battlefield Trap',
    icon: '🛢️💥',
    description: 'Striking explosive barrels ignites adjacent fuel caches, devastating marching boss escorts.',
    isUnlocked: true
  });

  // 12. Achievements
  entries.push({
    id: 'codex_ach_1',
    category: 'achievements',
    title: 'Sovereign Defender',
    subtitle: 'Kingdom Honor Award',
    icon: '🏆',
    description: 'Complete all 12 Campaign Worlds on Nightmare difficulty with zero castle damage.',
    isUnlocked: true
  });

  // 13. Materials
  entries.push({
    id: 'codex_mat_1',
    category: 'materials',
    title: 'Astral Ingot & Dragon Scale',
    subtitle: 'Legendary Crafting Components',
    icon: '🔨💎',
    description: 'Harvested from World Boss drops and smelted at the Relic Forge for mythic commander equipment.',
    isUnlocked: true
  });

  // 14. Music
  entries.push({
    id: 'codex_music_1',
    category: 'music',
    title: 'Symphony of the Bastion',
    subtitle: 'Original Orchestral Themes',
    icon: '🎵🎻',
    description: 'Features 30 custom adaptive battle tracks and dynamic boss transition motifs.',
    isUnlocked: true
  });

  // 15. Lore
  entries.push({
    id: 'codex_lore_1',
    category: 'lore',
    title: 'The First Cataclysm & The Sundering',
    subtitle: 'Genesis of the Fractured World',
    icon: '📜🌌',
    description: 'Before time began, the Eternity Nexus anchored 12 parallel realms until the Great Void Incursion shattered reality.',
    isUnlocked: true
  });

  return entries;
}

export function getCodexCompletionStats(): { totalEntries: number; categoryCounts: Record<string, number> } {
  const entries = generateCodexEntries();
  const categoryCounts: Record<string, number> = {};

  for (const e of entries) {
    categoryCounts[e.category] = (categoryCounts[e.category] || 0) + 1;
  }

  return {
    totalEntries: entries.length,
    categoryCounts
  };
}
