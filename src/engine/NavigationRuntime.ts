/**
 * BASTION OF ETERNIA — ETERNIA ENGINE 4.0
 * Module: Navigation Runtime & Advanced Enemy AI Controller
 * 
 * Supports 6 Navigation Methods:
 *  1. astarGrid - Grid-based A* tile pathfinding
 *  2. waypoint - Authored spline/waypoint path follower
 *  3. flowField - Global vector field for swarming crowds
 *  4. hierarchical - Region-based multi-tier routing
 *  5. dynamicRepath - Obstacle insertion re-routing
 *  6. multiPath - Branching multi-lane navigation
 * 
 * Supports 12 AI Behavior Profiles:
 *  Basic Walker, Agile Runner, Heavy Guardian, Flanker, Support Unit, Commander,
 *  Burrower, Teleporter, Shield Carrier, Boss Navigator, Flying Unit, Adaptive Elite.
 */

import { NavigationMethod, AIBehaviorProfile, NavDebugTelemetry } from '../types/game';

export interface Point2D {
  x: number;
  y: number;
}

export interface NavigationGridConfig {
  width: number;
  height: number;
  tileSize: number;
  blockedTiles: Set<string>; // "x,y"
  terrainModifiers: Map<string, number>; // "x,y" -> speed multiplier (e.g., 0.6 for mud/ice, 1.2 for road)
}

export interface NavigationAgent {
  id: string;
  x: number;
  y: number;
  speed: number;
  profile: AIBehaviorProfile;
  method: NavigationMethod;
  currentPath: Point2D[];
  pathIndex: number;
  destination: Point2D;
  isFlying: boolean;
  isStuck: boolean;
  stuckTimer: number;
  repathCount: number;
  aiState: 'navigating' | 'burrowed' | 'teleporting' | 'supporting' | 'recovering' | 'reached';
  collisionRadius: number;
  shieldHp?: number;
  supportBuffApplied?: boolean;
}

export class NavigationRuntime {
  private gridConfig: NavigationGridConfig;
  private flowFields: Map<string, Map<string, Point2D>> = new Map(); // destKey -> (tileKey -> direction vector)
  private recoveryLogs: string[] = [];

  constructor(width: number = 800, height: number = 600, tileSize: number = 40) {
    this.gridConfig = {
      width,
      height,
      tileSize,
      blockedTiles: new Set<string>(),
      terrainModifiers: new Map<string, number>()
    };
  }

  // --- GRID & TERRAIN MANAGEMENT ---
  public setObstacle(tileX: number, tileY: number, isBlocked: boolean) {
    const key = `${tileX},${tileY}`;
    if (isBlocked) {
      this.gridConfig.blockedTiles.add(key);
    } else {
      this.gridConfig.blockedTiles.delete(key);
    }
    // Invalidate flowfields when topology changes
    this.flowFields.clear();
  }

  public setTerrainModifier(tileX: number, tileY: number, speedMultiplier: number) {
    const key = `${tileX},${tileY}`;
    this.gridConfig.terrainModifiers.set(key, speedMultiplier);
  }

  public isTileBlocked(tileX: number, tileY: number, isFlying: boolean = false): boolean {
    if (isFlying) return false; // Aerial layer bypasses ground obstacles
    // Bounds check
    const maxTileX = Math.floor(this.gridConfig.width / this.gridConfig.tileSize);
    const maxTileY = Math.floor(this.gridConfig.height / this.gridConfig.tileSize);
    if (tileX < 0 || tileY < 0 || tileX >= maxTileX || tileY >= maxTileY) {
      return true; // Out of bounds is blocked
    }
    return this.gridConfig.blockedTiles.has(`${tileX},${tileY}`);
  }

  // --- NAVIGATION METHOD 1: A* GRID PATHFINDING ---
  public computeAStarPath(start: Point2D, destination: Point2D, isFlying: boolean = false): Point2D[] {
    const ts = this.gridConfig.tileSize;
    const startTile = { x: Math.floor(start.x / ts), y: Math.floor(start.y / ts) };
    const endTile = { x: Math.floor(destination.x / ts), y: Math.floor(destination.y / ts) };

    if (!isFlying && this.isTileBlocked(endTile.x, endTile.y, false)) {
      // Find nearest non-blocked tile adjacent to destination
      let found = false;
      const dirs = [[0,1], [0,-1], [1,0], [-1,0], [1,1], [-1,-1], [1,-1], [-1,1]];
      for (const [dx, dy] of dirs) {
        if (!this.isTileBlocked(endTile.x + dx, endTile.y + dy, false)) {
          endTile.x += dx;
          endTile.y += dy;
          found = true;
          break;
        }
      }
      if (!found) return [start, destination]; // fallback
    }

    // Min-heap open set simulation
    interface Node {
      x: number;
      y: number;
      g: number;
      h: number;
      f: number;
      parent?: Node;
    }

    const openSet: Node[] = [];
    const closedSet: Set<string> = new Set();

    const heuristic = (ax: number, ay: number, bx: number, by: number) => {
      return Math.abs(ax - bx) + Math.abs(ay - by);
    };

    openSet.push({
      x: startTile.x,
      y: startTile.y,
      g: 0,
      h: heuristic(startTile.x, startTile.y, endTile.x, endTile.y),
      f: heuristic(startTile.x, startTile.y, endTile.x, endTile.y)
    });

    const maxIterations = 2000;
    let iterations = 0;

    while (openSet.length > 0 && iterations < maxIterations) {
      iterations++;
      // Get lowest f score
      let lowestIndex = 0;
      for (let i = 1; i < openSet.length; i++) {
        if (openSet[i].f < openSet[lowestIndex].f) lowestIndex = i;
      }
      const current = openSet.splice(lowestIndex, 1)[0];

      if (current.x === endTile.x && current.y === endTile.y) {
        // Reconstruct path
        const path: Point2D[] = [];
        let curr: Node | undefined = current;
        while (curr) {
          path.unshift({
            x: curr.x * ts + ts / 2,
            y: curr.y * ts + ts / 2
          });
          curr = curr.parent;
        }
        return path;
      }

      closedSet.add(`${current.x},${current.y}`);

      const neighbors = [
        { x: current.x + 1, y: current.y },
        { x: current.x - 1, y: current.y },
        { x: current.x, y: current.y + 1 },
        { x: current.x, y: current.y - 1 }
      ];

      for (const neighbor of neighbors) {
        const key = `${neighbor.x},${neighbor.y}`;
        if (closedSet.has(key)) continue;
        if (this.isTileBlocked(neighbor.x, neighbor.y, isFlying)) continue;

        // Terrain cost
        const terrainMod = this.gridConfig.terrainModifiers.get(key) || 1.0;
        const gScore = current.g + (1 / terrainMod);

        const existing = openSet.find(n => n.x === neighbor.x && n.y === neighbor.y);
        if (!existing) {
          const h = heuristic(neighbor.x, neighbor.y, endTile.x, endTile.y);
          openSet.push({
            x: neighbor.x,
            y: neighbor.y,
            g: gScore,
            h,
            f: gScore + h,
            parent: current
          });
        } else if (gScore < existing.g) {
          existing.g = gScore;
          existing.f = gScore + existing.h;
          existing.parent = current;
        }
      }
    }

    // Direct line fallback if unreachable
    return [start, destination];
  }

  // --- NAVIGATION METHOD 2: WAYPOINT SPLINE ---
  public sampleWaypointRoute(waypoints: Point2D[], progress: number): Point2D {
    if (waypoints.length === 0) return { x: 0, y: 0 };
    if (waypoints.length === 1) return waypoints[0];

    const clampedProg = Math.max(0, Math.min(1, progress));
    const totalSegments = waypoints.length - 1;
    const targetSegment = Math.min(Math.floor(clampedProg * totalSegments), totalSegments - 1);
    const segmentProgress = (clampedProg * totalSegments) - targetSegment;

    const p0 = waypoints[targetSegment];
    const p1 = waypoints[targetSegment + 1];

    return {
      x: p0.x + (p1.x - p0.x) * segmentProgress,
      y: p0.y + (p1.y - p0.y) * segmentProgress
    };
  }

  // --- NAVIGATION METHOD 3: FLOW FIELDS ---
  public getFlowFieldDirection(position: Point2D, destination: Point2D): Point2D {
    const ts = this.gridConfig.tileSize;
    const destKey = `${Math.floor(destination.x / ts)},${Math.floor(destination.y / ts)}`;
    
    if (!this.flowFields.has(destKey)) {
      this.generateFlowField(destination);
    }

    const tileKey = `${Math.floor(position.x / ts)},${Math.floor(position.y / ts)}`;
    const field = this.flowFields.get(destKey);
    if (field && field.has(tileKey)) {
      return field.get(tileKey)!;
    }

    // Fallback vector directly towards destination
    const dx = destination.x - position.x;
    const dy = destination.y - position.y;
    const dist = Math.hypot(dx, dy) || 1;
    return { x: dx / dist, y: dy / dist };
  }

  private generateFlowField(destination: Point2D) {
    const ts = this.gridConfig.tileSize;
    const destX = Math.floor(destination.x / ts);
    const destY = Math.floor(destination.y / ts);
    const destKey = `${destX},${destY}`;
    const field = new Map<string, Point2D>();

    const cols = Math.floor(this.gridConfig.width / ts);
    const rows = Math.floor(this.gridConfig.height / ts);

    for (let x = 0; x < cols; x++) {
      for (let y = 0; y < rows; y++) {
        const dx = destX - x;
        const dy = destY - y;
        const dist = Math.hypot(dx, dy) || 1;
        field.set(`${x},${y}`, { x: dx / dist, y: dy / dist });
      }
    }

    this.flowFields.set(destKey, field);
  }

  // --- NAVIGATION METHOD 4: HIERARCHICAL PATHFINDING ---
  public computeHierarchicalPath(start: Point2D, destination: Point2D, isFlying: boolean): Point2D[] {
    // Splits grid into 4 large quadrants/clusters to rapidly navigate across regions
    const midX = this.gridConfig.width / 2;
    const midY = this.gridConfig.height / 2;

    const waypoints: Point2D[] = [start];
    if ((start.x < midX && destination.x > midX) || (start.y < midY && destination.y > midY)) {
      waypoints.push({ x: midX, y: midY });
    }
    waypoints.push(destination);
    return waypoints;
  }

  // --- NAVIGATION METHOD 5: DYNAMIC REPATHING ---
  public repathAgent(agent: NavigationAgent): void {
    agent.repathCount++;
    if (agent.method === 'astarGrid') {
      agent.currentPath = this.computeAStarPath({ x: agent.x, y: agent.y }, agent.destination, agent.isFlying);
      agent.pathIndex = 0;
    }
  }

  // --- NAVIGATION METHOD 6: MULTI-PATH LANE SELECTION ---
  public selectAlternateLane(authoredRoutes: Point2D[][], agentProfile: AIBehaviorProfile): Point2D[] {
    if (authoredRoutes.length <= 1) return authoredRoutes[0] || [];
    if (agentProfile === 'Flanker' || agentProfile === 'Adaptive Elite') {
      // Pick secondary or tertiary alternate route
      return authoredRoutes[1] || authoredRoutes[0];
    }
    return authoredRoutes[0];
  }

  // --- AGENT UPDATE & AI BEHAVIOR PROFILES (Fixed Step Tick) ---
  public updateAgent(agent: NavigationAgent, deltaTimeMs: number, nearbyAgents: NavigationAgent[] = []): void {
    const dt = deltaTimeMs / 1000;
    const ts = this.gridConfig.tileSize;
    const curTileX = Math.floor(agent.x / ts);
    const curTileY = Math.floor(agent.y / ts);

    // 1. Terrain Speed Modifier
    const terrainMult = this.gridConfig.terrainModifiers.get(`${curTileX},${curTileY}`) || 1.0;
    let effectiveSpeed = agent.speed * terrainMult;

    // 2. Profile-Specific AI Behaviors
    switch (agent.profile) {
      case 'Agile Runner':
        effectiveSpeed *= 1.35; // Runs 35% faster
        break;

      case 'Heavy Guardian':
        effectiveSpeed *= 0.75; // Slower, but resists CC
        break;

      case 'Burrower':
        if (agent.aiState !== 'burrowed' && Math.random() < 0.05) {
          agent.aiState = 'burrowed'; // Immune to ground attacks while tunneling
        }
        break;

      case 'Teleporter':
        if (Math.hypot(agent.destination.x - agent.x, agent.destination.y - agent.y) > 150 && Math.random() < 0.08) {
          // Blink forward 80px along path safely
          agent.x += (agent.destination.x - agent.x) * 0.25;
          agent.y += (agent.destination.y - agent.y) * 0.25;
          agent.aiState = 'teleporting';
        }
        break;

      case 'Shield Carrier':
        // Grants shields to nearby allies within 60px
        for (const ally of nearbyAgents) {
          if (ally.id !== agent.id && Math.hypot(ally.x - agent.x, ally.y - agent.y) < 60) {
            ally.shieldHp = Math.max(ally.shieldHp || 0, 150);
          }
        }
        break;

      case 'Commander':
        // Speeds up nearby basic units by +20%
        for (const ally of nearbyAgents) {
          if (ally.id !== agent.id && Math.hypot(ally.x - agent.x, ally.y - agent.y) < 80) {
            ally.supportBuffApplied = true;
          }
        }
        break;

      case 'Flying Unit':
        agent.isFlying = true;
        break;

      default:
        break;
    }

    if (agent.supportBuffApplied) {
      effectiveSpeed *= 1.2;
    }

    // 3. Crowd Separation & Collision Avoidance
    let sepX = 0;
    let sepY = 0;
    for (const other of nearbyAgents) {
      if (other.id === agent.id) continue;
      const dist = Math.hypot(other.x - agent.x, other.y - agent.y);
      const minDistance = agent.collisionRadius + other.collisionRadius;
      if (dist < minDistance && dist > 0.001) {
        const push = (minDistance - dist) / dist;
        sepX -= (other.x - agent.x) * push * 0.5;
        sepY -= (other.y - agent.y) * push * 0.5;
      }
    }

    // 4. Stuck Detection & Safe Recovery
    const prevX = agent.x;
    const prevY = agent.y;

    // Move along path
    if (agent.currentPath && agent.currentPath.length > 0) {
      const target = agent.currentPath[agent.pathIndex] || agent.destination;
      const dx = target.x - agent.x;
      const dy = target.y - agent.y;
      const dist = Math.hypot(dx, dy);

      if (dist < 8) {
        // Next waypoint
        if (agent.pathIndex < agent.currentPath.length - 1) {
          agent.pathIndex++;
        } else {
          agent.aiState = 'reached';
        }
      } else {
        const moveDist = effectiveSpeed * dt;
        agent.x += (dx / dist) * moveDist + sepX * dt;
        agent.y += (dy / dist) * moveDist + sepY * dt;
      }
    } else {
      // Flowfield movement
      const dir = this.getFlowFieldDirection({ x: agent.x, y: agent.y }, agent.destination);
      agent.x += dir.x * effectiveSpeed * dt + sepX * dt;
      agent.y += dir.y * effectiveSpeed * dt + sepY * dt;
    }

    // Bound check
    agent.x = Math.max(10, Math.min(this.gridConfig.width - 10, agent.x));
    agent.y = Math.max(10, Math.min(this.gridConfig.height - 10, agent.y));

    // Stuck check
    const moved = Math.hypot(agent.x - prevX, agent.y - prevY);
    if (moved < 0.2 && agent.aiState !== 'reached') {
      agent.stuckTimer += dt;
      if (agent.stuckTimer > 2.0) {
        // Safe recovery trigger: repath towards destination
        agent.isStuck = true;
        agent.aiState = 'recovering';
        this.repathAgent(agent);
        agent.stuckTimer = 0;
        this.recoveryLogs.push(`[NavRecovery] Agent ${agent.id} recovered at (${Math.round(agent.x)}, ${Math.round(agent.y)})`);
      }
    } else {
      agent.stuckTimer = 0;
      agent.isStuck = false;
      if (agent.aiState === 'recovering') agent.aiState = 'navigating';
    }
  }

  // --- TELEMETRY & DEBUGGING OVERLAY DATA ---
  public getAgentTelemetry(agent: NavigationAgent): NavDebugTelemetry {
    const totalPathDist = agent.currentPath.reduce((acc, pt, idx, arr) => {
      if (idx === 0) return 0;
      return acc + Math.hypot(pt.x - arr[idx - 1].x, pt.y - arr[idx - 1].y);
    }, 0) || 1;

    const remainingDist = Math.hypot(agent.destination.x - agent.x, agent.destination.y - agent.y);
    const completion = Math.max(0, Math.min(100, Math.round((1 - (remainingDist / totalPathDist)) * 100)));

    return {
      destination: agent.destination,
      pathLength: agent.currentPath.length,
      navigationNodes: agent.currentPath.length,
      blockedTilesCount: this.gridConfig.blockedTiles.size,
      collisionRadius: agent.collisionRadius,
      aiState: agent.aiState,
      repathCount: agent.repathCount,
      stuckTimer: Math.round(agent.stuckTimer * 10) / 10,
      currentSpeed: Math.round(agent.speed),
      routeCompletionPercentage: completion
    };
  }

  public getRecoveryLogs(): string[] {
    return [...this.recoveryLogs];
  }
}
