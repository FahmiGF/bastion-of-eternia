export type FormationType = 'standard' | 'phalanx' | 'arcane_circle' | 'marksman' | 'siege_battery' | 'tideborne_flank';

export interface FormationDefinition {
  id: FormationType;
  name: string;
  icon: string;
  title: string;
  description: string;
  color: string;
  buffs: {
    targetClasses?: TowerClass[];
    rangeBoost?: number; // e.g. 0.15 = +15%
    damageBoost?: number; // e.g. 0.20 = +20%
    attackSpeedBoost?: number; // e.g. 0.15 = +15%
    splashBoost?: number; // e.g. 0.25 = +25%
    critBoost?: number;
    specialDescription: string;
  };
}

export type DamageType =
  | 'physical'
  | 'magic'
  | 'magical'
  | 'fire'
  | 'holy'
  | 'true'
  | 'lightning'
  | 'water'
  | 'flash'
  | 'shadow'
  | 'chrono'
  | 'arcane'
  | 'nature'
  | 'chaos'
  | 'ice';

export type TowerClass =
  | 'barracks'
  | 'ranged'
  | 'archer'
  | 'arcane'
  | 'mage'
  | 'infernal'
  | 'siege'
  | 'artillery'
  | 'support';

export type Faction =
  | 'solaris'
  | 'sylvan'
  | 'infernal'
  | 'ignis'
  | 'arcane'
  | 'arcana'
  | 'mercenary'
  | 'tideborne'
  | 'abyssal'
  | 'stormforged'
  | 'machina'
  | 'ironclad'
  | 'void'
  | 'umbra'
  | 'frostfall'
  | 'skyreach'
  | 'celestial';

export type Race =
  | 'human'
  | 'elf'
  | 'demon'
  | 'dwarf'
  | 'merfolk'
  | 'golem'
  | 'construct'
  | 'beast'
  | 'crystal'
  | 'dragonborn'
  | 'undead'
  | 'celestial'
  | 'angel'
  | 'goblin'
  | 'shadow'
  | 'elemental';

export type Rarity = 'common' | 'uncommon' | 'rare' | 'epic' | 'legendary' | 'mythic';

export type TargetPriority = 'first' | 'last' | 'strong' | 'close';

export type UpgradeTier = 1 | 2 | 3 | 4 | 5;

export interface ActiveAbility {
  id: string;
  name: string;
  description: string;
  cooldown: number; // in seconds
  duration?: number;
  icon: string;
}

export interface TowerStats {
  range: number;
  damage: number;
  attackSpeed: number; // attacks per second
  pierce: number; // max enemies struck per attack/projectile
  damageType: DamageType;
  projectileSpeed?: number;
  splashRadius?: number;
  camoDetection?: boolean;
  chainCount?: number; // for lightning chain attacks
  knockbackPower?: number; // for water push attacks
  slowEffect?: { multiplier: number; duration: number };
  goldPerWave?: number;
}

export interface UpgradeNode {
  id: string;
  name: string;
  tier: UpgradeTier;
  cost: number;
  description: string;
  statBoosts: Partial<TowerStats>;
  grantsAbility?: ActiveAbility;
  grantsStealthDetection?: boolean;
}

export interface TowerDefinition {
  id: string;
  name: string;
  title: string;
  class: TowerClass;
  faction: Faction;
  race: Race;
  rarity: Rarity;
  baseCost: number;
  description: string;
  color: string;
  accentColor: string;
  icon: string;
  baseStats: TowerStats;
  upgradePaths: [UpgradeNode[], UpgradeNode[], UpgradeNode[]];
  damageRole?: TowerDamageRole;
  splashFalloff?: {
    innerRadius: number; // 100% damage
    outerRadius: number; // falloff multiplier damage
    falloffMultiplier: number; // e.g. 0.5 = 50%
  };
  critStats?: {
    critChance: number; // 0.0 - 1.0
    critMultiplier: number; // e.g. 2.0 = 200%
  };
  armorPenetration?: number; // 0 - 100%
  equippedSpellIds?: string[];
}

export interface FactionDefinition {
  id: Faction;
  name: string;
  title: string;
  icon: string;
  color: string;
  description: string;
  synergies: {
    requiredCount: number;
    name: string;
    description: string;
  }[];
}

export interface PlacedSoldier {
  x: number;
  y: number;
  hp: number;
  maxHp: number;
  attackCooldown: number;
  currentTargetId: string | null;
}

export interface PlacedTower {
  instanceId: string;
  towerId: string;
  x: number;
  y: number;
  currentStats: TowerStats;
  selectedTargetPriority: TargetPriority;
  upgrades: [number, number, number]; // tiers unlocked in Path 1, 2, 3 (0-5)
  attackCooldown: number;
  abilityCooldowns: Record<string, number>;
  kills: number;
  damageDealt: number;
  soldiers?: PlacedSoldier[];
  rallyPoint?: { x: number; y: number };
  activeCatalysts?: Record<string, number>;
  equippedSkinId?: string;
}

export interface EnemyDefinition {
  id: string;
  name: string;
  tier: number;
  maxHp: number;
  speed: number;
  rewardGold: number;
  livesCost: number;
  size: number;
  color: string;
  icon: string;
  lore: string;
  weakness: string;
  splitsInto?: { enemyId: string; count: number };
  isFlying?: boolean;
  isStealth?: boolean; // Camo equivalent
  isBoss?: boolean;
  armor?: number; // physical reduction %
  magicShield?: number;
  physicalImmune?: boolean;
  magicImmune?: boolean;
}

export interface StatusEffects {
  frozen?: number; // remaining duration in s
  burn?: { duration: number; dps: number };
  wet?: number; // wet status for electrocute combo!
  stun?: number; // stunned / flashed duration
  root?: number;
  shield?: number;
  slow?: { multiplier: number; duration: number };
}

export interface ActiveEnemy {
  instanceId: string;
  enemyId: string;
  hp: number;
  maxHp: number;
  currentWaypointIndex: number;
  progress: number;
  x: number;
  y: number;
  statusEffects: StatusEffects;
  isSpawnedMinion?: boolean;
  pathId?: number;
  armor?: number;
  isBoss?: boolean;
  bossPhase?: 1 | 2 | 3 | 4;
}

export interface HeroDefinition {
  id: string;
  name: string;
  title: string;
  faction: Faction;
  race: Race;
  rarity: Rarity;
  icon: string;
  color: string;
  baseStats: TowerStats;
  signatureAbility: ActiveAbility;
  ultimateAbility: ActiveAbility;
  thirdAbility?: ActiveAbility;
  auraDescription: string;
  description: string;
  moveSpeed?: number;
  maxHp?: number;
  // Expansion IV - 6 ability kit & synergies
  basicAttack?: ActiveAbility;
  passiveAbility?: ActiveAbility;
  active1?: ActiveAbility;
  active2?: ActiveAbility;
  active3?: ActiveAbility;
  synergyTag?: string;
  synergyDescription?: string;
  synergyBoostPercent?: number;
}

export interface PlacedHero {
  heroId: string;
  x: number;
  y: number;
  targetX?: number | null;
  targetY?: number | null;
  isMoving?: boolean;
  moveSpeed: number;
  hp: number;
  maxHp: number;
  level: number;
  xp: number;
  xpToNextLevel: number;
  stats: TowerStats;
  attackCooldown: number;
  abilityCooldowns: Record<string, number>;
  selectedTargetPriority: TargetPriority;
  kills: number;
  damageDealt: number;
  equipment?: Record<string, string>; // slot -> itemId
  stance?: HeroStance;
  autoCastAbilities?: boolean;
}

export interface MapObstacle {
  x: number;
  y: number;
  radius: number;
  type: 'rock' | 'tree' | 'water' | 'wall';
}

export interface MapDefinition {
  id: string;
  name: string;
  zone: string;
  region: string;
  description: string;
  difficulty: 'easy' | 'medium' | 'hard' | 'nightmare';
  paths: { x: number; y: number }[][];
  pathWidth: number;
  obstacles: MapObstacle[];
  backgroundTheme: 'grass' | 'forest' | 'snow' | 'hell' | 'void';
  totalWaves: number;
  startingGold: number;
  startingLives: number;
}

export interface WaveGroup {
  enemyId: string;
  count: number;
  intervalMs: number;
  delayMs: number;
}

export interface WaveDefinition {
  waveNumber: number;
  groups: WaveGroup[];
  rewardBonus?: number;
  isBossWave?: boolean;
  bossEnemyId?: string;
}

export type GameMode =
  | 'campaign'
  | 'endless'
  | 'daily'
  | 'coop'
  | 'pvp'
  | 'boss_rush'
  | 'tower_trials'
  | 'rift_invasion'
  | 'eternal_siege'
  | 'sovereign_rush'
  | 'tower_draft'
  | 'hero_expedition'
  | 'crystal_defense'
  | 'mechanical_survival'
  | 'rift_marathon'
  | 'ancient_trials'
  | 'endless_eternia'
  | 'formation_gauntlet';
export type Difficulty = 'easy' | 'medium' | 'hard' | 'nightmare';

export interface UserCurrencies {
  silver: number;
  gems: number;
  scrolls: number;
  shards: Record<string, number>;
  honor: number;
  tokens?: number; // Eternia Tokens for cosmetic skins shop & codex
  // Expansion V Currencies
  obsidianCore?: number;
  prismShards?: number;
  abyssalPearls?: number;
  gearTokens?: number;
  spiritFragments?: number;
  astralMedallions?: number;
  masterySeals?: number;
  heroInsignias?: number;
  crownTokens?: number;
}

export interface UserTowerState {
  level: number; // 1-30
  star: number; // 1-5
  unlocked: boolean;
}

export interface Achievement {
  id: string;
  title: string;
  description: string;
  category: 'battle' | 'economy' | 'collection' | 'tactics';
  icon: string;
  targetCount: number;
  reward: {
    silver?: number;
    gems?: number;
    scrolls?: number;
    title?: string;
  };
}

export interface DialogueLine {
  speaker: string;
  avatar: string;
  text: string;
  side: 'left' | 'right';
}

export interface BossTrailerInfo {
  bossName: string;
  bossTitle: string;
  bossIcon: string;
  introQuote: string;
  heroResponse: string;
  threatLevel: string;
}

export interface CampaignChapter {
  id: string;
  chapterNumber: number;
  actName: string;
  title: string;
  mapId: string;
  description: string;
  recommendedLevel: number;
  totalWaves: number;
  startingGold: number;
  prologueDialogues: DialogueLine[];
  bossInfo?: BossTrailerInfo;
  victoryDialogues: DialogueLine[];
  reward: {
    silver: number;
    gems: number;
    scrolls?: number;
  };
}

export interface SkinItem {
  id: string;
  type: 'tower_skin' | 'hero_skin' | 'projectile_vfx' | 'castle_crest';
  targetId: string; // towerId or heroId or 'default'
  name: string;
  description: string;
  costGems?: number;
  costHonor?: number;
  icon: string;
  previewColor: string;
  rarity: Rarity;
  visualAlteration: {
    color?: string;
    icon?: string;
    projectileColor?: string;
    auraEffect?: string;
  };
}

export interface UserProfile {
  name: string;
  level: number;
  xp: number;
  avatar: string;
  title: string;
  currencies: UserCurrencies;
  inventory: Record<string, UserTowerState>;
  loadout: {
    pve: string[];
    pvp: string[];
    hero: string;
    formation?: FormationType;
  };
  techTree: Record<string, number>;
  pvpMMR: number;
  pvpRank: 'Bronze' | 'Silver' | 'Gold' | 'Platinum' | 'Diamond' | 'Grandmaster';
  gachaPity: {
    standardPulls: number;
    rateUpPulls: number;
    epicPity: number;
    guaranteedRateUp: boolean;
  };
  stats: {
    matchesPlayed: number;
    victories: number;
    pvpVictories: number;
    wavesCleared: number;
    enemiesDefeated: number;
    abilitiesCast: number;
    shattersTriggered: number;
    totalGoldEarned: number;
    totalSummonsDone: number;
    electrocutesTriggered?: number;
  };
  claimedAchievements: string[];
  campaignProgress: Record<string, { stars: number; cleared: boolean }>;
  unlockedSkins: string[];
  equippedSkins: Record<string, string>; // targetId -> skinId
  // Expansion II - Sentinel, Consumables, Equipment, Secrets, NPCs & Crafting
  consumables?: Record<string, number>;
  equipmentInventory?: HeroEquipmentItem[];
  equippedHeroEquipment?: Record<string, string>;
  discoveredSecrets?: string[];
  activeQuests?: Record<string, number>;
  completedQuests?: string[];
  craftingMaterials?: Record<string, number>;
  adminRole?: AdminRole;
  securityFlags?: string[];
  saveSignature?: string;

  // Expansion IV - AFK Auto-Battle, Hero Customization, Formations 2.0 & Account Progression
  accountExp?: number;
  accountLevel?: number;
  heroDeploymentSlots?: number;
  unlockedFormationSlots?: number;
  formationPresets?: FormationPreset[];
  activeFormationPresetId?: string;
  heroesProgression?: Record<string, HeroProgressionState>;
  afkSettings?: AFKAutomationSettings;
  afkLastTimestamp?: number;
  towerSpellLoadouts?: Record<string, string[]>; // towerId -> spellIds
  arcaneDust?: number; // Arcane Dust for crafting and spells

  // Expansion V - Eternal Kingdoms, Masteries, Admin & Maps
  towerSpecializations?: Record<string, TowerSpecializationBranch>; // towerId -> branch
  heroPresets?: Record<string, { heroIds: string[]; name: string }>;
  saveVersion?: number;
  recoverySnapshots?: { timestamp: number; summary: string; snapshot: string }[];
  activeSeasonalEventId?: string;
  claimedMasteryRewards?: string[];
  customMaps?: CustomMapDefinition[];
  gameSettings?: GameSettingsConfig;
  // Expansion VII - Ascendant Kingdoms
  silver?: number;
  masterySeals?: number;
  towerProgressionRecords?: Record<string, TowerProgressionRecord>;
  heroProgressionRecords?: Record<string, HeroProgressionRecordV7>;
  towerEquipmentInventory?: string[];
  heroEquipmentInventory?: string[];
  completedMasteryMissions?: string[];
  worldInteractionStates?: Record<string, MapInteractionState>;
}


export interface RaiderOption {
  id: string;
  name: string;
  enemyId: string;
  cost: number;
  count: number;
  incomeBoost: number;
  icon: string;
  minWave: number;
}

export interface FloatingText {
  id: string;
  x: number;
  y: number;
  text: string;
  color: string;
  life: number;
  maxLife: number;
}

export interface Projectile {
  id: string;
  sourceX: number;
  sourceY: number;
  x: number;
  y: number;
  targetId: string;
  targetX: number;
  targetY: number;
  speed: number;
  damage: number;
  damageType: DamageType;
  pierce: number;
  splashRadius?: number;
  slowEffect?: { multiplier: number; duration: number };
  chainCount?: number;
  knockbackPower?: number;
  color: string;
  size: number;
  hitsLeft: number;
  hitEnemyIds: Set<string>;
  arcHeight?: number;
  progress: number;
}

export interface ParticleEffect {
  x: number;
  y: number;
  vx: number;
  vy: number;
  color: string;
  size: number;
  life: number;
  maxLife: number;
  type?: 'spark' | 'smoke' | 'water' | 'electric' | 'flash';
}

export interface LightningChainEffect {
  x1: number;
  y1: number;
  x2: number;
  y2: number;
  life: number;
  maxLife: number;
  color: string;
}

// ==============================================================================
// EXPANSION II TYPES: CYBERSECURITY, TOWER EVOLUTION/FUSION, HEROES,
// CONSUMABLES, SECRETS, INTERACTIVE ENVIRONMENT, NPCS, QUESTS & CRAFTING
// ==============================================================================

// 1. Cybersecurity & Anti-Cheat (Eternia Sentinel)
export type SecurityRiskLevel = 'no_penalty' | 'low' | 'review' | 'high' | 'critical';

export type SecurityEventType =
  | 'integrity_violation'
  | 'save_tamper'
  | 'currency_anomaly'
  | 'reward_anomaly'
  | 'combat_anomaly'
  | 'leaderboard_anomaly'
  | 'session_anomaly'
  | 'admin_action';

export interface SecurityLogEntry {
  id: string;
  timestamp: number;
  eventType: SecurityEventType;
  riskLevel: SecurityRiskLevel;
  details: string;
  source: string;
  status: 'flagged' | 'verified' | 'resolved' | 'dismissed';
}

export type AdminRole = 
  | 'owner' 
  | 'security_admin' 
  | 'game_admin' 
  | 'qa_tester' 
  | 'content_admin' 
  | 'viewer'
  | 'Owner'
  | 'Technical Administrator'
  | 'Security Administrator'
  | 'Content Administrator'
  | 'Economy Administrator'
  | 'Event Administrator'
  | 'QA Tester'
  | 'Moderator'
  | 'Read-only Analyst';

export interface SaveSnapshot {
  version: number;
  timestamp: number;
  signature: string;
  profileData: UserProfile;
}

// 2. Consumables & Battle Supplies
export type ConsumableId =
  | 'ether_potion'
  | 'vitality_flask'
  | 'arcane_elixir'
  | 'war_draught'
  | 'frost_scroll'
  | 'thunder_scroll'
  | 'guardian_seal'
  | 'repair_kit'
  | 'tower_catalyst'
  | 'scout_compass'
  | 'phoenix_feather'
  | 'rift_compass'
  | 'boss_bane_sigil'
  | 'fortune_charm';

export interface ConsumableDefinition {
  id: ConsumableId;
  name: string;
  rarity: Rarity;
  icon: string;
  description: string;
  cooldown: number; // in seconds
  costSilver?: number;
  effectType: 'instant_gold' | 'heal_hero' | 'buff_magic' | 'buff_physical' | 'aoe_slow' | 'aoe_lightning' | 'castle_shield' | 'overclock_tower' | 'reveal_stealth' | 'revive_hero' | 'boss_debuff' | 'bonus_loot';
  duration?: number;
  value?: number;
}

// 3. Tower Evolution & Fusion
export interface TowerEvolution {
  baseTowerId: string;
  evolvedTowerId: string;
  requiredLevel: number;
  costSilver: number;
  requiredMaterial?: { id: string; count: number };
}

export interface TowerFusionRecipe {
  id: string;
  name: string;
  towerAId: string;
  towerBId: string;
  resultTowerId: string;
  requiredTier: number;
  costGold: number;
  description: string;
  icon: string;
}

// 4. Hero Equipment
export type EquipmentSlot =
  | 'weapon'
  | 'armor'
  | 'helmet'
  | 'gloves'
  | 'boots'
  | 'amulet'
  | 'ring'
  | 'relic'
  | 'artifact'
  | 'accessory';

export interface HeroEquipmentItem {
  id: string;
  name: string;
  slot: EquipmentSlot;
  rarity: Rarity;
  icon: string;
  description: string;
  statBoosts: {
    damage?: number;
    hp?: number;
    armor?: number;
    range?: number;
    moveSpeed?: number;
    attackSpeed?: number;
    critChance?: number;
    abilityCooldownReduction?: number; // e.g. 0.15 = 15% CDR
    auraBoost?: number; // e.g. 0.20 = +20% aura effectiveness
  };
}

// 5. Interactive Battlefield Environment & Secrets
export type InteractiveObjectType =
  | 'ancient_shrine'
  | 'mana_crystal'
  | 'explosive_barrel'
  | 'drawbridge'
  | 'watchtower'
  | 'magic_fountain'
  | 'treasure_chest'
  | 'rune_pedestal';

export interface InteractiveEnvObject {
  id: string;
  x: number;
  y: number;
  radius: number;
  type: InteractiveObjectType;
  icon: string;
  label: string;
  description: string;
  isActivated: boolean;
  cooldownRemaining: number;
  maxCooldown: number;
  effectType: 'blessing' | 'explosion' | 'heal' | 'gold' | 'reveal' | 'slow_path';
}

export interface SecretRelic {
  id: string;
  name: string;
  icon: string;
  discoveryMethod: string;
  lore: string;
  effectDescription: string;
}

export interface SecretBossDefinition {
  id: string;
  name: string;
  title: string;
  icon: string;
  lore: string;
  rewardRelicId: string;
  unlockRequirement: string;
  enemyId: string;
}

// 6. NPCs & Quests
export interface NPCDefinition {
  id: string;
  name: string;
  title: string;
  role: 'blacksmith' | 'alchemist' | 'archivist' | 'commander' | 'merchant' | 'oracle' | 'tinker' | 'wanderer';
  icon: string;
  avatar: string;
  greeting: string;
  dialogues: string[];
}

export interface QuestDefinition {
  id: string;
  title: string;
  npcId: string;
  type: 'story' | 'mastery' | 'secret' | 'boss_hunt' | 'daily' | 'crafting';
  description: string;
  targetCount: number;
  progressType: 'waves_cleared' | 'bosses_slain' | 'towers_evolved' | 'consumables_used' | 'secrets_found' | 'shatters_triggered';
  rewards: {
    silver: number;
    gems: number;
    scrolls?: number;
    relicId?: string;
    equipmentId?: string;
  };
}

// 7. Crafting Stations
export type CraftingStation = 'blacksmith' | 'alchemy' | 'rune_workshop' | 'relic_forge';

export interface CraftingRecipe {
  id: string;
  station: CraftingStation;
  name: string;
  resultId: string;
  resultType: 'equipment' | 'consumable' | 'material';
  description: string;
  icon: string;
  ingredients: Record<string, number>; // materialId -> amount
  costSilver: number;
}

// ==========================================
// MASTERPLAN EXPANSION III TYPES
// ==========================================

export type ElementalAffinity = 'fire' | 'water' | 'earth' | 'air' | 'holy' | 'shadow' | 'chrono' | 'arcane' | 'neutral' | 'physical' | 'chaos' | 'lightning' | 'nature';

export type BestiaryClassification = 'common_mob' | 'advanced_mob' | 'elite_mob' | 'world_boss' | 'secret_boss' | 'additional_boss';

export interface BestiaryEntry extends Omit<EnemyDefinition, 'lore'> {
  lore?: string;
  classification: BestiaryClassification;
  elementalAffinity: ElementalAffinity;
  resistances: string[];
  specialAbilities: string[];
  firstEncounterLevel: string;
  loreBackground: string;
  firstDiscoveryReward: {
    silver: number;
    gems: number;
    tokens?: number;
  };
  defeatCount?: number;
  isDiscovered?: boolean;
}

export interface BossPhase {
  phase: 1 | 2 | 3 | 4;
  hpThreshold: number; // e.g. 1.0, 0.75, 0.50, 0.25
  name: string;
  description: string;
  auraBuff?: string;
  enrageSpeedMultiplier?: number;
  hazardType?: string;
  summonCreeps?: { enemyId: string; count: number }[];
}

export interface BossArchiveEntry {
  id: string;
  name: string;
  title: string;
  category: 'world_boss' | 'secret_boss' | 'additional_boss' | 'sovereign_boss';
  icon: string;
  elementalAffinity: ElementalAffinity;
  maxHp: number;
  speed: number;
  armor: number;
  magicShield: number;
  phases: BossPhase[];
  lore: string;
  introDialogue: string;
  musicTrack: string;
  dropLoot: {
    silver: number;
    gems: number;
    tokens: number;
    relicId?: string;
  };
}

export interface TowerSpellBranch {
  name: string;
  level: number; // 1-5
  bonusDescription: string;
  statMultiplier: number;
}

export interface TowerSpell {
  id: string;
  towerId: string;
  name: string;
  icon: string;
  description: string;
  baseCooldown: number; // seconds
  manaCost: number;
  currentLevel: number; // 1-10
  branches: {
    power: TowerSpellBranch;
    efficiency: TowerSpellBranch;
    specialization: TowerSpellBranch;
  };
}

export interface BattlePotion {
  id: string;
  name: string;
  type: 'consumable' | 'catalyst';
  target: 'player' | 'tower';
  rarity: Rarity;
  icon: string;
  description: string;
  duration: number; // seconds
  costSilver: number;
  costTokens?: number;
  effectType: string;
  statBuffs?: Partial<TowerStats>;
}

export type TowerSkinRarity = 'common' | 'uncommon' | 'rare' | 'epic' | 'legendary' | 'mythic';

export interface TowerSkinItem {
  id: string;
  towerId: string;
  name: string;
  theme: string;
  rarity: TowerSkinRarity;
  icon: string;
  colorOverride: string;
  accentColorOverride: string;
  costTokens: number;
  costSilver?: number;
  isUnlocked?: boolean;
  isEquipped?: boolean;
  loreDescription: string;
}

export interface CampaignWorldStage {
  id: string;
  worldId: string;
  stageNumber: number; // 1-12
  name: string;
  description: string;
  wavesCount: number;
  mapId: string;
  modifier?: string;
  bossEnemyId?: string;
  rewards: {
    silver: number;
    gems: number;
    exp: number;
    tokens?: number;
  };
}

export interface CampaignWorld {
  id: string;
  worldNumber: number; // 1-12
  name: string;
  subtitle: string;
  themeColor: string;
  icon: string;
  stagesCount: number;
  stages: CampaignWorldStage[];
  lore: string;
}

export type CodexCategory =
  | 'bestiary'
  | 'towers'
  | 'skins'
  | 'spells'
  | 'potions'
  | 'atlas'
  | 'bosses'
  | 'relics'
  | 'heroes'
  | 'npcs'
  | 'secrets'
  | 'achievements'
  | 'materials'
  | 'music'
  | 'lore';

export interface CodexEntry {
  id: string;
  category: CodexCategory;
  title: string;
  subtitle: string;
  icon: string;
  description: string;
  isUnlocked: boolean;
  details?: Record<string, any>;
}

// ==========================================
// MASTERPLAN EXPANSION IV TYPES
// ==========================================

export type TowerDamageRole = 'splash' | 'single_target' | 'hybrid' | 'support' | 'barracks';

export type SpellCategory =
  | 'offensive'
  | 'splash'
  | 'precision'
  | 'defensive'
  | 'support'
  | 'control'
  | 'detection'
  | 'summoning'
  | 'economy'
  | 'ultimate';

export interface EquippableSpell {
  id: string;
  name: string;
  category: SpellCategory;
  icon: string;
  description: string;
  cooldown: number; // in seconds
  manaCost: number;
  requiredTowerLevel: number; // 1, 10, 25, 50
  slotTier: 1 | 2 | 3 | 4; // Slot 1, 2, 3, Ultimate
  effect: {
    type: string;
    value: number;
    duration?: number;
    radius?: number;
  };
  rarity: Rarity;
  defaultTrigger?: SpellActivationTrigger;
  family?: 'volcanic' | 'crystal' | 'abyssal' | 'mechanical' | 'spectral' | 'celestial';
}

export type HeroCosmeticSlot =
  | 'outfit'
  | 'headgear'
  | 'weaponSkin'
  | 'cape'
  | 'armorColor'
  | 'hairStyle'
  | 'accessories'
  | 'auraEffect'
  | 'victoryPose'
  | 'idleAnim'
  | 'portraitIcon'
  | 'voicePack';

export type HeroCosmeticsConfig = Partial<Record<HeroCosmeticSlot, string>>;

export type HeroStance = 'aggressive' | 'defensive' | 'patrol' | 'castle_guard';

export interface HeroProgressionState {
  heroId: string;
  level: number;
  exp: number;
  unlocked: boolean;
  equipment: Record<string, string>; // slot -> itemId
  cosmetics: HeroCosmeticsConfig;
  aiStance: HeroStance;
  autoCast: boolean;
}

export interface HeroDeploymentSlot {
  slotIndex: number; // 1 to 10
  requiredAccountLevel: number;
  assignedHeroId: string | null;
  stance: HeroStance;
  isUnlocked: boolean;
}

export type FormationTargetingPolicy =
  | 'first'
  | 'last'
  | 'strongest'
  | 'weakest'
  | 'fastest'
  | 'boss'
  | 'elite'
  | 'closest';

export type FormationUpgradePolicy =
  | 'highest_damage'
  | 'cheapest'
  | 'support_first'
  | 'boss_specialized'
  | 'save_for_boss'
  | 'reserve_gold';

export interface FormationTowerPlacement {
  towerId: string;
  x: number;
  y: number;
  priority: FormationTargetingPolicy;
  targetPath?: number;
  slotNumber: number;
}

export interface FormationPreset {
  id: string;
  name: string;
  icon: string;
  category: string;
  description: string;
  unlockLevel: number;
  placements: FormationTowerPlacement[];
  heroIds: string[];
  spells: string[];
  isCustom?: boolean;
}

export interface AFKAutomationSettings {
  autoPlace: boolean;
  autoUpgrade: boolean;
  autoTarget: boolean;
  autoSpell: boolean;
  autoHero: boolean;
  autoPotion: boolean;
  autoWave: boolean;
  autoRetry: boolean;
  autoClaim: boolean;
  targetingPolicy: FormationTargetingPolicy;
  upgradePolicy: FormationUpgradePolicy;
  reserveGold: number;
  potionHealthThreshold: number; // e.g. 50%
  maxRetries: number;
}

export interface AFKBattleReport {
  id: string;
  mode: 'active' | 'background' | 'offline';
  startTime: number;
  endTime: number;
  durationSeconds: number;
  stagesCompleted: number;
  wavesCompleted: number;
  enemiesDefeated: number;
  bossesDefeated: number;
  accountExpEarned: number;
  heroExpEarned: Record<string, number>;
  goldEarned: number;
  arcaneDustEarned: number;
  itemsObtained: {
    id: string;
    name: string;
    count: number;
    icon: string;
    rarity: Rarity;
  }[];
  retriesUsed: number;
  success: boolean;
  sentinelHmac: string;
}

export interface AccountLevelMilestone {
  level: number;
  expRequired: number;
  cumulativeExp: number;
  title: string;
  reward: {
    gold?: number;
    arcaneDust?: number;
    gems?: number;
    scrolls?: number;
    heroSlotUnlocked?: number;
    formationSlotUnlocked?: number;
    spellSlotUnlocked?: number;
    exclusiveSkinId?: string;
  };
  description: string;
}

// ==============================================================================
// MASTERPLAN EXPANSION V TYPES: ETERNAL KINGDOMS, ADMIN COMMAND, MAP EDITOR 2.0,
// SOVEREIGN COLLECTION, TOWER SPECIALIZATIONS & ACCESSIBILITY 2.0
// ==============================================================================

export type TowerSpecializationBranch = 'destruction' | 'precision' | 'utility';

export interface TowerMasteryChallenge {
  id: string;
  towerId: string;
  branch: TowerSpecializationBranch;
  name: string;
  description: string;
  targetKills: number;
  targetDamage: number;
  targetWaves: number;
  rewardCurrency: {
    masterySeals: number;
    gems: number;
  };
  rewardTitle: string;
  isCompleted?: boolean;
}

export type BossDifficulty = 'normal' | 'veteran' | 'nightmare' | 'eternal';

export interface BossDifficultyModifier {
  difficulty: BossDifficulty;
  name: string;
  healthMultiplier: number;
  damageMultiplier: number;
  speedMultiplier: number;
  rewardMultiplier: number;
  extraAffixes: string[];
}

export type SpellActivationTrigger =
  | 'boss_only'
  | 'enemy_count'
  | 'elite_target'
  | 'surrounded'
  | 'final_wave'
  | 'manual';

export type StageMechanicType =
  | 'moving_path'
  | 'ancient_switches'
  | 'mana_storm'
  | 'frozen_ground'
  | 'ruined_bridges'
  | 'crystal_barriers'
  | 'portal_network'
  | 'ancient_guardian'
  | 'resource_wells'
  | 'dark_zones';

export interface StageMechanicDefinition {
  id: string;
  type: StageMechanicType;
  name: string;
  description: string;
  icon: string;
  environmentEffect: string;
  playerInteraction: string;
}

export interface SecretLevelDefinition {
  id: string;
  worldId: string;
  name: string;
  icon: string;
  unlockCondition: string;
  rewardSummary: string;
  mapId: string;
  description: string;
  rewardCurrencies: Partial<UserCurrencies>;
}

export type AdminModule =
  | 'overview'
  | 'players'
  | 'towers'
  | 'enemies'
  | 'bosses'
  | 'campaign'
  | 'heroes'
  | 'spells'
  | 'economy'
  | 'analytics'
  | 'qa'
  | 'backup'
  | 'engine_monitor'
  | 'navigation_monitor'
  | 'asset_manager'
  | 'skin_collections'
  | 'map_validator'
  | 'performance_lab';

export interface AdminAuditLogEntry {
  id: string;
  timestamp: number;
  adminName: string;
  role: AdminRole;
  action: string;
  target: string;
  details: string;
  status: 'success' | 'warning' | 'rejected';
}

export interface CustomMapDefinition {
  id: string;
  name: string;
  author: string;
  difficulty: Difficulty;
  description: string;
  paths: { x: number; y: number }[][];
  pathWidth: number;
  obstacles: MapObstacle[];
  backgroundTheme: 'grass' | 'forest' | 'snow' | 'hell' | 'void' | 'volcanic' | 'crystal' | 'abyssal' | 'mechanical';
  totalWaves: number;
  startingGold: number;
  startingLives: number;
  weather: 'clear' | 'rain' | 'ash' | 'snow' | 'sandstorm' | 'void_rift';
  lighting: 'day' | 'dusk' | 'night' | 'eclipse' | 'neon';
  isValidated: boolean;
  createdAt: number;
}

export interface MapValidationResult {
  isValid: boolean;
  errors: string[];
  warnings: string[];
}

export interface GameSettingsConfig {
  graphicsQuality: 'low' | 'medium' | 'high' | 'ultra';
  resolution: '1280x720' | '1920x1080' | '2560x1440' | 'native';
  targetFps: 30 | 60 | 120 | 144 | 0; // 0 = unlimited
  masterVolume: number; // 0-100
  musicVolume: number;
  sfxVolume: number;
  voiceVolume: number;
  ambientVolume: number;
  screenShake: boolean;
  highContrastMode: boolean;
  colorBlindFilter: 'none' | 'protanopia' | 'deuteranopia' | 'tritanopia';
  showDamageNumbers: boolean;
  showHealthBars: boolean;
  autoPauseOnFocusLost: boolean;
  subtitlesEnabled: boolean;
}

export interface SeasonalEventDefinition {
  id: string;
  name: string;
  description: string;
  banner: string;
  startDate: string;
  endDate: string;
  featuredMode: GameMode;
  eventCurrencyName: string;
  exclusiveReward: string;
  stagesCount: number;
}






// ============================================================================
// BASTION OF ETERNIA — MASTERPLAN EXPANSION VI INTERFACES
// ============================================================================

export type QualityProfile = 'low' | 'medium' | 'high' | 'ultra';

export type AnimationState = 
  | 'idle' 
  | 'walk' 
  | 'run' 
  | 'attack' 
  | 'cast' 
  | 'hit' 
  | 'stunned' 
  | 'victory' 
  | 'defeat' 
  | 'summon' 
  | 'special' 
  | 'death';

export type NavigationMethod = 
  | 'astarGrid' 
  | 'waypoint' 
  | 'flowField' 
  | 'hierarchical' 
  | 'dynamicRepath' 
  | 'multiPath';

export type AIBehaviorProfile = 
  | 'Basic Walker' 
  | 'Agile Runner' 
  | 'Heavy Guardian' 
  | 'Flanker' 
  | 'Support Unit' 
  | 'Commander' 
  | 'Burrower' 
  | 'Teleporter' 
  | 'Shield Carrier' 
  | 'Boss Navigator' 
  | 'Flying Unit' 
  | 'Adaptive Elite';

export interface NavDebugTelemetry {
  destination: { x: number; y: number };
  pathLength: number;
  navigationNodes: number;
  blockedTilesCount: number;
  collisionRadius: number;
  aiState: string;
  repathCount: number;
  stuckTimer: number;
  currentSpeed: number;
  routeCompletionPercentage: number;
}

export type TowerFamily = 
  | 'verdant' 
  | 'skyreach' 
  | 'frostfall' 
  | 'avarra' 
  | 'iron_wastes' 
  | 'dreaming_vale'
  | 'ancient_nature'
  | 'storm'
  | 'lightning'
  | 'ancient_dragon'
  | 'shadow_void'
  | 'holy_celestial'
  | 'arcane_alchemy'
  | 'alchemy'
  | 'arcane'
  | 'nature'
  | 'infernal'
  | 'holy'
  | 'shadow'
  | 'mechanized'
  | 'celestial'
  | 'oceanic'
  | 'dragonforged'
  | 'chrono'
  | 'quantum'
  | 'void';

export type AttackCategory = 
  | 'single_target' 
  | 'multi_chain' 
  | 'splash' 
  | 'dot' 
  | 'support' 
  | 'summon' 
  | 'detection' 
  | 'boss_specialist' 
  | 'crowd_control' 
  | 'hybrid';

export type SkinRarity = 'Common' | 'Uncommon' | 'Rare' | 'Epic' | 'Legendary' | 'Mythic';

export interface TowerSkinCollectionItem {
  id: string;
  name: string;
  towerId: string;
  collectionId: string;
  rarity: SkinRarity;
  theme: string;
  spriteUrl?: string;
  visualEffect: string;
  isUnlocked: boolean;
  acquiredAt?: number;
}

export interface TowerSkinCollectionDefinition {
  id: string;
  name: string;
  type: 'permanent' | 'event_exclusive';
  visualTheme: string;
  description: string;
  skins: TowerSkinCollectionItem[];
  completionRewardBadge: string;
  completionTitle: string;
  completionPortraitFrame: string;
  completionShowcaseBg: string;
}

export type CosmeticPresetTheme = 
  | 'Royal Kingdom' 
  | 'Dark Fantasy' 
  | 'Celestial' 
  | 'Dragonforged' 
  | 'Winterfall' 
  | 'Halloween' 
  | 'Mechanical' 
  | 'Personal Custom';

export interface CosmeticLoadoutPreset {
  id: string;
  name: CosmeticPresetTheme;
  assignedSkins: Record<string, string>; // towerId -> skinId
  projectileEffectTheme: string;
  victoryAnimation: string;
  towerPlacementEffect: string;
}

export type Expansion6GameMode = 
  | 'Eternal Expedition'
  | 'World Conquest'
  | 'Tower Master Trials'
  | 'Heroic Gauntlet'
  | 'Boss Rush'
  | 'Endless Frontier'
  | 'Forgotten Vault'
  | 'Randomized Kingdom'
  | 'Ancient Defense'
  | 'Elemental Trials'
  | 'Tower Draft'
  | 'Formation Challenge'
  | 'Legendary Hunts'
  | 'World Guardian Trials'
  | 'AFK Expedition'
  | 'Community Maps';




// ============================================================================
// BASTION OF ETERNIA — MASTERPLAN EXPANSION VII: ASCENDANT KINGDOMS
// ============================================================================

export type TowerStatCategory = 
  | 'power' 
  | 'precision' 
  | 'attackSpeed' 
  | 'range' 
  | 'splashRadius' 
  | 'critChance' 
  | 'critPower' 
  | 'efficiency';

export interface TowerStatAllocation {
  power: number;
  precision: number;
  attackSpeed: number;
  range: number;
  splashRadius: number;
  critChance: number;
  critPower: number;
  efficiency: number;
}

export type TowerEvolutionStage = 1 | 2 | 3 | 4 | 5;

export type TowerEquipmentType = 
  | 'targeting_lens'
  | 'reinforced_core'
  | 'mana_capacitor'
  | 'precision_mechanism'
  | 'elemental_conduit'
  | 'range_amplifier'
  | 'cooldown_regulator'
  | 'critical_rune'
  | 'support_matrix'
  | 'ancient_insignia';

export interface TowerEquipmentItem {
  id: string;
  type: TowerEquipmentType;
  name: string;
  rarity: Rarity;
  description: string;
  icon: string;
  statBoosts: Partial<TowerStats> & {
    critChance?: number;
    critMultiplier?: number;
    armorPenetration?: number;
    goldPerWave?: number;
    efficiency?: number;
  };
  maxTier: number;
}

export interface TowerProgressionRecord {
  towerId: string;
  level: number; // 1-100
  xp: number;
  masteryLevel: number; // 1-50
  masteryXp: number;
  evolutionStage: TowerEvolutionStage; // 1-5
  unspentStatPoints: number;
  allocatedStats: TowerStatAllocation;
  unlockedSpecializations: TowerSpecializationBranch[];
  activeSpecialization?: TowerSpecializationBranch;
  equippedTowerEquipment?: string[];
  ownedSkins: string[];
  activeSkin?: string;
  savedBuilds?: Record<string, TowerStatAllocation>;
}

export type HeroDeploymentType = 
  | 'stationary' 
  | 'mobile' 
  | 'commander' 
  | 'guardian' 
  | 'ranged';

export type HeroEquipmentSlotV7 = 
  | 'weapon' 
  | 'helmet' 
  | 'armor' 
  | 'gloves' 
  | 'boots' 
  | 'amulet' 
  | 'ring' 
  | 'relic';

export interface HeroEquipmentItemV7 {
  id: string;
  name: string;
  slot: HeroEquipmentSlotV7;
  rarity: 'common' | 'rare' | 'epic' | 'legendary' | 'mythic';
  icon: string;
  setKey?: string;
  stats: {
    damage?: number;
    maxHp?: number;
    attackSpeed?: number;
    moveSpeed?: number;
    cooldownReduction?: number;
    critChance?: number;
    critDamage?: number;
    damageReduction?: number;
  };
  specialPerk: string;
  lore: string;
}

export interface HeroEquipmentSet {
  key: string;
  name: string;
  description: string;
  twoPieceBonus: string;
  fourPieceBonus: string;
  statBonusTwoPiece: {
    damageMultiplier?: number;
    hpMultiplier?: number;
    attackSpeedMultiplier?: number;
  };
  statBonusFourPiece: {
    damageMultiplier?: number;
    cooldownReduction?: number;
    critChance?: number;
    damageReduction?: number;
    hpMultiplier?: number;
    attackSpeedMultiplier?: number;
  };
}

export interface HeroProgressionRecordV7 {
  heroId: string;
  level: number; // 1-100
  xp: number;
  deploymentType: HeroDeploymentType;
  activeAbilities: string[];
  equipment: Partial<Record<HeroEquipmentSlotV7, string>>;
  assignedSlot?: number;
  stance: HeroStance;
  skillPoints: number;
  ascendedFormUnlocked: boolean;
}

export interface HeroSynergyPair {
  id: string;
  heroIdA: string;
  heroIdB: string;
  synergyName: string;
  bonusDescription: string;
  statMultiplier: {
    damage?: number;
    attackSpeed?: number;
    cooldownReduction?: number;
    bossDamage?: number;
    damageReduction?: number;
  };
}

export type WorldInteractionType = 
  | 'ancient_switch'
  | 'mana_crystal'
  | 'guardian_statue'
  | 'ancient_gate'
  | 'broken_bridge'
  | 'power_generator'
  | 'weather_totem'
  | 'portal_network'
  | 'resource_mine'
  | 'watchtower'
  | 'ancient_bell'
  | 'spirit_shrine'
  | 'dragon_monument'
  | 'water_control_valve'
  | 'wind_turbine'
  | 'crystal_resonator'
  | 'rune_pedestal'
  | 'royal_lever'
  | 'astral_observatory'
  | 'ancient_forge';

export interface WorldInteractionDefinition {
  id: string;
  worldNumber: number;
  type: WorldInteractionType;
  name: string;
  description: string;
  gameplayBehavior: string;
  interactionRange: number;
  cooldownSeconds: number;
  isOneTime: boolean;
  altersNavigation: boolean;
  afkAllowed: boolean;
  activationCondition: string;
  rewardSummary?: string;
  audioEffect: string;
}

export interface MapInteractionState {
  interactionId: string;
  isActivated: boolean;
  lastActivatedAt: number;
  remainingCooldown: number;
  completed: boolean;
}

export type Expansion7SeasonalTheme = 
  | 'Eid al-Fitr'
  | 'Christmas'
  | 'Halloween'
  | 'Summer'
  | 'Winter'
  | 'Lunar New Year'
  | "Valentine's Festival"
  | 'Spring Festival'
  | 'Independence Celebration'
  | 'Pirate Festival'
  | 'Anniversary'
  | 'Eclipse'
  | 'Ancient Egypt'
  | 'Cyber Fantasy'
  | 'Royal Ball'
  | 'Harvest Festival'
  | 'Dragon Festival'
  | 'Ocean Festival'
  | 'Dream Carnival'
  | 'Celestial Night';

export interface SeasonalEventV7Definition {
  id: string;
  theme: Expansion7SeasonalTheme;
  title: string;
  description: string;
  bossId: string;
  specialMapInteraction: string;
  eventMapId: string;
  stagesCount: number;
  missionsCount: number;
  eventCurrency: string;
  skinsOffered: string[];
  startDate: string;
  endDate: string;
  isActive: boolean;
  completionRewardSummary: string;
}

export interface TowerMasteryMission {
  id: string;
  title: string;
  family: TowerFamily;
  objectiveDescription: string;
  targetCount: number;
  rewardExp: number;
  rewardMasterySeals: number;
  rewardSkinId?: string;
  isCompleted?: boolean;
}
