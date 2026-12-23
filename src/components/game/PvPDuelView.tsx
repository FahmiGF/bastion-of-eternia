import React, { useEffect, useRef, useState } from 'react';
import { GameEngine, GameEngineState } from '../../engine/GameEngine';
import { GameRenderer } from '../../engine/GameRenderer';
import { MAPS_DATA } from '../../data/maps';
import { generateWaves } from '../../data/waves';
import { TOWERS_DATA } from '../../data/towers';
import { HEROES_DATA } from '../../data/heroes';
import { RAIDER_OPTIONS } from '../../data/raiders';
import { useGame } from '../../context/GameContext';
import { RaiderOption, TargetPriority } from '../../types/game';
import {
  Heart,
  Coins,
  Play,
  Pause,
  ArrowLeft,
  Flame,
  Swords,
  Shield,
  TrendingUp,
} from 'lucide-react';
import { sound } from '../../audio/SoundEngine';
import confetti from 'canvas-confetti';

interface PvPDuelViewProps {
  isOnline?: boolean;
  onExit: () => void;
}

export const PvPDuelView: React.FC<PvPDuelViewProps> = ({ isOnline = false, onExit }) => {
  const { profile, recordMatchResult } = useGame();

  const playerCanvasRef = useRef<HTMLCanvasElement | null>(null);
  const botCanvasRef = useRef<HTMLCanvasElement | null>(null);

  const playerEngineRef = useRef<GameEngine | null>(null);
  const botEngineRef = useRef<GameEngine | null>(null);

  const playerRendererRef = useRef<GameRenderer | null>(null);
  const botRendererRef = useRef<GameRenderer | null>(null);

  const map = MAPS_DATA['kingdom_fields'];
  const waves = generateWaves(50, 'hard');
  const heroDef = HEROES_DATA[profile.loadout.hero] || HEROES_DATA['lord_commander'];

  const initPlayerEngine = () => {
    const p = new GameEngine(map, waves, 0, 0, heroDef);
    p.state.gold = 500;
    p.state.lives = 100;
    return p;
  };

  const initBotEngine = () => {
    const b = new GameEngine(map, waves, 0, 0, HEROES_DATA['sorceress_queen']);
    b.state.gold = 500;
    b.state.lives = 100;
    return b;
  };

  const [playerState, setPlayerState] = useState<GameEngineState>(() => {
    const p = initPlayerEngine();
    playerEngineRef.current = p;
    return p.state;
  });

  const [botState, setBotState] = useState<GameEngineState>(() => {
    const b = initBotEngine();
    botEngineRef.current = b;
    return b.state;
  });

  const [selectedTowerToPlace, setSelectedTowerToPlace] = useState<string | null>(null);
  const [mousePos, setMousePos] = useState<{ x: number; y: number } | null>(null);
  const [isValidPlacement, setIsValidPlacement] = useState(true);

  const [playerIncome, setPlayerIncome] = useState(250);
  const [botIncome, setBotIncome] = useState(250);
  const [incomeTimer, setIncomeTimer] = useState(6.0);

  const [matchEnded, setMatchEnded] = useState(false);
  const [playerWon, setPlayerWon] = useState(false);

  // Initialize both sides (Player and AI Bot / Opponent)
  useEffect(() => {
    const pEngine = initPlayerEngine();
    const bEngine = initBotEngine();

    const pCanvas = playerCanvasRef.current;
    const bCanvas = botCanvasRef.current;
    if (!pCanvas || !bCanvas) return;

    const pRenderer = new GameRenderer(pCanvas);
    const bRenderer = new GameRenderer(bCanvas);

    playerEngineRef.current = pEngine;
    botEngineRef.current = bEngine;
    playerRendererRef.current = pRenderer;
    botRendererRef.current = bRenderer;

    pEngine.onStateChange = (st) => setPlayerState({ ...st });
    bEngine.onStateChange = (st) => setBotState({ ...st });

    setPlayerState(pEngine.state);
    setBotState(bEngine.state);

    // Auto start both waves
    pEngine.startWave();
    bEngine.startWave();

    // AI Bot Initial Setup (places Squire and Archer)
    setTimeout(() => {
      bEngine.placeTower('squire', 300, 200);
      bEngine.placeTower('archer', 180, 220);
    }, 1000);

    let animId: number;
    let lastTime = performance.now();
    let botAiTimer = 0;

    const loop = (time: number) => {
      const dt = Math.min(0.1, (time - lastTime) / 1000);
      lastTime = time;

      // Income Tick countdown (every 6 seconds)
      setIncomeTimer((prev) => {
        const next = prev - dt;
        if (next <= 0) {
          // Grant income to both
          pEngine.state.gold += playerIncome;
          bEngine.state.gold += botIncome;
          sound.playCoin();
          return 6.0;
        }
        return next;
      });

      // Update Engines
      pEngine.update(dt);
      bEngine.update(dt);

      // AI Bot Behavior
      botAiTimer += dt;
      if (botAiTimer >= 4.0) {
        botAiTimer = 0;
        runBotAi(bEngine, pEngine);
      }

      // Render
      pRenderer.render(pEngine.state, pEngine.map, mousePos, selectedTowerToPlace, isValidPlacement);
      bRenderer.render(bEngine.state, bEngine.map, null, null, false);

      // Check Duel End
      if (!matchEnded) {
        if (pEngine.state.lives <= 0) {
          setMatchEnded(true);
          setPlayerWon(false);
          recordMatchResult(false, true, pEngine.state.currentWaveIndex);
          sound.playDefeat();
        } else if (bEngine.state.lives <= 0) {
          setMatchEnded(true);
          setPlayerWon(true);
          recordMatchResult(true, true, pEngine.state.currentWaveIndex);
          sound.playVictory();
          confetti({ particleCount: 150, spread: 80 });
        }
      }

      animId = requestAnimationFrame(loop);
    };

    animId = requestAnimationFrame(loop);

    return () => cancelAnimationFrame(animId);
  }, []);

  // Bot AI decision making
  const runBotAi = (bot: GameEngine, player: GameEngine) => {
    // 1. Upgrade or place towers if gold available
    if (bot.state.gold >= 400 && bot.state.towers.length < 5) {
      const towers = ['mage', 'catapult', 'archer', 'knight'];
      const pick = towers[Math.floor(Math.random() * towers.length)];
      const spots = [
        { x: 400, y: 300 },
        { x: 500, y: 120 },
        { x: 600, y: 350 },
        { x: 750, y: 220 },
      ];
      const spot = spots[Math.floor(Math.random() * spots.length)];
      bot.placeTower(pick, spot.x, spot.y);
    }

    // 2. Bot counter-attack: Send raiders to player!
    if (bot.state.gold >= 250) {
      const options = RAIDER_OPTIONS.filter((r) => r.cost <= bot.state.gold);
      if (options.length > 0) {
        const raid = options[Math.floor(Math.random() * options.length)];
        bot.state.gold -= raid.cost;
        setBotIncome((prev) => prev + raid.incomeBoost);
        player.injectRaiderWave(raid.enemyId, raid.count);
      }
    }
  };

  // Player sends raiders to Bot
  const handleSendRaider = (raid: RaiderOption) => {
    const pEngine = playerEngineRef.current;
    const bEngine = botEngineRef.current;
    if (!pEngine || !bEngine) return;

    if (pEngine.state.gold < raid.cost) return;

    pEngine.state.gold -= raid.cost;
    setPlayerIncome((prev) => prev + raid.incomeBoost);
    bEngine.injectRaiderWave(raid.enemyId, raid.count);

    sound.playWaveHorn();
  };

  const handleMouseMove = (e: React.MouseEvent<HTMLCanvasElement>) => {
    const canvas = playerCanvasRef.current;
    const engine = playerEngineRef.current;
    if (!canvas || !engine) return;

    const rect = canvas.getBoundingClientRect();
    const scaleX = canvas.width / rect.width;
    const scaleY = canvas.height / rect.height;

    const x = (e.clientX - rect.left) * scaleX;
    const y = (e.clientY - rect.top) * scaleY;
    setMousePos({ x, y });

    if (selectedTowerToPlace) {
      const check = engine.canPlaceTower(x, y);
      setIsValidPlacement(check.valid);
    }
  };

  const handleCanvasClick = () => {
    const engine = playerEngineRef.current;
    if (!engine || !mousePos) return;

    if (selectedTowerToPlace) {
      const placed = engine.placeTower(selectedTowerToPlace, mousePos.x, mousePos.y);
      if (placed) setSelectedTowerToPlace(null);
      return;
    }

    const clicked = engine.state.towers.find((t) => Math.hypot(t.x - mousePos.x, t.y - mousePos.y) < 24);
    if (clicked) {
      engine.state.selectedTowerInstanceId = clicked.instanceId;
      setPlayerState({ ...engine.state });
    } else {
      engine.state.selectedTowerInstanceId = null;
      setPlayerState({ ...engine.state });
    }
  };

  return (
    <div className="w-full min-h-screen bg-slate-950 flex flex-col items-center justify-between p-2 select-none overflow-hidden">
      {/* Top Duel HUD */}
      <div className="w-full max-w-7xl bg-slate-900 border border-red-700/60 rounded-2xl px-4 py-2 flex items-center justify-between shadow-xl z-20">
        <div className="flex items-center gap-3">
          <button
            onClick={onExit}
            className="p-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 border border-slate-700 transition"
          >
            <ArrowLeft className="w-5 h-5" />
          </button>
          <div className="flex items-center gap-2">
            <Swords className="w-6 h-6 text-red-500 animate-pulse" />
            <span className="font-black text-sm text-red-300 font-fantasy uppercase tracking-wider">
              SIEGE DUEL (PvP 1v1)
            </span>
          </div>
        </div>

        {/* Central Income Tick Progress */}
        <div className="flex items-center gap-4 bg-slate-950/80 px-4 py-1.5 rounded-xl border border-slate-800">
          <div className="flex items-center gap-1.5 text-xs text-amber-300 font-bold">
            <TrendingUp className="w-4 h-4 text-emerald-400" />
            <span>Income Tick in: {incomeTimer.toFixed(1)}s</span>
          </div>
          <div className="text-xs text-slate-300">
            Your Income: <b className="text-emerald-400">+{playerIncome} Gold</b>
          </div>
        </div>

        {/* Exit / Surrender */}
        <button
          onClick={onExit}
          className="px-3 py-1 bg-red-950/60 hover:bg-red-900 border border-red-800 text-red-300 rounded-lg text-xs font-bold"
        >
          Surrender
        </button>
      </div>

      {/* Dual Screen Battlefields */}
      <div className="w-full max-w-7xl flex-1 grid grid-cols-1 md:grid-cols-2 gap-3 my-2 items-center justify-center overflow-hidden">
        {/* Left: Player Arena */}
        <div className="relative flex flex-col bg-slate-900 rounded-2xl border-2 border-emerald-600/60 shadow-xl overflow-hidden aspect-[1000/600]">
          {/* Header Stats */}
          <div className="absolute top-2 inset-x-2 z-10 flex items-center justify-between bg-slate-950/80 px-3 py-1 rounded-xl border border-slate-800 text-xs">
            <span className="font-extrabold text-emerald-300">YOU (Commander)</span>
            <div className="flex items-center gap-3">
              <span className="text-red-400 font-black">❤️ {playerState.lives} Lives</span>
              <span className="text-amber-300 font-black">🪙 {playerState.gold} Gold</span>
            </div>
          </div>

          <canvas
            ref={playerCanvasRef}
            width={1000}
            height={600}
            onMouseMove={handleMouseMove}
            onClick={handleCanvasClick}
            className="w-full h-full object-contain cursor-crosshair"
          />
        </div>

        {/* Right: Opponent Arena */}
        <div className="relative flex flex-col bg-slate-900 rounded-2xl border-2 border-red-600/60 shadow-xl overflow-hidden aspect-[1000/600]">
          {/* Header Stats */}
          <div className="absolute top-2 inset-x-2 z-10 flex items-center justify-between bg-slate-950/80 px-3 py-1 rounded-xl border border-slate-800 text-xs">
            <span className="font-extrabold text-red-300">OPPONENT (Sorceress AI)</span>
            <div className="flex items-center gap-3">
              <span className="text-red-400 font-black">❤️ {botState.lives} Lives</span>
              <span className="text-amber-300 font-black">🪙 {botState.gold} Gold</span>
            </div>
          </div>

          <canvas
            ref={botCanvasRef}
            width={1000}
            height={600}
            className="w-full h-full object-contain pointer-events-none"
          />
        </div>
      </div>

      {/* Raider Dispatch Bar (BTD Battles Mechanics) */}
      <div className="w-full max-w-7xl bg-slate-900/95 border border-slate-700 rounded-2xl p-3 flex flex-col gap-2 z-20 shadow-2xl">
        <div className="flex items-center justify-between">
          <span className="text-xs font-bold text-red-400 uppercase tracking-wider flex items-center gap-1.5">
            <Flame className="w-4 h-4" /> SEND RAIDERS TO OPPONENT (Increases Your Income!)
          </span>
          <span className="text-xs text-amber-300 font-bold">Your Gold: 🪙 {playerState.gold}</span>
        </div>

        <div className="grid grid-cols-4 sm:grid-cols-8 gap-2">
          {RAIDER_OPTIONS.map((raid) => {
            const canAfford = playerState.gold >= raid.cost;
            return (
              <button
                key={raid.id}
                onClick={() => handleSendRaider(raid)}
                disabled={!canAfford}
                className="p-2 rounded-xl bg-slate-800 hover:bg-slate-700 disabled:opacity-40 border border-slate-700 flex flex-col items-center justify-center text-center transition-transform active:scale-95 shadow"
              >
                <span className="text-2xl mb-1">{raid.icon}</span>
                <span className="text-[10px] font-black text-slate-100 truncate w-full">{raid.name}</span>
                <div className="flex items-center justify-between w-full mt-1 text-[9px] font-bold">
                  <span className="text-amber-300">🪙{raid.cost}</span>
                  <span className="text-emerald-400">+{raid.incomeBoost} Inc</span>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Duel Result Modal */}
      {matchEnded && (
        <div className="fixed inset-0 z-50 bg-black/90 backdrop-blur-md flex items-center justify-center p-4">
          <div className="w-full max-w-md bg-slate-900 border-2 border-amber-500 rounded-2xl p-6 text-center shadow-2xl flex flex-col items-center gap-4 animate-fadeIn">
            <div className="text-5xl">{playerWon ? '👑' : '💀'}</div>
            <h2 className="text-2xl font-black text-amber-300 font-fantasy">
              {playerWon ? 'SIEGE VICTORY!' : 'SIEGE DEFEAT'}
            </h2>
            <p className="text-xs text-slate-300">
              {playerWon
                ? 'You overwhelmed the enemy citadel with raiders! +25 MMR, +50 Honor awarded.'
                : 'Your castle breached under the opponent onslaught. -15 MMR.'}
            </p>

            <button
              onClick={onExit}
              className="w-full mt-4 py-3 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-black text-xs shadow-xl"
            >
              RETURN TO LOBBY
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
