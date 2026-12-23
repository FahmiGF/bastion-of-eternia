import {
  ActiveEnemy,
  AFKAutomationSettings,
  BossTrailerInfo,
  ConsumableId,
  FloatingText,
  FormationPreset,
  FormationType,
  HeroDefinition,
  InteractiveEnvObject,
  LightningChainEffect,
  MapDefinition,
  ParticleEffect,
  PlacedHero,
  PlacedSoldier,
  PlacedTower,
  Projectile,
  TargetPriority,
  TowerDefinition,
  TowerStats,
  UserProfile,
  WaveDefinition,
} from '../types/game';
import { ENEMIES_DATA } from '../data/enemies';
import { TOWERS_DATA } from '../data/towers';
import { HEROES_DATA } from '../data/heroes';
import { FORMATIONS_DATA } from '../data/formations';
import { CONSUMABLES_DATA } from '../data/consumables';
import { SAMPLE_INTERACTIVE_OBJECTS } from '../data/secrets';
import { TOWER_FUSIONS_DATA } from '../data/towerFusions';
import { BOSS_ARCHIVE_DATA } from '../data/bosses';
import { TOWER_SPELLS_DATA } from '../data/spells';
import { BATTLE_POTIONS_DATA } from '../data/potions';
import { TOWER_SKINS_DATA } from '../data/towerSkins';
import { sound } from '../audio/SoundEngine';

export interface GameEngineState {
  gold: number;
  lives: number;
  maxLives: number;
  currentWaveIndex: number;
  totalWaves: number;
  waveInProgress: boolean;
  gameSpeed: number; // 1, 2, 3
  isPaused: boolean;
  isGameOver: boolean;
  isVictory: boolean;
  autoStartWave: boolean;
  towers: PlacedTower[];
  hero: PlacedHero | null;
  heroes: PlacedHero[];
  enemies: ActiveEnemy[];
  projectiles: Projectile[];
  particles: ParticleEffect[];
  floatingTexts: FloatingText[];
  lightningEffects: LightningChainEffect[];
  activeBossTrailer: BossTrailerInfo | null;
  incomePerWave: number;
  totalKills: number;
  selectedTowerInstanceId: string | null;
  currentFormation: FormationType;
  interactiveObjects?: InteractiveEnvObject[];
  activeConsumables?: Record<string, number>;
  isAutoBattleActive?: boolean;
  afkSettings?: AFKAutomationSettings;
}

export class GameEngine {
  public state: GameEngineState;
  public map: MapDefinition;
  public waves: WaveDefinition[];
  public techTree: Record<string, number>;
  public onStateChange?: (state: GameEngineState) => void;
  public onShatter?: () => void;
  public onElectrocute?: () => void;
  public onBossIncoming?: (info: BossTrailerInfo) => void;

  private waveSpawnQueue: { enemyId: string; spawnTime: number; pathId: number }[] = [];
  private waveTimer = 0;
  private nextEntityId = 1;

  constructor(
    map: MapDefinition,
    waves: WaveDefinition[],
    initialGoldBonus = 0,
    initialLivesBonus = 0,
    heroDef?: HeroDefinition | HeroDefinition[],
    customStartingGold?: number,
    techTree: Record<string, number> = {}
  ) {
    this.techTree = techTree;
    this.map = map;
    this.waves = waves;

    const startingGold = (customStartingGold !== undefined ? customStartingGold : map.startingGold) + initialGoldBonus;
    const startingLives = map.startingLives + initialLivesBonus;

    const heroesList: PlacedHero[] = [];
    const defs = Array.isArray(heroDef) ? heroDef : heroDef ? [heroDef] : [];
    defs.forEach((hd, idx) => {
      const p = map.paths[0][0] || { x: 100, y: 100 };
      heroesList.push({
        heroId: hd.id,
        x: p.x + 60 + (idx % 3) * 30,
        y: Math.min(500, p.y + 40 + Math.floor(idx / 3) * 35),
        targetX: null,
        targetY: null,
        isMoving: false,
        moveSpeed: hd.moveSpeed || 145,
        hp: hd.maxHp || 2500,
        maxHp: hd.maxHp || 2500,
        level: 1,
        xp: 0,
        xpToNextLevel: 100,
        stats: { ...hd.baseStats },
        attackCooldown: 0,
        abilityCooldowns: {},
        selectedTargetPriority: 'first',
        kills: 0,
        damageDealt: 0,
        stance: 'aggressive',
        autoCastAbilities: true,
      });
    });

    const hero = heroesList[0] || null;

    this.state = {
      gold: startingGold,
      lives: startingLives,
      maxLives: startingLives,
      currentWaveIndex: 0,
      totalWaves: waves.length,
      waveInProgress: false,
      gameSpeed: 1,
      isPaused: false,
      isGameOver: false,
      isVictory: false,
      autoStartWave: false,
      towers: [],
      hero,
      heroes: heroesList,
      enemies: [],
      projectiles: [],
      particles: [],
      floatingTexts: [],
      lightningEffects: [],
      activeBossTrailer: null,
      incomePerWave: (techTree['tax_inspector'] || 0) * 25,
      totalKills: 0,
      selectedTowerInstanceId: null,
      currentFormation: 'standard',
      interactiveObjects: JSON.parse(JSON.stringify(SAMPLE_INTERACTIVE_OBJECTS)),
      activeConsumables: {},
      isAutoBattleActive: false,
    };
  }

  // --- TACTICAL FORMATIONS ---
  public setFormation(formation: FormationType) {
    this.state.currentFormation = formation;
    this.reapplyFormationBuffs();
    sound.playWaveHorn();
    const formDef = FORMATIONS_DATA[formation];
    if (formDef) {
      this.createFloatingText(500, 250, `${formDef.icon} ${formDef.name}!`, formDef.color);
    }
    this.notify();
  }

  public reapplyFormationBuffs() {
    const formation = FORMATIONS_DATA[this.state.currentFormation];
    if (!formation) return;

    this.state.towers.forEach((tower) => {
      const def = TOWERS_DATA[tower.towerId];
      if (!def) return;

      // Base stats + unlocked upgrades
      const base: TowerStats = { ...def.baseStats };
      tower.upgrades.forEach((tier, pIdx) => {
        for (let t = 0; t < tier; t++) {
          const node = def.upgradePaths[pIdx][t];
          if (node) {
            const b = node.statBoosts;
            if (b.damage) base.damage += b.damage;
            if (b.range) base.range += b.range;
            if (b.attackSpeed) base.attackSpeed += b.attackSpeed;
            if (b.pierce) base.pierce += b.pierce;
            if (b.splashRadius) base.splashRadius = (base.splashRadius || 0) + b.splashRadius;
            if (b.camoDetection) base.camoDetection = true;
            if (b.slowEffect) base.slowEffect = b.slowEffect;
            if (b.goldPerWave) base.goldPerWave = (base.goldPerWave || 0) + b.goldPerWave;
          }
        }
      });

      // Apply formation buffs
      const buffs = formation.buffs;
      const isTarget = !buffs.targetClasses || buffs.targetClasses.includes(def.class);
      if (isTarget) {
        if (buffs.damageBoost) base.damage = Math.round(base.damage * (1 + buffs.damageBoost));
        if (buffs.rangeBoost) base.range = Math.round(base.range * (1 + buffs.rangeBoost));
        if (buffs.attackSpeedBoost) base.attackSpeed = Number((base.attackSpeed * (1 + buffs.attackSpeedBoost)).toFixed(2));
        if (buffs.splashBoost) base.splashRadius = Math.round((base.splashRadius || 30) * (1 + buffs.splashBoost));
        if (this.state.currentFormation === 'marksman' && def.class === 'ranged') {
          base.camoDetection = true;
        }
      }

      tower.currentStats = base;
    });
  }

  // --- WAVE CONTROL ---
  public startWave(): boolean {
    if (this.state.waveInProgress || this.state.isGameOver || this.state.isVictory) return false;
    if (this.state.currentWaveIndex >= this.waves.length) return false;

    const wave = this.waves[this.state.currentWaveIndex];
    this.state.waveInProgress = true;
    this.waveTimer = 0;
    this.waveSpawnQueue = [];

    // Schedule enemy spawns across paths
    let runningDelay = 0;
    wave.groups.forEach((group) => {
      for (let i = 0; i < group.count; i++) {
        const pathCount = this.map.paths.length;
        const pathId = i % pathCount; // Distribute across paths
        this.waveSpawnQueue.push({
          enemyId: group.enemyId,
          spawnTime: runningDelay + group.delayMs + i * group.intervalMs,
          pathId,
        });
      }
      runningDelay += group.delayMs + group.count * group.intervalMs;
    });

    // Sort queue by spawn time
    this.waveSpawnQueue.sort((a, b) => a.spawnTime - b.spawnTime);

    sound.playWaveHorn();
    this.notify();
    return true;
  }

  // Inject raider enemies (Siege Duel PvP)
  public injectRaiderWave(enemyId: string, count: number) {
    for (let i = 0; i < count; i++) {
      const pathCount = this.map.paths.length;
      const pathId = i % pathCount;
      this.waveSpawnQueue.push({
        enemyId,
        spawnTime: this.waveTimer + i * 400,
        pathId,
      });
    }
    this.state.waveInProgress = true;
    this.notify();
  }

  public setSpeed(speed: number) {
    this.state.gameSpeed = speed;
    this.notify();
  }

  public togglePause() {
    this.state.isPaused = !this.state.isPaused;
    this.notify();
  }

  public toggleAutoStart() {
    this.state.autoStartWave = !this.state.autoStartWave;
    this.notify();
  }

  // --- PLACEMENT & UPGRADE ---
  public canPlaceTower(x: number, y: number, towerRadius = 24): { valid: boolean; reason?: string } {
    // 1. Boundary check
    if (x < 35 || x > 965 || y < 35 || y > 565) {
      return { valid: false, reason: 'Out of bounds' };
    }

    // 2. Obstacle collision
    for (const obs of this.map.obstacles) {
      const dist = Math.hypot(x - obs.x, y - obs.y);
      if (dist < obs.radius + towerRadius) {
        return { valid: false, reason: 'Blocked by obstacle' };
      }
    }

    // 3. Existing tower overlap
    for (const t of this.state.towers) {
      const dist = Math.hypot(x - t.x, y - t.y);
      if (dist < towerRadius * 2) {
        return { valid: false, reason: 'Too close to another tower' };
      }
    }

    // 4. Hero overlap
    if (this.state.hero) {
      const dist = Math.hypot(x - this.state.hero.x, y - this.state.hero.y);
      if (dist < towerRadius * 2) {
        return { valid: false, reason: 'Occupied by Hero' };
      }
    }

    // 5. Road/Track collision
    const halfWidth = this.map.pathWidth / 2 + towerRadius - 2;
    for (const path of this.map.paths) {
      for (let i = 0; i < path.length - 1; i++) {
        const p1 = path[i];
        const p2 = path[i + 1];
        const distToSegment = this.distanceToSegment(x, y, p1.x, p1.y, p2.x, p2.y);
        if (distToSegment < halfWidth) {
          return { valid: false, reason: 'Cannot build on the road' };
        }
      }
    }

    return { valid: true };
  }

  public placeTower(towerId: string, x: number, y: number): PlacedTower | null {
    const towerDef = TOWERS_DATA[towerId];
    if (!towerDef) return null;
    if (this.state.gold < towerDef.baseCost) return null;

    const check = this.canPlaceTower(x, y);
    if (!check.valid) return null;

    this.state.gold -= towerDef.baseCost;

    // Soldiers for Barracks
    let soldiers: PlacedSoldier[] | undefined = undefined;
    let rallyPoint: { x: number; y: number } | undefined = undefined;

    if (towerDef.class === 'barracks') {
      // Find nearest point on road as default rally point
      rallyPoint = this.getNearestPointOnRoad(x, y);
      soldiers = [
        {
          x: rallyPoint.x - 10,
          y: rallyPoint.y - 10,
          hp: 80,
          maxHp: 80,
          attackCooldown: 0,
          currentTargetId: null,
        },
        {
          x: rallyPoint.x + 10,
          y: rallyPoint.y + 10,
          hp: 80,
          maxHp: 80,
          attackCooldown: 0,
          currentTargetId: null,
        },
      ];
    }

    const placed: PlacedTower = {
      instanceId: `tower_${this.nextEntityId++}`,
      towerId,
      x,
      y,
      currentStats: { ...towerDef.baseStats },
      selectedTargetPriority: 'first',
      upgrades: [0, 0, 0],
      attackCooldown: 0,
      abilityCooldowns: {},
      kills: 0,
      damageDealt: 0,
      soldiers,
      rallyPoint,
    };

    // Apply Kingdom Tech Tree baseline buffs to tower
    if (towerDef.class === 'ranged' && this.techTree['keen_bows']) {
      placed.currentStats.attackSpeed *= 1 + this.techTree['keen_bows'] * 0.08;
      placed.currentStats.range += this.techTree['keen_bows'] * 10;
    }
    if (towerDef.class === 'siege' && this.techTree['heavy_artillery']) {
      placed.currentStats.damage *= 1 + this.techTree['heavy_artillery'] * 0.15;
      placed.currentStats.splashRadius = (placed.currentStats.splashRadius || 30) * (1 + this.techTree['heavy_artillery'] * 0.15);
    }
    if (towerDef.class === 'arcane' && this.techTree['mana_surge']) {
      placed.currentStats.damage *= 1 + this.techTree['mana_surge'] * 0.10;
    }
    if (towerDef.class === 'barracks' && this.techTree['blade_honing']) {
      placed.currentStats.damage *= 1 + this.techTree['blade_honing'] * 0.12;
    }

    this.state.towers.push(placed);
    this.reapplyFormationBuffs();
    this.state.selectedTowerInstanceId = placed.instanceId;
    sound.playPlaceTower();
    this.notify();
    return placed;
  }

  public upgradeTower(instanceId: string, pathIndex: 0 | 1 | 2): boolean {
    const tower = this.state.towers.find((t) => t.instanceId === instanceId);
    if (!tower) return false;
    const def = TOWERS_DATA[tower.towerId];
    if (!def) return false;

    const currentTier = tower.upgrades[pathIndex];
    if (currentTier >= 5) return false;

    // Check Bloons TD 5-2-0 upgrade restriction rule:
    // One path can reach Tier 5. A second path can reach max Tier 2. The third path is locked!
    const otherPaths = [0, 1, 2].filter((p) => p !== pathIndex) as (0 | 1 | 2)[];
    const otherTiers = otherPaths.map((p) => tower.upgrades[p]);

    // If attempting to upgrade to Tier 3+, check if another path already has Tier 3+
    if (currentTier >= 2) {
      if (otherTiers.some((t) => t >= 3)) return false;
    }

    // Check how many non-zero paths exist
    const nonZeroCount = tower.upgrades.filter((t) => t > 0).length;
    if (currentTier === 0 && nonZeroCount >= 2) {
      // Trying to unlock a 3rd path! Locked by BTD rules!
      return false;
    }

    const nextNode = def.upgradePaths[pathIndex][currentTier];
    if (!nextNode) return false;
    if (this.state.gold < nextNode.cost) return false;

    // Deduct cost and apply
    this.state.gold -= nextNode.cost;
    tower.upgrades[pathIndex]++;

    // Apply stat boosts
    const b = nextNode.statBoosts;
    if (b.damage) tower.currentStats.damage += b.damage;
    if (b.range) tower.currentStats.range += b.range;
    if (b.attackSpeed) tower.currentStats.attackSpeed += b.attackSpeed;
    if (b.pierce) tower.currentStats.pierce += b.pierce;
    if (b.splashRadius) tower.currentStats.splashRadius = (tower.currentStats.splashRadius || 0) + b.splashRadius;
    if (b.camoDetection) tower.currentStats.camoDetection = true;
    if (b.slowEffect) tower.currentStats.slowEffect = b.slowEffect;
    if (b.goldPerWave) tower.currentStats.goldPerWave = (tower.currentStats.goldPerWave || 0) + b.goldPerWave;

    this.reapplyFormationBuffs();
    sound.playUpgrade();
    this.createFloatingText(tower.x, tower.y - 20, `${nextNode.name}!`, '#fbbf24');
    this.notify();
    return true;
  }

  public sellTower(instanceId: string): number {
    const idx = this.state.towers.findIndex((t) => t.instanceId === instanceId);
    if (idx === -1) return 0;

    const tower = this.state.towers[idx];
    const def = TOWERS_DATA[tower.towerId];

    // Calculate total invested cost
    let invested = def.baseCost;
    tower.upgrades.forEach((tier, pIdx) => {
      for (let t = 0; t < tier; t++) {
        invested += def.upgradePaths[pIdx][t]?.cost || 0;
      }
    });

    const refund = Math.floor(invested * 0.7); // 70% refund
    this.state.gold += refund;
    this.state.towers.splice(idx, 1);
    if (this.state.selectedTowerInstanceId === instanceId) {
      this.state.selectedTowerInstanceId = null;
    }

    sound.playCoin();
    this.createFloatingText(tower.x, tower.y, `+${refund} Gold`, '#fbbf24');
    this.notify();
    return refund;
  }

  public setTowerTargetPriority(instanceId: string, priority: TargetPriority) {
    const t = this.state.towers.find((tw) => tw.instanceId === instanceId);
    if (t) {
      t.selectedTargetPriority = priority;
      this.notify();
    }
  }

  // --- MAIN SIMULATION TICK ---
  public update(dtSeconds: number) {
    if (this.state.isPaused || this.state.isGameOver || this.state.isVictory) return;

    // Apply simulation speed multiplier
    const speed = this.state.gameSpeed;
    const dt = dtSeconds * speed;

    // 1. Enemy Spawning from Wave Queue
    if (this.state.waveInProgress) {
      this.waveTimer += dt * 1000;
      while (this.waveSpawnQueue.length > 0 && this.waveSpawnQueue[0].spawnTime <= this.waveTimer) {
        const item = this.waveSpawnQueue.shift()!;
        this.spawnEnemy(item.enemyId, item.pathId);
      }
    }

    // 2. Update Enemies Position along Paths
    this.updateEnemies(dt);

    // 3. Update Barracks Soldiers & Melee Duels
    this.updateBarracks(dt);

    // 4. Update Towers & Attack Targets
    this.updateTowers(dt);

    // 5. Update Hero
    this.updateHero(dt);

    // 5b. Update Interactive Objects & Active Consumables
    this.updateInteractiveObjects(dt);
    this.updateConsumables(dt);

    // 6. Update Projectiles & Collisions
    this.updateProjectiles(dt);

    // 7. Update Particles & Floating Text
    this.updateParticles(dt);

    // 7b. Update Auto-Battle / AFK AI Controller
    this.updateAutoBattle(dt);

    // 8. Check Wave Completion
    if (this.state.waveInProgress && this.waveSpawnQueue.length === 0 && this.state.enemies.length === 0) {
      this.onWaveCompleted();
    }
  }

  public setAutoBattle(active: boolean, settings?: AFKAutomationSettings) {
    this.state.isAutoBattleActive = active;
    if (settings) {
      this.state.afkSettings = settings;
    }
  }

  private autoBattleTimer = 0;
  private updateAutoBattle(dt: number) {
    if (!this.state.isAutoBattleActive) return;

    this.autoBattleTimer += dt;
    if (this.autoBattleTimer < 0.4) return;
    this.autoBattleTimer = 0;

    const settings = this.state.afkSettings || {
      autoPlace: true,
      autoUpgrade: true,
      autoTarget: true,
      autoSpell: true,
      autoHero: true,
      autoPotion: true,
      autoWave: true,
      autoRetry: true,
      autoClaim: true,
      targetingPolicy: 'strongest',
      upgradePolicy: 'highest_damage',
      reserveGold: 100,
      potionHealthThreshold: 50,
      maxRetries: 3,
    };

    // 1. Auto Start Wave
    if (settings.autoWave && !this.state.waveInProgress && !this.state.isGameOver && !this.state.isVictory) {
      this.startWave();
    }

    // 2. Auto Upgrade Towers
    if (settings.autoUpgrade && this.state.towers.length > 0) {
      const reserve = settings.reserveGold || 0;
      const available = this.state.gold - reserve;
      if (available > 60) {
        for (const tower of this.state.towers) {
          const def = TOWERS_DATA[tower.towerId];
          if (!def) continue;
          for (let p = 0; p < 3; p++) {
            const currentTier = tower.upgrades[p];
            if (currentTier < 5) {
              const nextNode = def.upgradePaths[p][currentTier];
              if (nextNode && available >= nextNode.cost) {
                if (this.upgradeTower(tower.instanceId, p as 0 | 1 | 2)) {
                  break;
                }
              }
            }
          }
        }
      }
    }

    // 3. Auto Hero Abilities
    if (settings.autoHero && this.state.heroes) {
      this.state.heroes.forEach((h) => {
        const hDef = HEROES_DATA[h.heroId];
        if (!hDef) return;
        const abs = [hDef.signatureAbility?.id, hDef.thirdAbility?.id, hDef.ultimateAbility?.id, hDef.active1?.id, hDef.active2?.id, hDef.active3?.id].filter(Boolean) as string[];
        abs.forEach((abId) => {
          if (!h.abilityCooldowns[abId] || h.abilityCooldowns[abId] <= 0) {
            this.activateHeroAbility(abId);
          }
        });
      });
    }

    // 4. Auto Potion if lives low
    if (settings.autoPotion && this.state.lives <= this.state.maxLives * (settings.potionHealthThreshold / 100)) {
      ['vitality_flask', 'guardian_seal', 'ether_potion'].forEach((cId) => {
        this.useBattlePotion(cId);
      });
    }
  }

  private spawnEnemy(enemyId: string, pathId = 0, initialProgress = 0, isMinion = false): ActiveEnemy | null {
    const def = ENEMIES_DATA[enemyId];
    if (!def) return null;

    const path = this.map.paths[pathId % this.map.paths.length];
    const pos = this.getPositionAlongPath(path, initialProgress);

    const enemy: ActiveEnemy = {
      instanceId: `enemy_${this.nextEntityId++}`,
      enemyId,
      hp: def.maxHp,
      maxHp: def.maxHp,
      currentWaypointIndex: 0,
      progress: initialProgress,
      x: pos.x,
      y: pos.y,
      statusEffects: {},
      isSpawnedMinion: isMinion,
      pathId,
    };

    this.state.enemies.push(enemy);

    if (def.isBoss) {
      enemy.isBoss = true;
      enemy.bossPhase = 1;
      sound.startBossBgm();
      sound.playBossRoar();
      const bossInfo: BossTrailerInfo = {
        bossName: def.name,
        bossTitle: def.lore.length > 55 ? def.lore.slice(0, 52) + '...' : def.lore,
        bossIcon: def.icon,
        introQuote: `Beware! ${def.name} has breached our territory!`,
        heroResponse: 'Form defensive perimeter! Focus all fire on the titan!',
        threatLevel: def.tier >= 5 ? 'CLASS V APOCALYPSE' : 'CLASS IV TITAN',
      };
      this.state.activeBossTrailer = bossInfo;
      if (this.onBossIncoming) {
        this.onBossIncoming(bossInfo);
      }
    }

    return enemy;
  }

  private updateEnemies(dt: number) {
    // 0. Sweep and pop any enemy whose hp <= 0 immediately
    for (let i = this.state.enemies.length - 1; i >= 0; i--) {
      const e = this.state.enemies[i];
      if (e.hp <= 0) {
        this.popEnemy(e, i);
      }
    }

    for (let i = this.state.enemies.length - 1; i >= 0; i--) {
      const enemy = this.state.enemies[i];
      if (!enemy || enemy.hp <= 0) continue;
      const def = ENEMIES_DATA[enemy.enemyId];
      if (!def) continue;

      // 4-Phase Boss State Machine
      if (enemy.isBoss) {
        this.updateBossPhase(enemy);
      }

      // Calculate speed with status effects
      let currentSpeed = def.speed;
      if (enemy.isBoss && enemy.bossPhase && enemy.bossPhase >= 4) {
        const bossDef = BOSS_ARCHIVE_DATA[enemy.enemyId];
        const mult = bossDef?.phases[3]?.enrageSpeedMultiplier || 1.4;
        currentSpeed *= mult;
      }

      // Handle Stun
      if (enemy.statusEffects.stun && enemy.statusEffects.stun > 0) {
        enemy.statusEffects.stun -= dt;
        currentSpeed = 0;
      }
      // Handle Frozen
      else if (enemy.statusEffects.frozen && enemy.statusEffects.frozen > 0) {
        enemy.statusEffects.frozen -= dt;
        currentSpeed = 0; // Completely stopped when frozen!
      } else if (enemy.statusEffects.root && enemy.statusEffects.root > 0) {
        enemy.statusEffects.root -= dt;
        currentSpeed = 0;
      }

      // Handle Wet status duration
      if (enemy.statusEffects.wet && enemy.statusEffects.wet > 0) {
        enemy.statusEffects.wet -= dt;
      }

      // Handle Burn DoT
      if (enemy.statusEffects.burn && enemy.statusEffects.burn.duration > 0) {
        enemy.statusEffects.burn.duration -= dt;
        enemy.hp -= enemy.statusEffects.burn.dps * dt;
        if (enemy.hp <= 0) {
          this.popEnemy(enemy, i);
          continue;
        }
      }

      // Advance along path
      enemy.progress += currentSpeed * dt;
      const path = this.map.paths[enemy.pathId || 0];
      const totalDist = this.getPathTotalLength(path);

      if (enemy.progress >= totalDist) {
        // Bastion Divine Shield deflection chance
        if (this.techTree['guardian_aegis'] && Math.random() < this.techTree['guardian_aegis'] * 0.10) {
          sound.playWaveHorn();
          this.createFloatingText(enemy.x, enemy.y, 'AEGIS SHIELD DEFLECTED!', '#38bdf8');
          this.state.enemies.splice(i, 1);
          continue;
        }

        // Leaked into castle!
        this.state.lives = Math.max(0, this.state.lives - def.livesCost);
        sound.playDefeat();
        this.createFloatingText(enemy.x, enemy.y, `-${def.livesCost} Lives!`, '#ef4444');
        this.state.enemies.splice(i, 1);

        if (this.state.lives <= 0) {
          this.state.isGameOver = true;
          this.notify();
          return;
        }
        continue;
      }

      const newPos = this.getPositionAlongPath(path, enemy.progress);
      enemy.x = newPos.x;
      enemy.y = newPos.y;
    }
  }

  // Authoritative 4-Phase Boss State Machine
  private updateBossPhase(enemy: ActiveEnemy) {
    if (!enemy.bossPhase) enemy.bossPhase = 1;
    const hpRatio = enemy.hp / enemy.maxHp;
    const bossDef = BOSS_ARCHIVE_DATA[enemy.enemyId];
    if (!bossDef) return;

    // Phase 2: HP <= 75%
    if (enemy.bossPhase === 1 && hpRatio <= 0.75) {
      enemy.bossPhase = 2;
      const phase = bossDef.phases[1];
      if (phase) {
        sound.playBossRoar();
        this.createFloatingText(enemy.x, enemy.y - 35, `⚠️ PHASE 2: ${phase.name}!`, '#f59e0b');
        enemy.armor = (enemy.armor || 0) + 10;
        if (phase.summonCreeps) {
          for (const s of phase.summonCreeps) {
            for (let c = 0; c < s.count; c++) {
              this.spawnEnemy(s.enemyId, enemy.pathId, enemy.progress, true);
            }
          }
        }
      }
    }
    // Phase 3: HP <= 50%
    else if (enemy.bossPhase === 2 && hpRatio <= 0.50) {
      enemy.bossPhase = 3;
      const phase = bossDef.phases[2];
      if (phase) {
        sound.playBossRoar();
        this.createFloatingText(enemy.x, enemy.y - 35, `💥 PHASE 3: ${phase.name}!`, '#ef4444');
        if (phase.summonCreeps) {
          for (const s of phase.summonCreeps) {
            for (let c = 0; c < s.count; c++) {
              this.spawnEnemy(s.enemyId, enemy.pathId, enemy.progress, true);
            }
          }
        }
      }
    }
    // Phase 4: HP <= 25%
    else if (enemy.bossPhase === 3 && hpRatio <= 0.25) {
      enemy.bossPhase = 4;
      const phase = bossDef.phases[3];
      if (phase) {
        sound.playBossRoar();
        this.createFloatingText(enemy.x, enemy.y - 35, `🔥 FINAL STAND: ${phase.name}!`, '#dc2626');
      }
    }
  }

  // Layered "Bloon-style" Pop Resolution
  private popEnemy(enemy: ActiveEnemy, enemyIndex?: number) {
    if (!enemy) return;
    enemy.hp = 0; // Mark HP as dead immediately to prevent any zombie states

    let idx = enemyIndex;
    if (idx === undefined || idx < 0 || idx >= this.state.enemies.length || this.state.enemies[idx]?.instanceId !== enemy.instanceId) {
      idx = this.state.enemies.findIndex((e) => e.instanceId === enemy.instanceId);
    }
    if (idx === -1) return; // already popped and removed

    const def = ENEMIES_DATA[enemy.enemyId];
    if (!def) {
      this.state.enemies.splice(idx, 1);
      return;
    }

    sound.playPop();
    this.state.gold += def.rewardGold + (this.techTree['midas_touch'] || 0);
    this.state.totalKills++;

    // Hero gains XP
    if (this.state.hero) {
      this.gainHeroXp(def.tier * 8);
    }

    // Spawn popping visual particles
    this.createExplosionParticles(enemy.x, enemy.y, def.color, 8);
    this.createFloatingText(enemy.x, enemy.y - 10, `+${def.rewardGold}`, '#eab308');

    // Remove the popped parent
    this.state.enemies.splice(idx, 1);

    // Layered split mechanic: If enemy has splitsInto, pop into lower tier children!
    if (def.splitsInto) {
      const childDef = ENEMIES_DATA[def.splitsInto.enemyId];
      if (childDef) {
        for (let c = 0; c < def.splitsInto.count; c++) {
          const offsetProgress = Math.max(0, enemy.progress - (c + 1) * 7);
          this.spawnEnemy(def.splitsInto.enemyId, enemy.pathId || 0, offsetProgress);
        }
      }
    }
  }

  private updateBarracks(dt: number) {
    this.state.towers.forEach((tower) => {
      if (!tower.soldiers) return;

      tower.soldiers.forEach((soldier) => {
        soldier.attackCooldown = Math.max(0, soldier.attackCooldown - dt);

        // Find nearest engaged enemy on path
        if (!soldier.currentTargetId) {
          const candidate = this.state.enemies.find((e) => {
            if (!e || e.hp <= 0) return false;
            const eDef = ENEMIES_DATA[e.enemyId];
            if (!eDef || eDef.isFlying) return false; // Wyverns fly over melee!
            const dist = Math.hypot(e.x - soldier.x, e.y - soldier.y);
            return dist < 35;
          });
          if (candidate) soldier.currentTargetId = candidate.instanceId;
        }

        if (soldier.currentTargetId) {
          const target = this.state.enemies.find((e) => e.instanceId === soldier.currentTargetId);
          if (!target || target.hp <= 0 || Math.hypot(target.x - soldier.x, target.y - soldier.y) > 40) {
            soldier.currentTargetId = null;
          } else if (soldier.attackCooldown <= 0) {
            // Melee sword strike!
            soldier.attackCooldown = 1.0 / tower.currentStats.attackSpeed;
            sound.playSword();
            this.dealDamage(target, tower.currentStats.damage, tower.currentStats.damageType);
            this.createFloatingText(target.x, target.y - 12, `${Math.round(tower.currentStats.damage)}`, '#f59e0b');
            if (target.hp <= 0) {
              soldier.currentTargetId = null;
            }
          }
        }
      });
    });
  }

  private updateTowers(dt: number) {
    this.state.towers.forEach((tower) => {
      // Cooldowns
      tower.attackCooldown = Math.max(0, tower.attackCooldown - dt);
      Object.keys(tower.abilityCooldowns).forEach((key) => {
        tower.abilityCooldowns[key] = Math.max(0, tower.abilityCooldowns[key] - dt);
      });

      // Active Catalyst Potions
      if (tower.activeCatalysts) {
        Object.keys(tower.activeCatalysts).forEach((key) => {
          tower.activeCatalysts![key] = Math.max(0, tower.activeCatalysts![key] - dt);
          if (tower.activeCatalysts![key] <= 0) {
            delete tower.activeCatalysts![key];
          }
        });
      }

      if (tower.currentStats.damage <= 0 || tower.currentStats.attackSpeed <= 0) return; // Support towers like Gold Merchant
      if (tower.attackCooldown > 0) return;

      // Find valid target based on range, priority, and stealth detection
      const target = this.selectTarget(
        tower.x,
        tower.y,
        tower.currentStats.range,
        tower.selectedTargetPriority,
        !!tower.currentStats.camoDetection
      );

      if (target) {
        this.fireTower(tower, target);
        tower.attackCooldown = 1.0 / tower.currentStats.attackSpeed;
      }
    });
  }

  private updateHero(dt: number) {
    if (!this.state.heroes || this.state.heroes.length === 0) {
      if (this.state.hero) {
        this.state.heroes = [this.state.hero];
      } else {
        return;
      }
    }

    this.state.heroes.forEach((hero) => {
      // Battlefield Movement
      if (hero.isMoving && hero.targetX !== null && hero.targetX !== undefined && hero.targetY !== null && hero.targetY !== undefined) {
        const dx = hero.targetX - hero.x;
        const dy = hero.targetY - hero.y;
        const dist = Math.hypot(dx, dy);
        const step = (hero.moveSpeed || 145) * dt;
        if (dist <= step) {
          hero.x = hero.targetX;
          hero.y = hero.targetY;
          hero.isMoving = false;
          hero.targetX = null;
          hero.targetY = null;
        } else {
          hero.x += (dx / dist) * step;
          hero.y += (dy / dist) * step;
        }
      }

      hero.attackCooldown = Math.max(0, hero.attackCooldown - dt);
      Object.keys(hero.abilityCooldowns).forEach((k) => {
        hero.abilityCooldowns[k] = Math.max(0, hero.abilityCooldowns[k] - dt);
      });

      if (hero.attackCooldown <= 0) {
        const target = this.selectTarget(hero.x, hero.y, hero.stats.range, hero.selectedTargetPriority, true);
        if (target) {
          sound.playMagic();
          this.dealDamage(target, hero.stats.damage, hero.stats.damageType);
          this.createFloatingText(target.x, target.y - 15, `${Math.round(hero.stats.damage)}`, hero.stats.damageType === 'holy' ? '#fde047' : '#c084fc');
          hero.attackCooldown = 1.0 / hero.stats.attackSpeed;
        }
      }
    });

    this.state.hero = this.state.heroes[0] || null;
  }

  public activateHeroAbility(abilityId: string): boolean {
    const hero = this.state.hero;
    if (!hero) return false;
    if (hero.abilityCooldowns[abilityId] && hero.abilityCooldowns[abilityId] > 0) return false;

    if (abilityId === 'cmd_rally') {
      sound.playWaveHorn();
      this.state.towers.forEach((t) => (t.attackCooldown = 0));
      this.createFloatingText(hero.x, hero.y - 30, 'RALLY CRY!', '#eab308');
      hero.abilityCooldowns[abilityId] = 30;
      return true;
    }

    if (abilityId === 'sq_blizzard') {
      sound.playMagic();
      this.state.enemies.forEach((e) => {
        e.statusEffects.frozen = 4.0;
        this.dealDamage(e, 100, 'magic');
      });
      this.createFloatingText(hero.x, hero.y - 30, 'BLIZZARD!', '#38bdf8');
      hero.abilityCooldowns[abilityId] = 35;
      return true;
    }

    if (abilityId === 'rc_barrage') {
      sound.playArrow();
      this.state.enemies.slice(0, 10).forEach((e) => {
        this.dealDamage(e, 180, 'true');
      });
      this.createFloatingText(hero.x, hero.y - 30, 'ARROW HAILSTORM!', '#22c55e');
      hero.abilityCooldowns[abilityId] = 25;
      return true;
    }

    if (abilityId === 'cmd_aegis') {
      sound.playWaveHorn();
      this.state.lives = Math.min(this.state.maxLives + 10, this.state.lives + 10);
      this.createFloatingText(hero.x, hero.y - 30, 'CROWN AEGIS (+10 LIVES)!', '#eab308');
      hero.abilityCooldowns[abilityId] = 60;
      return true;
    }

    if (abilityId === 'sq_singularity') {
      sound.playMagic();
      this.state.enemies.forEach((e) => {
        this.dealDamage(e, 1500, 'magic');
        e.statusEffects.stun = 3.0;
      });
      this.createFloatingText(hero.x, hero.y - 30, 'ARCANE SINGULARITY!', '#c084fc');
      hero.abilityCooldowns[abilityId] = 55;
      return true;
    }

    if (abilityId === 'rc_hawks') {
      sound.playArrow();
      this.state.enemies.forEach((e) => {
        if (e.hp < e.maxHp * 0.4) {
          this.dealDamage(e, 2000, 'true');
        } else {
          this.dealDamage(e, 500, 'physical');
        }
      });
      this.createFloatingText(hero.x, hero.y - 30, 'EAGLE DIVEBOMB!', '#10b981');
      hero.abilityCooldowns[abilityId] = 50;
      return true;
    }

    if (abilityId === 'fp_smite') {
      sound.playExplosion();
      this.state.enemies.slice(0, 8).forEach((e) => {
        this.dealDamage(e, 700, 'fire');
        e.statusEffects.burn = { duration: 6, dps: 120 };
      });
      this.createFloatingText(hero.x, hero.y - 30, 'HELLFIRE SMITE!', '#f97316');
      hero.abilityCooldowns[abilityId] = 28;
      return true;
    }

    if (abilityId === 'fp_apocalypse') {
      sound.playExplosion();
      this.state.enemies.forEach((e) => {
        this.dealDamage(e, 2500, 'true');
        e.statusEffects.burn = { duration: 8, dps: 200 };
      });
      this.createFloatingText(hero.x, hero.y - 30, 'INFERNAL WRATH!', '#ef4444');
      hero.abilityCooldowns[abilityId] = 60;
      return true;
    }

    if (abilityId === 'sp_assassinate') {
      sound.playSword();
      this.state.enemies.slice(0, 6).forEach((e) => {
        this.dealDamage(e, 600, 'true');
      });
      this.createFloatingText(hero.x, hero.y - 30, 'SHADOW DANCE!', '#8b5cf6');
      hero.abilityCooldowns[abilityId] = 24;
      return true;
    }

    if (abilityId === 'sp_eclipse') {
      sound.playMagic();
      this.state.enemies.forEach((e) => {
        e.statusEffects.stun = 4.0;
        this.dealDamage(e, 800, 'magic');
      });
      this.createFloatingText(hero.x, hero.y - 30, 'TOTAL ECLIPSE!', '#6d28d9');
      hero.abilityCooldowns[abilityId] = 55;
      return true;
    }

    if (abilityId === 'th_tsunami') {
      sound.playWater();
      this.state.enemies.forEach((e) => {
        e.progress = Math.max(0, e.progress - 0.15);
        e.statusEffects.wet = 6.0;
        this.dealDamage(e, 400, 'water');
      });
      this.createFloatingText(hero.x, hero.y - 30, 'ABYSSAL TSUNAMI!', '#06b6d4');
      hero.abilityCooldowns[abilityId] = 28;
      return true;
    }

    if (abilityId === 'th_maelstrom') {
      sound.playWater();
      this.state.enemies.forEach((e) => {
        this.dealDamage(e, 2200, 'water');
        e.statusEffects.wet = 8.0;
        e.statusEffects.stun = 2.5;
      });
      this.createFloatingText(hero.x, hero.y - 30, 'MAELSTROM VORTEX!', '#0284c7');
      hero.abilityCooldowns[abilityId] = 50;
      return true;
    }

    if (abilityId === 'sc_thunderfall') {
      sound.playLightning();
      this.state.enemies.forEach((e) => {
        this.dealDamage(e, 950, 'lightning');
        e.statusEffects.stun = 3.0;
      });
      this.createFloatingText(hero.x, hero.y - 30, 'THUNDERFALL IMPACT!', '#38bdf8');
      hero.abilityCooldowns[abilityId] = 26;
      return true;
    }

    if (abilityId === 'sc_stormrage') {
      sound.playLightning();
      this.state.enemies.forEach((e) => {
        this.dealDamage(e, 2800, 'lightning');
        e.statusEffects.stun = 4.0;
      });
      this.createFloatingText(hero.x, hero.y - 30, 'WRATH OF THE STORMLORD!', '#0284c7');
      hero.abilityCooldowns[abilityId] = 55;
      return true;
    }

    if (abilityId === 'pa_solarflare') {
      sound.playExplosion();
      this.state.enemies.forEach((e) => {
        this.dealDamage(e, 800, 'fire');
        e.statusEffects.stun = 2.5;
        e.statusEffects.burn = { duration: 6, dps: 150 };
      });
      this.createFloatingText(hero.x, hero.y - 30, 'SOLAR FLARE!', '#f59e0b');
      hero.abilityCooldowns[abilityId] = 32;
      return true;
    }

    if (abilityId === 'pa_supernova') {
      sound.playExplosion();
      this.state.enemies.forEach((e) => {
        this.dealDamage(e, 4500, 'true');
      });
      this.state.lives = Math.min(this.state.maxLives, this.state.lives + 5);
      this.createFloatingText(hero.x, hero.y - 30, 'SUPERNOVA REBIRTH!', '#fbbf24');
      hero.abilityCooldowns[abilityId] = 65;
      return true;
    }

    if (abilityId === 'dv_strafe') {
      sound.playExplosion();
      this.state.enemies.forEach((e) => {
        this.dealDamage(e, 1400, 'fire');
        e.statusEffects.burn = { duration: 5, dps: 180 };
      });
      this.createFloatingText(hero.x, hero.y - 30, 'DRAGONFIRE CARPET BOMB!', '#ec4899');
      hero.abilityCooldowns[abilityId] = 25;
      return true;
    }

    if (abilityId === 'dv_roar') {
      sound.playWaveHorn();
      this.state.enemies.forEach((e) => {
        e.progress = Math.max(0, e.progress - 0.20);
        e.statusEffects.stun = 3.0;
      });
      this.createFloatingText(hero.x, hero.y - 30, 'DRACONIC TERROR ROAR!', '#db2777');
      hero.abilityCooldowns[abilityId] = 50;
      return true;
    }

    if (abilityId === 'na_transmute') {
      sound.playMagic();
      this.state.gold += 350;
      this.state.enemies.slice(0, 10).forEach((e) => {
        this.dealDamage(e, 500, 'magic');
      });
      this.createFloatingText(hero.x, hero.y - 30, 'PHILOSOPHER MIASMA (+350G)!', '#10b981');
      hero.abilityCooldowns[abilityId] = 22;
      return true;
    }

    if (abilityId === 'na_catalytic') {
      sound.playExplosion();
      this.state.enemies.forEach((e) => {
        const hasAilment = e.statusEffects.wet || e.statusEffects.frozen || e.statusEffects.burn;
        const dmg = hasAilment ? 3000 : 800;
        this.dealDamage(e, dmg, 'true');
      });
      this.createFloatingText(hero.x, hero.y - 30, 'CATALYTIC DETONATION!', '#059669');
      hero.abilityCooldowns[abilityId] = 48;
      return true;
    }

    // --- EXPANSION II HERO ABILITIES ---
    if (abilityId === 'cmd_solar_smite') {
      sound.playMagic();
      this.state.enemies.slice(0, 12).forEach((e) => {
        this.dealDamage(e, 500, 'holy');
        e.statusEffects.stun = 2.5;
      });
      this.createFloatingText(hero.x, hero.y - 30, 'SOLAR RETRIBUTION!', '#fde047');
      hero.abilityCooldowns[abilityId] = 22;
      return true;
    }

    if (abilityId === 'sq_frost_nova') {
      sound.playMagic();
      this.state.enemies.forEach((e) => {
        this.dealDamage(e, 400, 'magic');
        e.statusEffects.slow = { multiplier: 0.3, duration: 4.0 };
      });
      this.createFloatingText(hero.x, hero.y - 30, 'CRYSTALLINE NOVA!', '#38bdf8');
      hero.abilityCooldowns[abilityId] = 20;
      return true;
    }

    if (abilityId === 'sp_smoke_bomb') {
      sound.playSword();
      this.state.enemies.forEach((e) => {
        e.statusEffects.slow = { multiplier: 0.5, duration: 6.0 };
      });
      this.createFloatingText(hero.x, hero.y - 30, 'VANISHING SMOKE!', '#94a3b8');
      hero.abilityCooldowns[abilityId] = 18;
      return true;
    }

    if (abilityId === 'na_acid_flask') {
      sound.playMagic();
      this.state.enemies.forEach((e) => {
        this.dealDamage(e, 350, 'magic');
        e.armor = Math.max(0, (e.armor || 0) - 10);
      });
      this.createFloatingText(hero.x, hero.y - 30, 'CORROSIVE CONCOCTION!', '#22c55e');
      hero.abilityCooldowns[abilityId] = 18;
      return true;
    }

    if (abilityId === 'nyx_rift') {
      sound.playMagic();
      this.state.enemies.slice(0, 15).forEach((e) => {
        this.dealDamage(e, 550, 'true');
        e.statusEffects.stun = 3.5;
      });
      this.createFloatingText(hero.x, hero.y - 30, 'ABYSSAL GRASP!', '#818cf8');
      hero.abilityCooldowns[abilityId] = 24;
      return true;
    }

    if (abilityId === 'nyx_annihilation') {
      sound.playExplosion();
      this.state.enemies.forEach((e) => {
        this.dealDamage(e, 2600, 'true');
        e.progress = Math.max(0, e.progress - 0.2);
      });
      this.createFloatingText(hero.x, hero.y - 30, 'EVENT HORIZON!', '#4f46e5');
      hero.abilityCooldowns[abilityId] = 60;
      return true;
    }

    if (abilityId === 'nyx_drain') {
      sound.playMagic();
      hero.hp = Math.min(hero.maxHp, hero.hp + 600);
      this.state.enemies.slice(0, 8).forEach((e) => {
        this.dealDamage(e, 400, 'true');
      });
      this.createFloatingText(hero.x, hero.y - 30, 'SOUL SIPHON (+600 HP)!', '#a855f7');
      hero.abilityCooldowns[abilityId] = 20;
      return true;
    }

    if (abilityId === 'th_aquatic_shield') {
      sound.playWater();
      this.state.towers.forEach((t) => (t.attackCooldown = 0));
      this.createFloatingText(hero.x, hero.y - 30, 'TIDAL AEGIS (+25% SPD)!', '#06b6d4');
      hero.abilityCooldowns[abilityId] = 22;
      return true;
    }

    if (abilityId === 'drv_whirlwind') {
      sound.playSword();
      hero.hp = Math.min(hero.maxHp, hero.hp + hero.maxHp * 0.15);
      this.state.enemies.slice(0, 12).forEach((e) => {
        this.dealDamage(e, 700, 'physical');
      });
      this.createFloatingText(hero.x, hero.y - 30, 'BLOODSTORM CLEAVE!', '#dc2626');
      hero.abilityCooldowns[abilityId] = 20;
      return true;
    }

    if (abilityId === 'drv_undying_rage') {
      sound.playWaveHorn();
      hero.hp = Math.max(hero.hp, hero.maxHp * 0.5);
      this.state.enemies.forEach((e) => {
        this.dealDamage(e, 1200, 'physical');
      });
      this.createFloatingText(hero.x, hero.y - 30, 'UNDYING WRATH (FRENZY)!', '#b91c1c');
      hero.abilityCooldowns[abilityId] = 55;
      return true;
    }

    if (abilityId === 'drv_battle_roar') {
      sound.playWaveHorn();
      this.state.enemies.forEach((e) => {
        e.progress = Math.max(0, e.progress - 0.15);
        e.statusEffects.stun = 3.0;
      });
      this.createFloatingText(hero.x, hero.y - 30, 'TERRIFYING ROAR!', '#ea580c');
      hero.abilityCooldowns[abilityId] = 24;
      return true;
    }

    if (abilityId === 'dv_meteor_dive') {
      sound.playExplosion();
      this.state.enemies.slice(0, 10).forEach((e) => {
        this.dealDamage(e, 650, 'fire');
        e.statusEffects.stun = 2.0;
      });
      this.createFloatingText(hero.x, hero.y - 30, 'METEOR COMET DIVE!', '#f97316');
      hero.abilityCooldowns[abilityId] = 18;
      return true;
    }

    if (abilityId === 'rc_wind_gale') {
      sound.playArrow();
      this.state.enemies.forEach((e) => {
        e.progress = Math.max(0, e.progress - 0.18);
        this.dealDamage(e, 350, 'physical');
      });
      this.createFloatingText(hero.x, hero.y - 30, 'GALE FORCE GUST!', '#10b981');
      hero.abilityCooldowns[abilityId] = 16;
      return true;
    }

    if (abilityId === 'fp_bone_shield') {
      sound.playSword();
      hero.hp = Math.min(hero.maxHp, hero.hp + 800);
      this.createFloatingText(hero.x, hero.y - 30, 'BONE AEGIS (+800 SHIELD)!', '#ef4444');
      hero.abilityCooldowns[abilityId] = 25;
      return true;
    }

    if (abilityId === 'sc_chain_jolt') {
      sound.playLightning();
      this.state.enemies.slice(0, 8).forEach((e) => {
        this.dealDamage(e, 450, 'lightning');
      });
      this.createFloatingText(hero.x, hero.y - 30, 'FORKED LIGHTNING ARC!', '#0284c7');
      hero.abilityCooldowns[abilityId] = 18;
      return true;
    }

    if (abilityId === 'pa_phoenix_rebirth') {
      sound.playMagic();
      hero.hp = hero.maxHp;
      this.state.lives = Math.min(this.state.maxLives, this.state.lives + 5);
      this.createFloatingText(hero.x, hero.y - 30, 'PHOENIX EMBRACE (FULL HP)!', '#f97316');
      hero.abilityCooldowns[abilityId] = 35;
      return true;
    }

    return false;
  }

  // --- HERO MOVEMENT & COMMANDS ---
  public moveHero(targetX: number, targetY: number) {
    const hero = this.state.hero;
    if (!hero) return;
    hero.targetX = targetX;
    hero.targetY = targetY;
    hero.isMoving = true;
    this.createFloatingText(targetX, targetY, '🚩 Moving', '#38bdf8');
  }

  // --- INTERACTIVE ENVIRONMENT OBJECTS ---
  public updateInteractiveObjects(dt: number) {
    if (!this.state.interactiveObjects) return;
    this.state.interactiveObjects.forEach((obj) => {
      if (obj.cooldownRemaining > 0) {
        obj.cooldownRemaining = Math.max(0, obj.cooldownRemaining - dt);
        if (obj.cooldownRemaining === 0) {
          obj.isActivated = false;
        }
      }
    });
  }

  public interactWithObject(objectId: string): boolean {
    if (!this.state.interactiveObjects) return false;
    const obj = this.state.interactiveObjects.find((o) => o.id === objectId);
    if (!obj || obj.cooldownRemaining > 0) return false;

    obj.isActivated = true;
    obj.cooldownRemaining = obj.maxCooldown;

    if (obj.effectType === 'explosion') {
      sound.playExplosion();
      let hitCount = 0;
      this.state.enemies.forEach((e) => {
        const d = Math.hypot(e.x - obj.x, e.y - obj.y);
        if (d <= 140) {
          this.dealDamage(e, 400, 'physical');
          hitCount++;
        }
      });
      this.createFloatingText(obj.x, obj.y - 20, `💥 DETONATED! (${hitCount} Hits)`, '#ef4444');
      for (let i = 0; i < 20; i++) {
        this.state.particles.push({
          x: obj.x,
          y: obj.y,
          vx: (Math.random() - 0.5) * 350,
          vy: (Math.random() - 0.5) * 350,
          color: i % 2 === 0 ? '#ef4444' : '#f59e0b',
          size: Math.random() * 6 + 3,
          life: 0.6,
          maxLife: 0.6,
          type: 'spark',
        });
      }
      return true;
    }

    if (obj.effectType === 'blessing') {
      sound.playMagic();
      let buffed = 0;
      this.state.towers.forEach((t) => {
        const d = Math.hypot(t.x - obj.x, t.y - obj.y);
        if (d <= 160) {
          t.attackCooldown = 0;
          buffed++;
        }
      });
      this.createFloatingText(obj.x, obj.y - 20, `⛩️ BLESSED! (${buffed} Towers)`, '#38bdf8');
      return true;
    }

    if (obj.effectType === 'gold') {
      sound.playBuy();
      const goldBonus = obj.type === 'treasure_chest' ? 250 : 150;
      this.state.gold += goldBonus;
      this.createFloatingText(obj.x, obj.y - 20, `+${goldBonus} GOLD!`, '#eab308');
      return true;
    }

    return false;
  }

  // --- CONSUMABLES SYSTEM ---
  public updateConsumables(dt: number) {
    if (!this.state.activeConsumables) return;
    Object.keys(this.state.activeConsumables).forEach((k) => {
      this.state.activeConsumables![k] = Math.max(0, this.state.activeConsumables![k] - dt);
      if (this.state.activeConsumables![k] <= 0) {
        delete this.state.activeConsumables![k];
      }
    });
  }

  public useConsumable(consumableId: ConsumableId, userProfile?: UserProfile): boolean {
    const consumable = CONSUMABLES_DATA[consumableId];
    if (!consumable) return false;

    if (userProfile && userProfile.consumables) {
      const count = userProfile.consumables[consumableId] || 0;
      if (count <= 0) return false;
      userProfile.consumables[consumableId] = count - 1;
    }

    const hero = this.state.hero;

    switch (consumable.effectType) {
      case 'instant_gold': {
        sound.playBuy();
        const amt = consumable.value || 350;
        this.state.gold += amt;
        this.createFloatingText(hero ? hero.x : 500, hero ? hero.y - 25 : 300, `+${amt} GOLD!`, '#eab308');
        break;
      }
      case 'heal_hero': {
        sound.playMagic();
        if (hero) {
          const healAmt = (hero.maxHp * (consumable.value || 45)) / 100;
          hero.hp = Math.min(hero.maxHp, hero.hp + healAmt);
          this.createFloatingText(hero.x, hero.y - 25, `+${Math.round(healAmt)} HP!`, '#22c55e');
        }
        break;
      }
      case 'buff_magic': {
        sound.playMagic();
        this.state.activeConsumables = this.state.activeConsumables || {};
        this.state.activeConsumables[consumableId] = consumable.duration || 15;
        this.createFloatingText(500, 200, '✨ ARCANE SURGE (+35% MAGIC)!', '#c084fc');
        break;
      }
      case 'buff_physical': {
        sound.playSword();
        this.state.activeConsumables = this.state.activeConsumables || {};
        this.state.activeConsumables[consumableId] = consumable.duration || 15;
        this.createFloatingText(500, 200, '⚔️ WAR DRAUGHT (+40% SPEED)!', '#ef4444');
        break;
      }
      case 'aoe_slow': {
        sound.playMagic();
        this.state.enemies.forEach((e) => {
          e.statusEffects.slow = { multiplier: 0.35, duration: consumable.duration || 8 };
        });
        this.createFloatingText(500, 250, '❄️ BLIZZARD (65% SLOW)!', '#38bdf8');
        break;
      }
      case 'aoe_lightning': {
        sound.playLightning();
        const dmg = consumable.value || 450;
        this.state.enemies.forEach((e) => {
          this.dealDamage(e, dmg, 'true');
        });
        this.createFloatingText(500, 250, `⚡ THUNDER SCROLL (${dmg} TRUE DMG)!`, '#38bdf8');
        break;
      }
      case 'castle_shield': {
        sound.playWaveHorn();
        const lives = consumable.value || 15;
        this.state.lives += lives;
        this.createFloatingText(500, 100, `🛡️ CASTLE SHIELD (+${lives} LIVES)!`, '#eab308');
        break;
      }
      case 'reveal_stealth': {
        sound.playWaveHorn();
        this.state.towers.forEach((t) => (t.currentStats.camoDetection = true));
        if (hero) hero.stats.camoDetection = true;
        this.createFloatingText(500, 250, '🧭 STEALTH REVEALED!', '#10b981');
        break;
      }
      case 'revive_hero': {
        sound.playMagic();
        if (hero) {
          hero.hp = hero.maxHp;
          hero.abilityCooldowns = {};
          this.createFloatingText(hero.x, hero.y - 25, '🪶 PHOENIX REVIVE (FULL HP)!', '#f97316');
        }
        break;
      }
      case 'overclock_tower': {
        sound.playMagic();
        this.state.towers.forEach((t) => {
          t.attackCooldown = 0;
        });
        this.createFloatingText(500, 250, '🔮 OVERCLOCK CATALYST!', '#a855f7');
        break;
      }
      case 'boss_debuff': {
        sound.playWaveHorn();
        const boss = this.state.enemies.find((e) => e.isBoss);
        if (boss) {
          boss.armor = Math.max(0, (boss.armor || 0) - 20);
          this.dealDamage(boss, 500, 'true');
          this.createFloatingText(boss.x, boss.y - 30, '☠️ BOSS BANE SIGIL (DEBUFFED)!', '#dc2626');
        } else {
          this.createFloatingText(500, 250, '☠️ NO BOSS ACTIVE', '#94a3b8');
        }
        break;
      }
      case 'bonus_loot': {
        sound.playCoin();
        this.state.gold += 300;
        this.createFloatingText(500, 250, '🪙 FORTUNE CHARM (+300G)!', '#f59e0b');
        break;
      }
      default:
        break;
    }

    return true;
  }

  // --- TOWER FUSION IN MATCH ---
  public fuseTowers(towerAInstanceId: string, towerBInstanceId: string, recipeId: string): boolean {
    const recipe = TOWER_FUSIONS_DATA[recipeId];
    if (!recipe) return false;

    const tAIndex = this.state.towers.findIndex((t) => t.instanceId === towerAInstanceId);
    const tBIndex = this.state.towers.findIndex((t) => t.instanceId === towerBInstanceId);
    if (tAIndex === -1 || tBIndex === -1 || tAIndex === tBIndex) return false;

    const tA = this.state.towers[tAIndex];
    const tB = this.state.towers[tBIndex];

    const matches =
      (tA.towerId === recipe.towerAId && tB.towerId === recipe.towerBId) ||
      (tA.towerId === recipe.towerBId && tB.towerId === recipe.towerAId);
    if (!matches) return false;

    if (this.state.gold < recipe.costGold) return false;

    this.state.gold -= recipe.costGold;
    const resultDef = TOWERS_DATA[recipe.resultTowerId];
    if (!resultDef) return false;

    const fusedTowerX = tA.x;
    const fusedTowerY = tA.y;

    this.state.towers = this.state.towers.filter(
      (t) => t.instanceId !== towerAInstanceId && t.instanceId !== towerBInstanceId
    );

    const fusedTower: PlacedTower = {
      instanceId: `tower_${this.nextEntityId++}`,
      towerId: resultDef.id,
      x: fusedTowerX,
      y: fusedTowerY,
      upgrades: [0, 0, 0],
      currentStats: { ...resultDef.baseStats },
      selectedTargetPriority: 'first',
      kills: 0,
      damageDealt: 0,
      attackCooldown: 0,
      abilityCooldowns: {},
    };

    this.state.towers.push(fusedTower);
    this.state.selectedTowerInstanceId = fusedTower.instanceId;

    sound.playMagic();
    sound.playWaveHorn();
    this.createFloatingText(fusedTowerX, fusedTowerY - 30, `🌟 FUSED: ${recipe.name}!`, '#fbbf24');

    for (let i = 0; i < 30; i++) {
      this.state.particles.push({
        x: fusedTowerX,
        y: fusedTowerY,
        vx: (Math.random() - 0.5) * 400,
        vy: (Math.random() - 0.5) * 400,
        color: i % 2 === 0 ? '#fbbf24' : '#38bdf8',
        size: Math.random() * 8 + 4,
        life: 0.8,
        maxLife: 0.8,
        type: 'spark',
      });
    }

    return true;
  }

  // --- EXPANSION III: BATTLE ALCHEMY POTIONS & CATALYSTS ---
  public useBattlePotion(potionId: string, targetTowerInstanceId?: string): boolean {
    const potion = BATTLE_POTIONS_DATA[potionId];
    if (!potion) return false;

    if (potion.type === 'consumable') {
      sound.playMagic();
      switch (potion.id) {
        case 'greater_vitality':
          this.state.lives = Math.min(this.state.maxLives + 10, this.state.lives + 10);
          this.createFloatingText(500, 250, '❤️ +10 LIVES RESTORED!', '#22c55e');
          break;
        case 'arcane_elixir':
          this.state.activeConsumables = this.state.activeConsumables || {};
          this.state.activeConsumables['arcane_elixir'] = 15;
          this.createFloatingText(500, 250, '🔮 ARCANE ELIXIR (+50% SPELLS)!', '#a855f7');
          break;
        case 'fortune_draught':
          this.state.activeConsumables = this.state.activeConsumables || {};
          this.state.activeConsumables['fortune_draught'] = 20;
          this.createFloatingText(500, 250, '💰 FORTUNE DRAUGHT (2x GOLD)!', '#eab308');
          break;
        case 'swiftbrew':
          this.state.activeConsumables = this.state.activeConsumables || {};
          this.state.activeConsumables['swiftbrew'] = 15;
          this.createFloatingText(500, 250, '⚡ SWIFTBREW (+35% HASTE)!', '#06b6d4');
          break;
        case 'guardian_tonic':
          this.createFloatingText(500, 250, '🛡️ GUARDIAN TONIC (-40% DMG)!', '#3b82f6');
          this.state.enemies.forEach((e) => {
            e.progress = Math.max(0, e.progress - 40);
          });
          break;
        case 'clarity_potion':
          this.state.towers.forEach((t) => {
            t.abilityCooldowns = {};
            t.attackCooldown = 0;
          });
          if (this.state.hero) {
            this.state.hero.abilityCooldowns = {};
          }
          this.createFloatingText(500, 250, '✨ CLARITY (COOLDOWNS RESET)!', '#38bdf8');
          break;
        case 'phoenix_elixir':
          this.state.activeConsumables = this.state.activeConsumables || {};
          this.state.activeConsumables['phoenix_elixir'] = 180;
          this.createFloatingText(500, 250, '🔥 PHOENIX ELIXIR (AUTO-REVIVE)!', '#f97316');
          break;
        case 'mana_surge':
          this.state.gold += 500;
          this.createFloatingText(500, 250, '💧 MANA SURGE (+500 GOLD)!', '#0284c7');
          break;
        case 'explorers_brew':
          this.state.activeConsumables = this.state.activeConsumables || {};
          this.state.activeConsumables['explorers_brew'] = 300;
          this.createFloatingText(500, 250, '🗺️ EXPLORER BREW (2x DROPS)!', '#10b981');
          break;
        case 'battle_focus':
          this.state.activeConsumables = this.state.activeConsumables || {};
          this.state.activeConsumables['battle_focus'] = 12;
          this.createFloatingText(500, 250, '🎯 BATTLE FOCUS (GUARANTEED CRITS)!', '#ef4444');
          break;
        default:
          break;
      }
      this.notify();
      return true;
    } else if (potion.type === 'catalyst' && targetTowerInstanceId) {
      const tower = this.state.towers.find((t) => t.instanceId === targetTowerInstanceId);
      if (!tower) return false;
      sound.playMagic();
      tower.activeCatalysts = tower.activeCatalysts || {};
      tower.activeCatalysts[potion.id] = potion.duration;

      if (potion.statBuffs) {
        if (potion.statBuffs.damage) tower.currentStats.damage += potion.statBuffs.damage;
        if (potion.statBuffs.pierce) tower.currentStats.pierce += potion.statBuffs.pierce;
        if (potion.statBuffs.splashRadius) tower.currentStats.splashRadius = (tower.currentStats.splashRadius || 30) + potion.statBuffs.splashRadius;
        if (potion.statBuffs.chainCount) tower.currentStats.chainCount = (tower.currentStats.chainCount || 1) + potion.statBuffs.chainCount;
        if (potion.statBuffs.slowEffect) tower.currentStats.slowEffect = potion.statBuffs.slowEffect;
      }
      this.createFloatingText(tower.x, tower.y - 30, `🍶 ${potion.name}!`, '#a855f7');
      this.notify();
      return true;
    }

    return false;
  }

  // --- EXPANSION III: TOWER SPELLBOOK CASTING ---
  public castTowerSpell(towerInstanceId: string, spellId?: string): boolean {
    const tower = this.state.towers.find((t) => t.instanceId === towerInstanceId);
    if (!tower) return false;
    const spell = TOWER_SPELLS_DATA[tower.towerId];
    if (!spell) return false;
    const effectiveSpellId = spellId || spell.id;

    if (tower.abilityCooldowns[effectiveSpellId] && tower.abilityCooldowns[effectiveSpellId] > 0) {
      return false; // Still on cooldown
    }

    sound.playMagic();
    tower.abilityCooldowns[effectiveSpellId] = spell.baseCooldown;

    // Apply spell effect: AoE damage to all enemies in tower range
    const hitEnemies = this.state.enemies.filter((e) => {
      return Math.hypot(e.x - tower.x, e.y - tower.y) <= (tower.currentStats.range * 1.5);
    });

    const spellDamage = Math.max(300, tower.currentStats.damage * 4);
    hitEnemies.forEach((e) => {
      this.dealDamage(e, spellDamage, tower.currentStats.damageType);
    });

    this.createFloatingText(tower.x, tower.y - 35, `📜 SPELL: ${spell.name}!`, '#38bdf8');
    this.notify();
    return true;
  }

  // --- EXPANSION III: COSMETIC SKIN EQUIP ---
  public equipTowerSkin(towerInstanceId: string, skinId: string): boolean {
    const tower = this.state.towers.find((t) => t.instanceId === towerInstanceId);
    if (!tower) return false;
    const skin = TOWER_SKINS_DATA[skinId];
    if (!skin) return false;
    tower.equippedSkinId = skinId;
    this.notify();
    return true;
  }

  public activateTowerAbility(instanceId: string, abilityId: string): boolean {
    const tower = this.state.towers.find((t) => t.instanceId === instanceId);
    if (!tower) return false;
    if (tower.abilityCooldowns[abilityId] && tower.abilityCooldowns[abilityId] > 0) return false;

    if (abilityId === 'arc_rain') {
      // Rain of arrows: Massive map-wide damage
      sound.playArrow();
      this.state.enemies.forEach((e) => {
        this.dealDamage(e, 250, 'physical');
      });
      this.createFloatingText(tower.x, tower.y - 30, 'RAIN OF ARROWS!', '#22c55e');
      tower.abilityCooldowns[abilityId] = 35;
      this.notify();
      return true;
    }

    if (abilityId === 'am_meteor') {
      sound.playExplosion();
      this.state.enemies.forEach((e) => {
        this.dealDamage(e, 1200, 'fire');
        e.statusEffects.burn = { duration: 6, dps: 150 };
      });
      this.createFloatingText(tower.x, tower.y - 30, 'COSMIC METEOR!', '#f97316');
      tower.abilityCooldowns[abilityId] = 45;
      this.notify();
      return true;
    }

    if (abilityId === 'gm_cash') {
      sound.playCoin();
      this.state.gold += 500;
      this.createFloatingText(tower.x, tower.y - 20, '+500 GOLD!', '#fbbf24');
      tower.abilityCooldowns[abilityId] = 30;
      this.notify();
      return true;
    }

    if (abilityId === 'valk_wrath') {
      sound.playFlash();
      sound.playExplosion();
      this.state.enemies.forEach((e) => {
        this.dealDamage(e, 3500, 'flash');
        e.statusEffects.stun = 3.0;
      });
      this.createFloatingText(tower.x, tower.y - 30, 'WRATH OF THE HEAVENS!', '#fbbf24');
      tower.abilityCooldowns[abilityId] = 45;
      this.notify();
      return true;
    }

    if (abilityId === 'chronos_stasis') {
      sound.playMagic();
      this.state.enemies.forEach((e) => {
        e.statusEffects.stun = 5.0;
        e.progress = Math.max(0, e.progress - 0.20);
        const path = this.map.paths[e.pathId || 0];
        const newPos = this.getPositionAlongPath(path, e.progress);
        e.x = newPos.x;
        e.y = newPos.y;
        this.dealDamage(e, 1500, 'true');
      });
      this.createFloatingText(tower.x, tower.y - 30, 'TEMPORAL STASIS REWIND!', '#c084fc');
      tower.abilityCooldowns[abilityId] = 45;
      this.notify();
      return true;
    }

    if (abilityId === 'dt_armada') {
      sound.playExplosion();
      this.state.enemies.forEach((e) => {
        this.dealDamage(e, 2500, 'fire');
        e.statusEffects.burn = { duration: 8, dps: 250 };
      });
      this.createFloatingText(tower.x, tower.y - 30, 'DRAGON ARMADA BOMBARDMENT!', '#ea580c');
      tower.abilityCooldowns[abilityId] = 50;
      this.notify();
      return true;
    }

    return false;
  }

  private gainHeroXp(amount: number) {
    const hero = this.state.hero;
    if (!hero) return;
    hero.xp += amount;
    if (hero.xp >= hero.xpToNextLevel && hero.level < 20) {
      hero.xp -= hero.xpToNextLevel;
      hero.level++;
      hero.xpToNextLevel = Math.round(hero.xpToNextLevel * 1.35);
      hero.stats.damage += 8;
      hero.stats.range += 5;
      sound.playVictory();
      this.createFloatingText(hero.x, hero.y - 35, `HERO LEVEL ${hero.level}!`, '#facc15');
    }
  }

  private fireTower(tower: PlacedTower, target: ActiveEnemy) {
    const def = TOWERS_DATA[tower.towerId];

    if (def.class === 'barracks') {
      return; // Handled in updateBarracks
    }

    // Lightning chain attacks
    if (tower.currentStats.damageType === 'lightning' || (tower.currentStats.chainCount && tower.currentStats.chainCount > 1)) {
      this.triggerChainLightning(tower.x, tower.y, target, tower.currentStats.damage, tower.currentStats.chainCount || 3);
      return;
    }

    // Water projectile attacks
    if (tower.currentStats.damageType === 'water') {
      sound.playWater();
      this.spawnProjectile(
        tower.x,
        tower.y,
        target,
        tower.currentStats.projectileSpeed || 420,
        tower.currentStats.damage,
        'water',
        tower.currentStats.pierce,
        tower.currentStats.splashRadius || 30,
        tower.currentStats.slowEffect,
        '#0284c7',
        7,
        undefined,
        tower.currentStats.knockbackPower || 35
      );
      return;
    }

    // Flash radiant attacks
    if (tower.currentStats.damageType === 'flash') {
      sound.playFlash();
      this.spawnProjectile(
        tower.x,
        tower.y,
        target,
        tower.currentStats.projectileSpeed || 580,
        tower.currentStats.damage,
        'flash',
        tower.currentStats.pierce,
        tower.currentStats.splashRadius || 25,
        tower.currentStats.slowEffect,
        '#fef08a',
        6
      );
      return;
    }

    if (def.class === 'ranged') {
      sound.playArrow();
      this.spawnProjectile(
        tower.x,
        tower.y,
        target,
        tower.currentStats.projectileSpeed || 550,
        tower.currentStats.damage,
        tower.currentStats.damageType,
        tower.currentStats.pierce,
        tower.currentStats.splashRadius,
        tower.currentStats.slowEffect,
        '#22c55e',
        4
      );
    } else if (def.class === 'arcane') {
      sound.playMagic();
      this.spawnProjectile(
        tower.x,
        tower.y,
        target,
        tower.currentStats.projectileSpeed || 450,
        tower.currentStats.damage,
        tower.currentStats.damageType,
        tower.currentStats.pierce,
        tower.currentStats.splashRadius,
        tower.currentStats.slowEffect,
        '#a855f7',
        7
      );
    } else if (def.class === 'siege') {
      sound.playExplosion();
      this.spawnProjectile(
        tower.x,
        tower.y,
        target,
        tower.currentStats.projectileSpeed || 320,
        tower.currentStats.damage,
        tower.currentStats.damageType,
        tower.currentStats.pierce,
        tower.currentStats.splashRadius || 50,
        tower.currentStats.slowEffect,
        '#d97706',
        10
      );
    } else if (def.class === 'infernal') {
      sound.playMagic();
      this.spawnProjectile(
        tower.x,
        tower.y,
        target,
        480,
        tower.currentStats.damage,
        'fire',
        tower.currentStats.pierce,
        tower.currentStats.splashRadius || 30,
        undefined,
        '#ef4444',
        6
      );
    } else if (def.class === 'support' && tower.currentStats.damage > 0) {
      sound.playWater();
      this.spawnProjectile(
        tower.x,
        tower.y,
        target,
        400,
        tower.currentStats.damage,
        tower.currentStats.damageType,
        tower.currentStats.pierce,
        tower.currentStats.splashRadius || 30,
        tower.currentStats.slowEffect,
        '#38bdf8',
        6
      );
    }
  }

  private triggerChainLightning(
    startX: number,
    startY: number,
    firstTarget: ActiveEnemy,
    damage: number,
    maxChains = 4
  ) {
    sound.playLightning();
    let currentTarget: ActiveEnemy | null = firstTarget;
    let prevX = startX;
    let prevY = startY;
    const hitIds = new Set<string>();

    for (let chain = 0; chain < maxChains && currentTarget; chain++) {
      hitIds.add(currentTarget.instanceId);

      this.state.lightningEffects.push({
        x1: prevX,
        y1: prevY,
        x2: currentTarget.x,
        y2: currentTarget.y,
        life: 0.22,
        maxLife: 0.22,
        color: '#38bdf8',
      });

      this.dealDamage(currentTarget, damage, 'lightning');
      this.createExplosionParticles(currentTarget.x, currentTarget.y, '#38bdf8', 4);

      prevX = currentTarget.x;
      prevY = currentTarget.y;

      const nextCandidates = this.state.enemies.filter(
        (e) => !hitIds.has(e.instanceId) && Math.hypot(e.x - prevX, e.y - prevY) <= 140
      );

      if (nextCandidates.length > 0) {
        currentTarget = nextCandidates.reduce((a, b) =>
          Math.hypot(a.x - prevX, a.y - prevY) < Math.hypot(b.x - prevX, b.y - prevY) ? a : b
        );
      } else {
        currentTarget = null;
      }
    }
  }

  private spawnProjectile(
    sourceX: number,
    sourceY: number,
    target: ActiveEnemy,
    speed: number,
    damage: number,
    damageType: TowerStats['damageType'],
    pierce: number,
    splashRadius?: number,
    slowEffect?: TowerStats['slowEffect'],
    color = '#fff',
    size = 5,
    chainCount?: number,
    knockbackPower?: number
  ) {
    this.state.projectiles.push({
      id: `proj_${this.nextEntityId++}`,
      sourceX,
      sourceY,
      x: sourceX,
      y: sourceY,
      targetId: target.instanceId,
      targetX: target.x,
      targetY: target.y,
      speed,
      damage,
      damageType,
      pierce,
      splashRadius,
      slowEffect,
      chainCount,
      knockbackPower,
      color,
      size,
      hitsLeft: pierce,
      hitEnemyIds: new Set<string>(),
      progress: 0,
    });
  }

  private updateProjectiles(dt: number) {
    for (let pIdx = this.state.projectiles.length - 1; pIdx >= 0; pIdx--) {
      const proj = this.state.projectiles[pIdx];

      // Track target if still alive
      const target = this.state.enemies.find((e) => e.instanceId === proj.targetId);
      if (target) {
        proj.targetX = target.x;
        proj.targetY = target.y;
      }

      const dx = proj.targetX - proj.x;
      const dy = proj.targetY - proj.y;
      const dist = Math.hypot(dx, dy);
      const step = proj.speed * dt;

      if (dist <= step || dist < 12) {
        // Hit target!
        this.resolveProjectileImpact(proj);
        this.state.projectiles.splice(pIdx, 1);
      } else {
        proj.x += (dx / dist) * step;
        proj.y += (dy / dist) * step;
      }
    }
  }

  private resolveProjectileImpact(proj: Projectile) {
    // If splash radius exists, hit all nearby enemies!
    if (proj.splashRadius && proj.splashRadius > 0) {
      sound.playExplosion();
      this.createExplosionParticles(proj.x, proj.y, proj.color, 12);

      for (let i = this.state.enemies.length - 1; i >= 0; i--) {
        const e = this.state.enemies[i];
        const dist = Math.hypot(e.x - proj.x, e.y - proj.y);
        if (dist <= proj.splashRadius) {
          if (proj.knockbackPower && proj.knockbackPower > 0) {
            e.progress = Math.max(0, e.progress - proj.knockbackPower);
            const path = this.map.paths[e.pathId || 0];
            const newPos = this.getPositionAlongPath(path, e.progress);
            e.x = newPos.x;
            e.y = newPos.y;
          }
          if (proj.damageType === 'water') {
            e.statusEffects.wet = 6.0;
          }
          if (proj.damageType === 'flash') {
            e.statusEffects.stun = 1.5;
          }

          // Inner radius 100% damage vs outer falloff (50% damage)
          let finalSplashDamage = proj.damage;
          const innerRadius = proj.splashRadius * 0.45;
          if (dist > innerRadius) {
            finalSplashDamage = Math.max(1, Math.round(proj.damage * 0.5));
          }

          this.dealDamage(e, finalSplashDamage, proj.damageType, proj.slowEffect);
        }
      }
    } else {
      // Single or piercing projectile
      for (let i = this.state.enemies.length - 1; i >= 0; i--) {
        const e = this.state.enemies[i];
        if (!e || e.hp <= 0) continue;
        if (proj.hitEnemyIds.has(e.instanceId)) continue;

        const dist = Math.hypot(e.x - proj.x, e.y - proj.y);
        if (dist <= 18) {
          proj.hitEnemyIds.add(e.instanceId);
          proj.hitsLeft--;

          if (proj.knockbackPower && proj.knockbackPower > 0) {
            e.progress = Math.max(0, e.progress - proj.knockbackPower);
            const path = this.map.paths[e.pathId || 0];
            const newPos = this.getPositionAlongPath(path, e.progress);
            e.x = newPos.x;
            e.y = newPos.y;
          }
          if (proj.damageType === 'water') {
            e.statusEffects.wet = 6.0;
          }
          if (proj.damageType === 'flash') {
            e.statusEffects.stun = 1.5;
          }

          this.dealDamage(e, proj.damage, proj.damageType, proj.slowEffect);

          if (proj.hitsLeft <= 0) break;
        }
      }
    }
  }

  private dealDamage(
    enemy: ActiveEnemy,
    damage: number,
    damageType: TowerStats['damageType'],
    slowEffect?: TowerStats['slowEffect'],
    armorPenetration = 0
  ): boolean {
    if (!enemy || enemy.hp <= 0) {
      this.popEnemy(enemy);
      return false;
    }

    const def = ENEMIES_DATA[enemy.enemyId];
    if (!def) {
      this.popEnemy(enemy);
      return false;
    }

    // Check Immunities
    if (def.physicalImmune && damageType === 'physical') {
      this.createFloatingText(enemy.x, enemy.y - 12, 'IMMUNE!', '#94a3b8');
      return false;
    }
    if (def.magicImmune && damageType === 'magic') {
      this.createFloatingText(enemy.x, enemy.y - 12, 'IMMUNE!', '#94a3b8');
      return false;
    }

    let finalDamage = Math.max(1, damage);

    // Armor reduction with armor penetration
    if (damageType === 'physical' && def.armor) {
      const effectiveArmor = Math.max(0, def.armor * (1 - armorPenetration / 100));
      finalDamage = Math.max(1, finalDamage * (1 - effectiveArmor / 100));
    }

    // Titanslayer Creed: Bonus damage against Bosses
    if (def.isBoss && this.techTree['titanslayer_creed']) {
      finalDamage *= 1 + this.techTree['titanslayer_creed'] * 0.20;
    }

    // Astral Focus: Bonus to Flash / Holy damage
    if ((damageType === 'flash' || damageType === 'holy') && this.techTree['astral_focus']) {
      finalDamage *= 1 + this.techTree['astral_focus'] * 0.15;
    }

    // Elemental Shatter Combo: Frozen target takes 2x damage from Fire or Blunt/Siege attacks!
    if (enemy.statusEffects.frozen && enemy.statusEffects.frozen > 0 && damageType === 'fire') {
      const shatterMult = 2.0 * (1 + (this.techTree['elemental_synergy'] || 0) * 0.25);
      finalDamage *= shatterMult;
      enemy.statusEffects.frozen = 0; // Shatter ice!
      sound.playExplosion();
      if (this.onShatter) this.onShatter();
      this.createFloatingText(enemy.x, enemy.y - 20, `SHATTER COMBO! ${shatterMult.toFixed(1)}x`, '#38bdf8');
    }

    // Elemental Electrocute Combo: Wet target takes 2.5x critical damage from Lightning + 2s Stun!
    if (enemy.statusEffects.wet && enemy.statusEffects.wet > 0 && damageType === 'lightning') {
      const electroMult = 2.5 * (1 + (this.techTree['storm_conduit'] || 0) * 0.25);
      const stunDur = 2.0 + (this.techTree['storm_conduit'] || 0) * 0.6;
      finalDamage *= electroMult;
      enemy.statusEffects.stun = Math.max(enemy.statusEffects.stun || 0, stunDur);
      sound.playLightning();
      if (this.onElectrocute) this.onElectrocute();
      this.createFloatingText(enemy.x, enemy.y - 25, `⚡ ELECTROCUTE! ${electroMult.toFixed(1)}x`, '#38bdf8');
    }

    // Flash attacks stun briefly
    if (damageType === 'flash') {
      enemy.statusEffects.stun = Math.max(enemy.statusEffects.stun || 0, 1.2);
    }

    // Holy bonus against Undead
    if (damageType === 'holy' && (enemy.enemyId === 'skeleton' || enemy.enemyId === 'wraith' || enemy.enemyId === 'lich_lord')) {
      finalDamage *= 1.5;
    }

    enemy.hp = Math.max(0, enemy.hp - finalDamage);

    // Apply slow if specified
    if (slowEffect) {
      enemy.statusEffects.frozen = Math.max(enemy.statusEffects.frozen || 0, slowEffect.duration);
    }

    // Immediately pop enemy if hp drops to 0 or below!
    if (enemy.hp <= 0.001) {
      enemy.hp = 0;
      this.popEnemy(enemy);
      return true;
    }

    return false;
  }

  private selectTarget(
    x: number,
    y: number,
    range: number,
    priority: TargetPriority,
    hasCamoDetection: boolean
  ): ActiveEnemy | null {
    const candidates = this.state.enemies.filter((e) => {
      if (!e || e.hp <= 0) return false;
      const def = ENEMIES_DATA[e.enemyId];
      if (!def) return false;
      if (def.isStealth && !hasCamoDetection) return false;
      const dist = Math.hypot(e.x - x, e.y - y);
      return dist <= range;
    });

    if (candidates.length === 0) return null;

    if (priority === 'first') {
      return candidates.reduce((prev, curr) => (curr.progress > prev.progress ? curr : prev));
    } else if (priority === 'last') {
      return candidates.reduce((prev, curr) => (curr.progress < prev.progress ? curr : prev));
    } else if (priority === 'strong') {
      return candidates.reduce((prev, curr) => (curr.hp > prev.hp ? curr : prev));
    } else {
      // Close
      return candidates.reduce((prev, curr) => {
        const dCurr = Math.hypot(curr.x - x, curr.y - y);
        const dPrev = Math.hypot(prev.x - x, prev.y - y);
        return dCurr < dPrev ? curr : prev;
      });
    }
  }

  private onWaveCompleted() {
    this.state.waveInProgress = false;
    const wave = this.waves[this.state.currentWaveIndex];
    const rewardBonus = wave?.rewardBonus || 100;

    // Collect Gold from Merchant towers
    let merchantGold = 0;
    this.state.towers.forEach((t) => {
      if (t.currentStats.goldPerWave) {
        merchantGold += t.currentStats.goldPerWave;
      }
    });

    const totalReward = rewardBonus + merchantGold + this.state.incomePerWave;
    this.state.gold += totalReward;
    sound.playCoin();
    this.createFloatingText(500, 300, `WAVE ${this.state.currentWaveIndex + 1} CLEARED! +${totalReward} Gold`, '#22c55e');

    this.state.currentWaveIndex++;

    const hasRemainingBosses = this.state.enemies.some((e) => {
      const def = ENEMIES_DATA[e.enemyId];
      return def?.isBoss;
    });
    if (!hasRemainingBosses) {
      sound.stopBossBgm();
      this.state.activeBossTrailer = null;
    }

    if (this.state.currentWaveIndex >= this.waves.length) {
      this.state.isVictory = true;
      sound.playVictory();
    } else if (this.state.autoStartWave) {
      setTimeout(() => this.startWave(), 1000);
    }

    this.notify();
  }

  // Helper Geometry & Waypoints
  private getPositionAlongPath(path: { x: number; y: number }[], distance: number): { x: number; y: number } {
    let accumulated = 0;
    for (let i = 0; i < path.length - 1; i++) {
      const p1 = path[i];
      const p2 = path[i + 1];
      const segLen = Math.hypot(p2.x - p1.x, p2.y - p1.y);

      if (accumulated + segLen >= distance || i === path.length - 2) {
        const remaining = distance - accumulated;
        const ratio = Math.max(0, Math.min(1, segLen === 0 ? 0 : remaining / segLen));
        return {
          x: p1.x + (p2.x - p1.x) * ratio,
          y: p1.y + (p2.y - p1.y) * ratio,
        };
      }
      accumulated += segLen;
    }
    return path[path.length - 1];
  }

  private getPathTotalLength(path: { x: number; y: number }[]): number {
    let len = 0;
    for (let i = 0; i < path.length - 1; i++) {
      len += Math.hypot(path[i + 1].x - path[i].x, path[i + 1].y - path[i].y);
    }
    return len;
  }

  private distanceToSegment(px: number, py: number, x1: number, y1: number, x2: number, y2: number): number {
    const dx = x2 - x1;
    const dy = y2 - y1;
    const l2 = dx * dx + dy * dy;
    if (l2 === 0) return Math.hypot(px - x1, py - y1);
    let t = ((px - x1) * dx + (py - y1) * dy) / l2;
    t = Math.max(0, Math.min(1, t));
    return Math.hypot(px - (x1 + t * dx), py - (y1 + t * dy));
  }

  private getNearestPointOnRoad(x: number, y: number): { x: number; y: number } {
    let nearest = { x: 500, y: 300 };
    let minD = 999999;
    for (const path of this.map.paths) {
      for (let i = 0; i < path.length - 1; i++) {
        const p1 = path[i];
        const p2 = path[i + 1];
        const dx = p2.x - p1.x;
        const dy = p2.y - p1.y;
        const l2 = dx * dx + dy * dy;
        let t = l2 === 0 ? 0 : ((x - p1.x) * dx + (y - p1.y) * dy) / l2;
        t = Math.max(0, Math.min(1, t));
        const projX = p1.x + t * dx;
        const projY = p1.y + t * dy;
        const d = Math.hypot(x - projX, y - projY);
        if (d < minD) {
          minD = d;
          nearest = { x: projX, y: projY };
        }
      }
    }
    return nearest;
  }

  private createFloatingText(x: number, y: number, text: string, color: string) {
    this.state.floatingTexts.push({
      id: `text_${this.nextEntityId++}`,
      x,
      y,
      text,
      color,
      life: 0.9,
      maxLife: 0.9,
    });
  }

  private createExplosionParticles(x: number, y: number, color: string, count = 10) {
    for (let i = 0; i < count; i++) {
      const angle = Math.random() * Math.PI * 2;
      const speed = 40 + Math.random() * 80;
      this.state.particles.push({
        x,
        y,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed,
        color,
        size: 2 + Math.random() * 3,
        life: 0.45,
        maxLife: 0.45,
      });
    }
  }

  private updateParticles(dt: number) {
    // Floating texts
    for (let i = this.state.floatingTexts.length - 1; i >= 0; i--) {
      const ft = this.state.floatingTexts[i];
      ft.life -= dt;
      ft.y -= 25 * dt;
      if (ft.life <= 0) this.state.floatingTexts.splice(i, 1);
    }

    // Particles
    for (let i = this.state.particles.length - 1; i >= 0; i--) {
      const p = this.state.particles[i];
      p.life -= dt;
      p.x += p.vx * dt;
      p.y += p.vy * dt;
      if (p.life <= 0) this.state.particles.splice(i, 1);
    }

    // Lightning effects
    for (let i = this.state.lightningEffects.length - 1; i >= 0; i--) {
      const le = this.state.lightningEffects[i];
      le.life -= dt;
      if (le.life <= 0) this.state.lightningEffects.splice(i, 1);
    }
  }

  private notify() {
    if (this.onStateChange) {
      this.onStateChange({ ...this.state });
    }
  }
}
