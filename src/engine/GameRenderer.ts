import { GameEngineState } from './GameEngine';
import {
  MapDefinition,
  PlacedTower,
  PlacedHero,
  ActiveEnemy,
  Projectile,
  LightningChainEffect,
  InteractiveEnvObject,
} from '../types/game';
import { TOWERS_DATA } from '../data/towers';
import { ENEMIES_DATA } from '../data/enemies';
import { HEROES_DATA } from '../data/heroes';
import { SKINS_CATALOG } from '../data/skins';

export class GameRenderer {
  private ctx: CanvasRenderingContext2D;
  private canvas: HTMLCanvasElement;
  private animTimer = 0;

  constructor(canvas: HTMLCanvasElement) {
    this.canvas = canvas;
    this.ctx = canvas.getContext('2d')!;
  }

  public render(
    state: GameEngineState,
    map: MapDefinition,
    hoverPos: { x: number; y: number } | null,
    placingTowerId: string | null,
    isPlacementValid: boolean,
    equippedSkins?: Record<string, string>
  ) {
    const ctx = this.ctx;
    const w = this.canvas.width;
    const h = this.canvas.height;
    this.animTimer += 0.02;

    ctx.clearRect(0, 0, w, h);

    // 1. Draw Background Terrain
    this.drawTerrain(map, w, h);

    // 1.5 Draw Atmospheric Weather & Environmental Particles
    this.drawWeather(map, w, h);

    // 2. Draw Paths (Roads)
    this.drawPaths(map);

    // 3. Draw Obstacles
    this.drawObstacles(map);

    // 3.5 Draw Interactive Environment Objects
    if (state.interactiveObjects) {
      this.drawInteractiveObjects(state.interactiveObjects);
    }

    // 4. Draw Placement Hover Range Circle (if player is dragging a tower)
    if (hoverPos && placingTowerId) {
      const def = TOWERS_DATA[placingTowerId];
      if (def) {
        ctx.save();
        ctx.beginPath();
        ctx.arc(hoverPos.x, hoverPos.y, def.baseStats.range, 0, Math.PI * 2);
        ctx.fillStyle = isPlacementValid ? 'rgba(34, 197, 94, 0.2)' : 'rgba(239, 68, 68, 0.25)';
        ctx.fill();
        ctx.strokeStyle = isPlacementValid ? '#22c55e' : '#ef4444';
        ctx.lineWidth = 2;
        ctx.setLineDash([6, 6]);
        ctx.stroke();

        // Ghost icon
        ctx.font = '24px serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(def.icon, hoverPos.x, hoverPos.y);
        ctx.restore();
      }
    }

    // 5. Draw Selected Tower Range Circle
    if (state.selectedTowerInstanceId) {
      const selected = state.towers.find((t) => t.instanceId === state.selectedTowerInstanceId);
      if (selected) {
        ctx.save();
        ctx.beginPath();
        ctx.arc(selected.x, selected.y, selected.currentStats.range, 0, Math.PI * 2);
        ctx.fillStyle = 'rgba(245, 158, 11, 0.12)';
        ctx.fill();
        ctx.strokeStyle = '#f59e0b';
        ctx.lineWidth = 2;
        ctx.setLineDash([4, 4]);
        ctx.stroke();
        ctx.restore();
      }
    }

    // 6. Draw Barracks Soldiers on Paths
    state.towers.forEach((tower) => {
      if (tower.soldiers) {
        tower.soldiers.forEach((soldier) => {
          // Rally line to tower
          ctx.beginPath();
          ctx.moveTo(tower.x, tower.y);
          ctx.lineTo(soldier.x, soldier.y);
          ctx.strokeStyle = 'rgba(255, 255, 255, 0.15)';
          ctx.lineWidth = 1;
          ctx.stroke();

          // Soldier body
          ctx.beginPath();
          ctx.arc(soldier.x, soldier.y, 10, 0, Math.PI * 2);
          ctx.fillStyle = '#3b82f6';
          ctx.fill();
          ctx.strokeStyle = '#1d4ed8';
          ctx.lineWidth = 2;
          ctx.stroke();

          ctx.font = '12px serif';
          ctx.textAlign = 'center';
          ctx.textBaseline = 'middle';
          ctx.fillText('🛡️', soldier.x, soldier.y);
        });
      }
    });

    // 7. Draw Placed Towers
    state.towers.forEach((tower) => {
      this.drawTower(tower, state.selectedTowerInstanceId === tower.instanceId, equippedSkins);
    });

    // 8. Draw Hero
    if (state.hero) {
      this.drawHero(state.hero, equippedSkins);
    }

    // 9. Draw Enemies
    state.enemies.forEach((enemy) => {
      this.drawEnemy(enemy);
    });

    // 10. Draw Projectiles
    state.projectiles.forEach((proj) => {
      this.drawProjectile(proj);
    });

    // 10.5 Draw Lightning Chain Arcs
    if (state.lightningEffects && state.lightningEffects.length > 0) {
      this.drawLightning(state.lightningEffects);
    }

    // 11. Draw Particles
    state.particles.forEach((p) => {
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
      ctx.fillStyle = p.color;
      ctx.globalAlpha = Math.max(0, p.life / p.maxLife);
      ctx.fill();
      ctx.globalAlpha = 1.0;
    });

    // 12. Draw Floating Texts
    state.floatingTexts.forEach((ft) => {
      ctx.save();
      ctx.font = 'bold 13px sans-serif';
      ctx.fillStyle = ft.color;
      ctx.textAlign = 'center';
      ctx.shadowColor = '#000';
      ctx.shadowBlur = 4;
      ctx.globalAlpha = Math.max(0, ft.life / ft.maxLife);
      ctx.fillText(ft.text, ft.x, ft.y);
      ctx.restore();
    });
  }

  private drawTerrain(map: MapDefinition, w: number, h: number) {
    const ctx = this.ctx;

    if (map.backgroundTheme === 'grass') {
      const grad = ctx.createLinearGradient(0, 0, w, h);
      grad.addColorStop(0, '#1c3d25');
      grad.addColorStop(1, '#142c1b');
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, w, h);

      // Subtle grass grid pattern
      ctx.fillStyle = 'rgba(34, 197, 94, 0.04)';
      for (let x = 0; x < w; x += 40) {
        for (let y = 0; y < h; y += 40) {
          ctx.fillRect(x + 2, y + 2, 4, 4);
        }
      }
    } else if (map.backgroundTheme === 'forest') {
      const grad = ctx.createLinearGradient(0, 0, w, h);
      grad.addColorStop(0, '#0f291e');
      grad.addColorStop(1, '#081711');
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, w, h);
    } else if (map.backgroundTheme === 'snow') {
      const grad = ctx.createLinearGradient(0, 0, w, h);
      grad.addColorStop(0, '#1e293b');
      grad.addColorStop(1, '#0f172a');
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, w, h);
    } else if (map.backgroundTheme === 'hell') {
      const grad = ctx.createLinearGradient(0, 0, w, h);
      grad.addColorStop(0, '#261214');
      grad.addColorStop(1, '#17090b');
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, w, h);
    } else {
      // Void / Astral theme
      const grad = ctx.createLinearGradient(0, 0, w, h);
      grad.addColorStop(0, '#090514');
      grad.addColorStop(0.5, '#1e1035');
      grad.addColorStop(1, '#0b0416');
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, w, h);

      // Starfield dots
      ctx.fillStyle = 'rgba(192, 132, 252, 0.4)';
      for (let s = 0; s < 40; s++) {
        const sx = (s * 137) % w;
        const sy = (s * 93) % h;
        ctx.fillRect(sx, sy, 2, 2);
      }
    }
  }

  private drawWeather(map: MapDefinition, w: number, h: number) {
    const ctx = this.ctx;
    const t = this.animTimer;

    ctx.save();
    if (map.backgroundTheme === 'hell') {
      // Floating lava embers drifting upward
      ctx.fillStyle = '#f97316';
      for (let i = 0; i < 28; i++) {
        const x = ((i * 123 + Math.sin(t + i) * 30) % w + w) % w;
        const y = ((h - ((t * 60 + i * 45) % h)) + h) % h;
        const size = (i % 3) + 1.5;
        ctx.globalAlpha = 0.35 + Math.sin(t * 2 + i) * 0.25;
        ctx.beginPath();
        ctx.arc(x, y, size, 0, Math.PI * 2);
        ctx.fill();
      }
    } else if (map.backgroundTheme === 'snow') {
      // Drifting snowflakes swaying gently down
      ctx.fillStyle = '#e2e8f0';
      for (let i = 0; i < 35; i++) {
        const x = ((i * 97 + Math.cos(t * 0.8 + i) * 40) % w + w) % w;
        const y = ((t * 40 + i * 35) % h + h) % h;
        const size = (i % 3) + 1;
        ctx.globalAlpha = 0.4 + Math.sin(t + i) * 0.2;
        ctx.beginPath();
        ctx.arc(x, y, size, 0, Math.PI * 2);
        ctx.fill();
      }
    } else if (map.backgroundTheme === 'forest') {
      // Falling sylvan leaves and pollen motes
      ctx.fillStyle = '#84cc16';
      for (let i = 0; i < 22; i++) {
        const x = ((i * 141 + Math.sin(t * 0.7 + i) * 50) % w + w) % w;
        const y = ((t * 30 + i * 40) % h + h) % h;
        ctx.globalAlpha = 0.3 + Math.sin(t + i) * 0.15;
        ctx.beginPath();
        ctx.ellipse(x, y, 3, 1.5, t + i, 0, Math.PI * 2);
        ctx.fill();
      }
    } else if (map.backgroundTheme === 'void') {
      // Shimmering cosmic nebulae motes
      ctx.fillStyle = '#c084fc';
      for (let i = 0; i < 30; i++) {
        const x = (i * 131) % w;
        const y = (i * 87) % h;
        const pulse = Math.sin(t * 3 + i) * 0.5 + 0.5;
        ctx.globalAlpha = 0.2 + pulse * 0.5;
        ctx.beginPath();
        ctx.arc(x, y, 1.5 + pulse, 0, Math.PI * 2);
        ctx.fill();
      }
    } else {
      // Gentle sunlight dust particles on grass/coastal
      ctx.fillStyle = '#fef08a';
      for (let i = 0; i < 18; i++) {
        const x = ((i * 153 + Math.sin(t * 0.5 + i) * 20) % w + w) % w;
        const y = ((i * 111 + Math.cos(t * 0.5 + i) * 20) % h + h) % h;
        ctx.globalAlpha = 0.25 + Math.sin(t + i) * 0.15;
        ctx.beginPath();
        ctx.arc(x, y, 1.5, 0, Math.PI * 2);
        ctx.fill();
      }
    }
    ctx.restore();
  }

  private drawPaths(map: MapDefinition) {
    const ctx = this.ctx;

    map.paths.forEach((path) => {
      if (path.length < 2) return;

      // Outer cobblestone edge
      ctx.beginPath();
      ctx.moveTo(path[0].x, path[0].y);
      for (let i = 1; i < path.length; i++) {
        ctx.lineTo(path[i].x, path[i].y);
      }
      ctx.lineCap = 'round';
      ctx.lineJoin = 'round';
      ctx.lineWidth = map.pathWidth + 8;
      ctx.strokeStyle = map.backgroundTheme === 'hell' ? '#7f1d1d' : '#475569';
      ctx.stroke();

      // Main inner roadway
      ctx.beginPath();
      ctx.moveTo(path[0].x, path[0].y);
      for (let i = 1; i < path.length; i++) {
        ctx.lineTo(path[i].x, path[i].y);
      }
      ctx.lineWidth = map.pathWidth;
      ctx.strokeStyle = map.backgroundTheme === 'hell' ? '#450a0a' : map.backgroundTheme === 'snow' ? '#334155' : '#78350f';
      ctx.stroke();

      // Stone paver center dashed line
      ctx.beginPath();
      ctx.moveTo(path[0].x, path[0].y);
      for (let i = 1; i < path.length; i++) {
        ctx.lineTo(path[i].x, path[i].y);
      }
      ctx.lineWidth = 2;
      ctx.setLineDash([8, 8]);
      ctx.strokeStyle = 'rgba(255, 255, 255, 0.15)';
      ctx.stroke();
      ctx.setLineDash([]);

      // Start portal & End Citadel Gate
      const startP = path[0];
      const endP = path[path.length - 1];

      // Spawn Portal
      ctx.beginPath();
      ctx.arc(startP.x, startP.y, 18, 0, Math.PI * 2);
      ctx.fillStyle = '#dc2626';
      ctx.fill();
      ctx.strokeStyle = '#ef4444';
      ctx.lineWidth = 3;
      ctx.stroke();
      ctx.font = '16px serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText('🚪', startP.x, startP.y);

      // Castle Citadel
      ctx.beginPath();
      ctx.arc(endP.x, endP.y, 22, 0, Math.PI * 2);
      ctx.fillStyle = '#3b82f6';
      ctx.fill();
      ctx.strokeStyle = '#60a5fa';
      ctx.lineWidth = 3;
      ctx.stroke();
      ctx.font = '20px serif';
      ctx.fillText('🏰', endP.x, endP.y);
    });
  }

  private drawObstacles(map: MapDefinition) {
    const ctx = this.ctx;
    map.obstacles.forEach((obs) => {
      ctx.save();
      ctx.beginPath();
      ctx.arc(obs.x, obs.y, obs.radius, 0, Math.PI * 2);

      if (obs.type === 'tree') {
        ctx.fillStyle = '#14532d';
        ctx.fill();
        ctx.strokeStyle = '#166534';
        ctx.lineWidth = 3;
        ctx.stroke();
        ctx.font = `${Math.round(obs.radius * 1.3)}px serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('🌲', obs.x, obs.y);
      } else if (obs.type === 'water') {
        ctx.fillStyle = map.backgroundTheme === 'hell' ? '#991b1b' : '#0369a1';
        ctx.fill();
        ctx.strokeStyle = map.backgroundTheme === 'hell' ? '#f97316' : '#38bdf8';
        ctx.lineWidth = 2;
        ctx.stroke();
        ctx.font = `${Math.round(obs.radius * 1.1)}px serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(map.backgroundTheme === 'hell' ? '🔥' : '🌊', obs.x, obs.y);
      } else if (obs.type === 'rock') {
        ctx.fillStyle = '#334155';
        ctx.fill();
        ctx.strokeStyle = '#475569';
        ctx.lineWidth = 2;
        ctx.stroke();
        ctx.font = `${Math.round(obs.radius * 1.2)}px serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('🪨', obs.x, obs.y);
      } else {
        // Wall
        ctx.fillStyle = '#1e293b';
        ctx.fill();
        ctx.strokeStyle = '#64748b';
        ctx.lineWidth = 3;
        ctx.stroke();
        ctx.font = `${Math.round(obs.radius * 1.2)}px serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('🧱', obs.x, obs.y);
      }
      ctx.restore();
    });
  }

  private drawTower(tower: PlacedTower, isSelected: boolean, equippedSkins?: Record<string, string>) {
    const ctx = this.ctx;
    const def = TOWERS_DATA[tower.towerId];
    if (!def) return;

    let icon = def.icon;
    let color = def.color;

    if (equippedSkins && equippedSkins[tower.towerId]) {
      const skin = SKINS_CATALOG.find((s) => s.id === equippedSkins[tower.towerId]);
      if (skin) {
        if (skin.visualAlteration.icon) icon = skin.visualAlteration.icon;
        if (skin.visualAlteration.color) color = skin.visualAlteration.color;
      }
    }

    ctx.save();
    // Base pedestal
    ctx.beginPath();
    ctx.arc(tower.x, tower.y, 22, 0, Math.PI * 2);
    ctx.fillStyle = isSelected ? '#f59e0b' : '#1e293b';
    ctx.fill();
    ctx.strokeStyle = color;
    ctx.lineWidth = isSelected ? 4 : 2;
    ctx.stroke();

    // Tower Icon
    ctx.font = '22px serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(icon, tower.x, tower.y);

    // Tier dots (Path 1, Path 2, Path 3)
    const tiers = tower.upgrades;
    const dotY = tower.y + 16;
    for (let p = 0; p < 3; p++) {
      const dotX = tower.x - 10 + p * 10;
      ctx.beginPath();
      ctx.arc(dotX, dotY, 3, 0, Math.PI * 2);
      ctx.fillStyle = tiers[p] > 0 ? '#fbbf24' : '#475569';
      ctx.fill();
    }

    ctx.restore();
  }

  private drawHero(hero: PlacedHero, equippedSkins?: Record<string, string>) {
    const ctx = this.ctx;
    const def = HEROES_DATA[hero.heroId];
    if (!def) return;

    let icon = def.icon;
    let color = '#eab308';
    let auraColor = 'rgba(234, 179, 8, 0.15)';

    if (equippedSkins && equippedSkins[hero.heroId]) {
      const skin = SKINS_CATALOG.find((s) => s.id === equippedSkins[hero.heroId]);
      if (skin) {
        if (skin.visualAlteration.icon) icon = skin.visualAlteration.icon;
        if (skin.visualAlteration.color) {
          color = skin.visualAlteration.color;
          auraColor = `${color}25`;
        }
      }
    }

    ctx.save();

    // Destination indicator if hero is moving
    if (hero.isMoving && hero.targetX !== null && hero.targetX !== undefined && hero.targetY !== null && hero.targetY !== undefined) {
      ctx.beginPath();
      ctx.moveTo(hero.x, hero.y);
      ctx.lineTo(hero.targetX, hero.targetY);
      ctx.strokeStyle = 'rgba(56, 189, 248, 0.5)';
      ctx.lineWidth = 1.5;
      ctx.setLineDash([4, 4]);
      ctx.stroke();
      ctx.setLineDash([]);

      ctx.beginPath();
      ctx.arc(hero.targetX, hero.targetY, 8, 0, Math.PI * 2);
      ctx.fillStyle = 'rgba(56, 189, 248, 0.3)';
      ctx.fill();
      ctx.strokeStyle = '#38bdf8';
      ctx.lineWidth = 2;
      ctx.stroke();

      ctx.font = '12px serif';
      ctx.fillText('🚩', hero.targetX, hero.targetY - 8);
    }

    // Hero Health Bar
    const hpRatio = Math.max(0, Math.min(1, (hero.hp || 2500) / (hero.maxHp || 2500)));
    const barW = 40;
    const barH = 5;
    const barX = hero.x - barW / 2;
    const barY = hero.y - 32;

    ctx.fillStyle = 'rgba(0, 0, 0, 0.7)';
    ctx.fillRect(barX - 1, barY - 1, barW + 2, barH + 2);

    ctx.fillStyle = hpRatio > 0.5 ? '#22c55e' : hpRatio > 0.25 ? '#f59e0b' : '#ef4444';
    ctx.fillRect(barX, barY, barW * hpRatio, barH);

    // Hero Golden Aura ring
    ctx.beginPath();
    ctx.arc(hero.x, hero.y, 26, 0, Math.PI * 2);
    ctx.fillStyle = auraColor;
    ctx.fill();
    ctx.strokeStyle = color;
    ctx.lineWidth = 3;
    ctx.stroke();

    // Hero Icon
    ctx.font = '26px serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(icon, hero.x, hero.y);

    // Level badge
    ctx.beginPath();
    ctx.arc(hero.x + 16, hero.y - 16, 9, 0, Math.PI * 2);
    ctx.fillStyle = '#dc2626';
    ctx.fill();
    ctx.strokeStyle = '#fff';
    ctx.lineWidth = 1.5;
    ctx.stroke();

    ctx.font = 'bold 10px sans-serif';
    ctx.fillStyle = '#fff';
    ctx.fillText(`${hero.level}`, hero.x + 16, hero.y - 16);

    ctx.restore();
  }

  private drawInteractiveObjects(objects: InteractiveEnvObject[]) {
    const ctx = this.ctx;
    const t = this.animTimer;

    objects.forEach((obj) => {
      ctx.save();
      const isReady = obj.cooldownRemaining <= 0;

      // Glow ring for ready objects
      if (isReady) {
        ctx.beginPath();
        const pulse = Math.sin(t * 3 + obj.x) * 4;
        ctx.arc(obj.x, obj.y, obj.radius + pulse, 0, Math.PI * 2);
        ctx.fillStyle = obj.effectType === 'explosion' ? 'rgba(239, 68, 68, 0.2)' : 'rgba(56, 189, 248, 0.2)';
        ctx.fill();
        ctx.strokeStyle = obj.effectType === 'explosion' ? '#ef4444' : '#38bdf8';
        ctx.lineWidth = 1.5;
        ctx.stroke();
      }

      // Base pedestal
      ctx.beginPath();
      ctx.arc(obj.x, obj.y, obj.radius, 0, Math.PI * 2);
      ctx.fillStyle = isReady ? '#1e293b' : '#0f172a';
      ctx.fill();
      ctx.strokeStyle = isReady ? (obj.effectType === 'explosion' ? '#f87171' : '#60a5fa') : '#475569';
      ctx.lineWidth = 2;
      ctx.stroke();

      // Object icon
      ctx.font = `${Math.round(obj.radius * 1.1)}px serif`;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.globalAlpha = isReady ? 1.0 : 0.4;
      ctx.fillText(obj.icon, obj.x, obj.y);
      ctx.globalAlpha = 1.0;

      // Cooldown or label text
      if (!isReady) {
        ctx.font = 'bold 11px sans-serif';
        ctx.fillStyle = '#f87171';
        ctx.fillText(`${Math.ceil(obj.cooldownRemaining)}s`, obj.x, obj.y + obj.radius + 12);
      } else {
        ctx.font = 'bold 9px sans-serif';
        ctx.fillStyle = '#cbd5e1';
        ctx.fillText(obj.label, obj.x, obj.y + obj.radius + 11);
      }

      ctx.restore();
    });
  }

  private drawEnemy(enemy: ActiveEnemy) {
    const ctx = this.ctx;
    const def = ENEMIES_DATA[enemy.enemyId];
    if (!def) return;

    ctx.save();

    // Flying Wyvern shadow offset
    if (def.isFlying) {
      ctx.beginPath();
      ctx.ellipse(enemy.x, enemy.y + 16, def.size * 0.8, def.size * 0.4, 0, 0, Math.PI * 2);
      ctx.fillStyle = 'rgba(0, 0, 0, 0.35)';
      ctx.fill();
    }

    // Stealth Camo Shimmer
    if (def.isStealth) {
      ctx.globalAlpha = 0.55 + Math.sin(this.animTimer * 5) * 0.2;
    }

    // Physical Body
    ctx.beginPath();
    ctx.arc(enemy.x, enemy.y, def.size, 0, Math.PI * 2);
    ctx.fillStyle = def.color;
    ctx.fill();
    ctx.strokeStyle = def.isBoss ? '#f59e0b' : '#000';
    ctx.lineWidth = def.isBoss ? 4 : 2;
    ctx.stroke();

    // Icon
    ctx.font = `${Math.round(def.size * 1.3)}px serif`;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(def.icon, enemy.x, enemy.y);

    // Wet Water Status Aura
    if (enemy.statusEffects.wet && enemy.statusEffects.wet > 0) {
      ctx.beginPath();
      ctx.arc(enemy.x, enemy.y, def.size + 5, 0, Math.PI * 2);
      ctx.strokeStyle = '#06b6d4';
      ctx.lineWidth = 2.5;
      ctx.setLineDash([4, 4]);
      ctx.stroke();
      ctx.setLineDash([]);
    }

    // Frozen Ice overlay
    if (enemy.statusEffects.frozen && enemy.statusEffects.frozen > 0) {
      ctx.beginPath();
      ctx.arc(enemy.x, enemy.y, def.size + 4, 0, Math.PI * 2);
      ctx.fillStyle = 'rgba(56, 189, 248, 0.4)';
      ctx.fill();
      ctx.strokeStyle = '#38bdf8';
      ctx.lineWidth = 2;
      ctx.stroke();
    }

    // Stun / Flash Dizziness stars
    if (enemy.statusEffects.stun && enemy.statusEffects.stun > 0) {
      ctx.font = '14px serif';
      ctx.textAlign = 'center';
      ctx.fillText('💫', enemy.x, enemy.y - def.size - 14);
    }

    // Health Bar
    const hpRatio = Math.max(0, Math.min(1, enemy.hp / def.maxHp));
    const barW = Math.max(24, def.size * 1.8);
    const barH = 5;
    const barX = enemy.x - barW / 2;
    const barY = enemy.y - def.size - 9;

    ctx.fillStyle = '#000';
    ctx.fillRect(barX - 1, barY - 1, barW + 2, barH + 2);
    ctx.fillStyle = hpRatio > 0.5 ? '#22c55e' : hpRatio > 0.25 ? '#eab308' : '#ef4444';
    const fillW = enemy.hp > 0 ? Math.max(2, Math.round(barW * hpRatio)) : 0;
    ctx.fillRect(barX, barY, fillW, barH);

    ctx.restore();
  }

  private drawLightning(effects: LightningChainEffect[]) {
    const ctx = this.ctx;
    effects.forEach((eff) => {
      const alpha = Math.max(0, eff.life / eff.maxLife);
      ctx.save();
      ctx.strokeStyle = eff.color || '#38bdf8';
      ctx.shadowColor = '#38bdf8';
      ctx.shadowBlur = 8;
      ctx.lineWidth = 2.5;
      ctx.globalAlpha = alpha;

      const dx = eff.x2 - eff.x1;
      const dy = eff.y2 - eff.y1;
      const dist = Math.hypot(dx, dy);
      const segments = Math.max(3, Math.floor(dist / 22));

      ctx.beginPath();
      ctx.moveTo(eff.x1, eff.y1);
      for (let i = 1; i < segments; i++) {
        const t = i / segments;
        const nx = -dy / dist;
        const ny = dx / dist;
        const offset = (Math.random() - 0.5) * 14;
        const px = eff.x1 + dx * t + nx * offset;
        const py = eff.y1 + dy * t + ny * offset;
        ctx.lineTo(px, py);
      }
      ctx.lineTo(eff.x2, eff.y2);
      ctx.stroke();

      ctx.strokeStyle = '#ffffff';
      ctx.lineWidth = 1;
      ctx.stroke();
      ctx.restore();
    });
  }

  private drawProjectile(proj: Projectile) {
    const ctx = this.ctx;
    ctx.save();

    ctx.beginPath();
    ctx.arc(proj.x, proj.y, proj.size, 0, Math.PI * 2);
    ctx.fillStyle = proj.color;
    ctx.shadowColor = proj.color;
    ctx.shadowBlur = 6;
    ctx.fill();

    ctx.restore();
  }
}
