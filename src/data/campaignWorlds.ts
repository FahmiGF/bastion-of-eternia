import { CampaignWorld, CampaignWorldStage } from '../types/game';
import { EXPANSION_5_CAMPAIGN_WORLDS } from './expansion5Campaign';

const WORLD_NAMES: { id: string; name: string; subtitle: string; color: string; icon: string; bossId: string; lore: string }[] = [
  { id: 'world_1', name: 'Emerald Frontier', subtitle: 'The Outskirts of the Realm', color: '#10b981', icon: '🌲', bossId: 'goblin_king', lore: 'Rolling meadows and woodland clearings where rogue goblin raiding parties test the kingdom borders.' },
  { id: 'world_2', name: 'Crimson Dominion', subtitle: 'Calderas of the Netherfire', color: '#ef4444', icon: '🌋', bossId: 'ignaroth', lore: 'Ashen wastelands where molten rivers flow from active volcano vents under the rule of Ignaroth.' },
  { id: 'world_3', name: 'Frozen Expanse', subtitle: 'The Glacial Permafrost', color: '#06b6d4', icon: '❄️', bossId: 'glaciera', lore: 'Endless subzero tundra where ice-encased armies march under Queen Glaciera chilling command.' },
  { id: 'world_4', name: 'Abyssal Kingdom', subtitle: 'Sunken Trenches of the Deep', color: '#0284c7', icon: '🌊', bossId: 'vorthuun', lore: 'Sunken coral temples and deep marine trenches ruled by King Vorthuun tidal monstrosities.' },
  { id: 'world_5', name: 'Verdant Depths', subtitle: 'Primeval Old-Growth Jungle', color: '#15803d', icon: '🌿', bossId: 'elder_myrwood', lore: 'Choking briar thickets where ancient plant titans have reclaimed the stone roads of man.' },
  { id: 'world_6', name: 'Forgotten Empire', subtitle: 'The Sunken Imperial Capital', color: '#64748b', icon: '🏛️', bossId: 'emperor_kaeldrin', lore: 'Ruined marble acropolises where Emperor Kaeldrin entombed legions march once more.' },
  { id: 'world_7', name: 'Shattered Dimension', subtitle: 'The Fractured Continuum', color: '#8b5cf6', icon: '🌀', bossId: 'chronovex', lore: 'Torn rifts where past, present, and alternate realities collide in dangerous temporal waves.' },
  { id: 'world_8', name: 'Astral Frontier', subtitle: 'The Starlight Heavens', color: '#6366f1', icon: '✨', bossId: 'astral_devourer', lore: 'Floating celestial sanctums near the cosmic boundary where star entities feed on magical rays.' },
  { id: 'world_9', name: 'Cursed Wastes', subtitle: 'The Desolation of Necromancy', color: '#581c87', icon: '💀', bossId: 'malgrath', lore: 'Bleached ossuaries and haunted catacombs ruled by Malgrath and necrotic soul reapers.' },
  { id: 'world_10', name: 'Solar Citadel', subtitle: 'The Blazing Sun Sanctuaries', color: '#eab308', icon: '☀️', bossId: 'solarius_prime', lore: 'Golden bastions perched high on desert cliffs, scorching invaders with concentrated sunlight.' },
  { id: 'world_11', name: 'Clockwork Dominion', subtitle: 'The Steamwork Megastructure', color: '#b45309', icon: '⚙️', bossId: 'clockwork_god', lore: 'Sprawling iron factories with continuous conveyor belts and automated gearwork legions.' },
  { id: 'world_12', name: "Eternity's End", subtitle: 'The Final Bastion of Reality', color: '#ec4899', icon: '♾️', bossId: 'eternitys_echo', lore: 'The edge of creation where all timelines dissolve and the ultimate fate of the universe is decided.' }
];

const MODIFIERS = [
  'None',
  'Nightfall (Creeps gain +15% move speed)',
  'Arcane Storm (Magic towers deal +25% damage)',
  'Iron Rain (Creeps have +20 physical armor)',
  'Chrono Distortion (Ability cooldowns altered)',
  'Blood Tide (Creeps regenerate 5 HP per second)',
  'Dense Fog (Tower attack range reduced by 15%)',
  'Solar Flare (Holy damage doubled)',
  'Glacial Gale (Creeps move 20% slower but are immune to freeze)',
  'Void Echo (Defeated creeps spawn mini wisps)',
  'Seismic Tremor (Artillery splash radius doubled)',
  'Boss Apex Encounter (Boss summons elite escorts)'
];

const BASE_WORLDS: CampaignWorld[] = WORLD_NAMES.map((w, wIdx) => {
  const worldNum = wIdx + 1;
  const stages: CampaignWorldStage[] = [];

  for (let s = 1; s <= 12; s++) {
    const isBossStage = s === 12;
    const isMidBoss = s === 6;
    const modifier = MODIFIERS[(s - 1) % MODIFIERS.length];

    stages.push({
      id: `${w.id}_stage_${s}`,
      worldId: w.id,
      stageNumber: s,
      name: isBossStage ? `${w.name} Apex: ${w.bossId}` : `${w.name} - Stage ${worldNum}-${s}`,
      description: isBossStage
        ? `Final showdown against the supreme master of ${w.name}: ${w.bossId}!`
        : `Defend the sector against advancing waves with modifier: ${modifier}`,
      wavesCount: isBossStage ? 20 : isMidBoss ? 16 : 10 + (s % 5),
      mapId: `map_w${worldNum}_s${s}`,
      modifier: modifier !== 'None' ? modifier : undefined,
      bossEnemyId: isBossStage ? w.bossId : undefined,
      rewards: {
        silver: 150 + worldNum * 50 + s * 20,
        gems: isBossStage ? 50 + worldNum * 10 : 5 + worldNum * 2,
        exp: 200 + worldNum * 60 + s * 15,
        tokens: isBossStage ? 40 + worldNum * 5 : 5
      }
    });
  }

  return {
    id: w.id,
    worldNumber: worldNum,
    name: w.name,
    subtitle: w.subtitle,
    themeColor: w.color,
    icon: w.icon,
    stagesCount: 12,
    stages,
    lore: w.lore
  };
});

import { EXPANSION_6_CAMPAIGN_WORLDS } from './expansion6Campaign';
import { EXPANSION_7_CAMPAIGN_WORLDS } from './expansion7Campaign';

// Masterplan Expansion VII: 38 Campaign Worlds Total (12 Base + 6 Exp5 + 10 Exp6 + 10 Exp7 = 994+ Total Encounters)
export const CAMPAIGN_WORLDS: CampaignWorld[] = [
  ...BASE_WORLDS,
  ...EXPANSION_5_CAMPAIGN_WORLDS,
  ...EXPANSION_6_CAMPAIGN_WORLDS,
  ...EXPANSION_7_CAMPAIGN_WORLDS
];

