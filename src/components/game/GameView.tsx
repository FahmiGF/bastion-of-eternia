import React, { useEffect, useRef, useState } from 'react';
import { GameEngine, GameEngineState } from '../../engine/GameEngine';
import { GameRenderer } from '../../engine/GameRenderer';
import { MAPS_DATA } from '../../data/maps';
import { generateWaves } from '../../data/waves';
import { TOWERS_DATA } from '../../data/towers';
import { HEROES_DATA } from '../../data/heroes';
import { CONSUMABLES_DATA } from '../../data/consumables';
import { TOWER_FUSIONS_DATA } from '../../data/towerFusions';
import { useGame } from '../../context/GameContext';
import {
  TargetPriority,
  TowerDefinition,
  BossTrailerInfo,
  CampaignChapter,
  FormationType,
  ConsumableId,
} from '../../types/game';
import { GameEvent } from '../../data/events';
import { FORMATIONS_DATA } from '../../data/formations';
import {
  Heart,
  Coins,
  Play,
  Pause,
  FastForward,
  RotateCcw,
  Sparkles,
  ArrowLeft,
  Shield,
  Zap,
  Flame,
  Check,
  Compass,
  Award,
  TrendingUp,
} from 'lucide-react';
import { sound } from '../../audio/SoundEngine';
import confetti from 'canvas-confetti';
import { BossTrailerOverlay } from './BossTrailerOverlay';
import { DialogueBox } from './DialogueBox';

interface GameViewProps {
  mapId: string;
  difficulty: 'easy' | 'medium' | 'hard' | 'nightmare';
  isEndless?: boolean;
  chapter?: CampaignChapter;
  event?: GameEvent;
  onExit: () => void;
}

export const GameView: React.FC<GameViewProps> = ({ mapId, difficulty, isEndless = false, chapter, event, onExit }) => {
  const {
    profile,
    recordMatchResult,
    recordAbilityCast,
    recordShatter,
    recordElectrocute,
    recordCampaignClear,
    addSilver,
    addGems,
    addScrolls,
  } = useGame();
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const engineRef = useRef<GameEngine | null>(null);
  const rendererRef = useRef<GameRenderer | null>(null);

  const [selectedTowerIdToPlace, setSelectedTowerIdToPlace] = useState<string | null>(null);
  const [mousePos, setMousePos] = useState<{ x: number; y: number } | null>(null);
  const [isPlacementValid, setIsPlacementValid] = useState<boolean>(true);
  const [gameResultRecorded, setGameResultRecorded] = useState(false);
  const [showFormationModal, setShowFormationModal] = useState(false);
  const [activeBossTrailer, setActiveBossTrailer] = useState<BossTrailerInfo | null>(null);
  const [isHeroMovingMode, setIsHeroMovingMode] = useState(false);
  const [activeDialogue, setActiveDialogue] = useState<'prologue' | 'victory' | null>(
    chapter?.prologueDialogues && chapter.prologueDialogues.length > 0 ? 'prologue' : null
  );

  const map = MAPS_DATA[mapId] || MAPS_DATA['kingdom_fields'];
  const totalWavesTarget = event?.wavesCount || chapter?.totalWaves || (isEndless ? 100 : map.totalWaves);
  const waves = generateWaves(totalWavesTarget, difficulty);
  const heroDef = HEROES_DATA[profile.loadout.hero] || HEROES_DATA['lord_commander'];

  const createEngine = () => {
    const livesBonus = (profile.techTree['castle_fort'] || 0) * 15;
    const goldBonus = (profile.techTree['royal_coffers'] || 0) * 100;
    const baseStartingGold = event?.startingGold !== undefined ? event.startingGold : chapter?.startingGold;
    const customStartingGold = baseStartingGold !== undefined ? baseStartingGold + goldBonus : undefined;
    const eng = new GameEngine(map, waves, goldBonus, livesBonus, heroDef, customStartingGold, profile.techTree);
    if (profile.loadout.formation) {
      eng.setFormation(profile.loadout.formation);
    }
    return eng;
  };

  const [engineState, setEngineState] = useState<GameEngineState>(() => {
    const initialEngine = createEngine();
    engineRef.current = initialEngine;
    return initialEngine.state;
  });

  // Keep references to avoid stale closure in animation frame loop
  const mousePosRef = useRef<{ x: number; y: number } | null>(null);
  const selectedTowerIdToPlaceRef = useRef<string | null>(null);
  const isPlacementValidRef = useRef<boolean>(true);
  const activeDialogueRef = useRef<'prologue' | 'victory' | null>(activeDialogue);
  const activeBossTrailerRef = useRef<BossTrailerInfo | null>(activeBossTrailer);

  activeDialogueRef.current = activeDialogue;
  activeBossTrailerRef.current = activeBossTrailer;
  selectedTowerIdToPlaceRef.current = selectedTowerIdToPlace;
  isPlacementValidRef.current = isPlacementValid;
  mousePosRef.current = mousePos;

  // Initialize Engine & Renderer
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const engine = createEngine();
    engineRef.current = engine;
    const renderer = new GameRenderer(canvas);
    rendererRef.current = renderer;

    engine.onStateChange = (next) => {
      setEngineState({ ...next });
    };
    engine.onShatter = () => {
      recordShatter();
    };
    engine.onElectrocute = () => {
      recordElectrocute();
    };
    engine.onBossIncoming = (boss) => {
      const info = chapter?.bossInfo || boss;
      setActiveBossTrailer(info);
    };

    setEngineState(engine.state);

    // Animation / Tick Loop
    let animId: number;
    let lastTime = performance.now();

    const loop = (currentTime: number) => {
      const dt = Math.min(0.1, (currentTime - lastTime) / 1000);
      lastTime = currentTime;

      if (!activeDialogueRef.current && !activeBossTrailerRef.current) {
        engine.update(dt);
      }

      renderer.render(
        engine.state,
        engine.map,
        mousePosRef.current,
        selectedTowerIdToPlaceRef.current,
        isPlacementValidRef.current,
        profile.equippedSkins
      );

      animId = requestAnimationFrame(loop);
    };

    animId = requestAnimationFrame(loop);

    return () => {
      cancelAnimationFrame(animId);
      sound.stopBossBgm();
    };
  }, [mapId, difficulty, chapter?.id]);

  // Handle Match Results
  useEffect(() => {
    if (!engineState || gameResultRecorded) return;

    if (engineState.isGameOver) {
      setGameResultRecorded(true);
      recordMatchResult(false, false, engineState.currentWaveIndex);
      sound.stopBossBgm();
      sound.playDefeat();
    } else if (engineState.isVictory) {
      setGameResultRecorded(true);
      sound.stopBossBgm();
      recordMatchResult(true, false, engineState.totalWaves);
      sound.playVictory();
      confetti({ particleCount: 150, spread: 100 });

      if (chapter) {
        const stars = engineState.lives === engineState.maxLives ? 3 : engineState.lives >= engineState.maxLives * 0.5 ? 2 : 1;
        recordCampaignClear(chapter.id, stars);
        addSilver(chapter.reward.silver);
        addGems(chapter.reward.gems);
        if (chapter.reward.scrolls) addScrolls(chapter.reward.scrolls);

        if (chapter.victoryDialogues && chapter.victoryDialogues.length > 0) {
          setActiveDialogue('victory');
        }
      } else if (event) {
        addSilver(event.rewards.silver);
        addGems(event.rewards.gems);
        if (event.rewards.scrolls) addScrolls(event.rewards.scrolls);
      } else {
        addSilver(250);
        addGems(25);
      }
    }
  }, [engineState?.isGameOver, engineState?.isVictory, gameResultRecorded]);

  const handleExit = () => {
    sound.stopBossBgm();
    onExit();
  };

  // Keyboard Shortcuts: Spacebar (Start/Pause), Escape (Cancel Placement / Deselect)
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setSelectedTowerIdToPlace(null);
        if (engineRef.current) {
          engineRef.current.state.selectedTowerInstanceId = null;
          setEngineState({ ...engineRef.current.state });
        }
      } else if (e.code === 'Space') {
        e.preventDefault();
        const eng = engineRef.current;
        if (!eng) return;
        if (!eng.state.waveInProgress && !eng.state.isGameOver && !eng.state.isVictory) {
          eng.startWave();
        } else {
          eng.togglePause();
        }
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  // Canvas Mouse Events
  const handleMouseMove = (e: React.MouseEvent<HTMLCanvasElement>) => {
    const canvas = canvasRef.current;
    const engine = engineRef.current;
    if (!canvas || !engine) return;

    const rect = canvas.getBoundingClientRect();
    const scaleX = canvas.width / rect.width;
    const scaleY = canvas.height / rect.height;

    const x = (e.clientX - rect.left) * scaleX;
    const y = (e.clientY - rect.top) * scaleY;
    setMousePos({ x, y });

    if (selectedTowerIdToPlace) {
      const check = engine.canPlaceTower(x, y);
      setIsPlacementValid(check.valid);
    }
  };

  const handleCanvasClick = () => {
    const engine = engineRef.current;
    if (!engine || !mousePos) return;

    // 1. If currently placing a tower
    if (selectedTowerIdToPlace) {
      const placed = engine.placeTower(selectedTowerIdToPlace, mousePos.x, mousePos.y);
      if (placed) {
        setSelectedTowerIdToPlace(null);
      }
      return;
    }

    // 2. Check if clicked an interactive environment object (barrel, shrine, chest)
    if (engine.state.interactiveObjects) {
      const clickedObj = engine.state.interactiveObjects.find(
        (o) => Math.hypot(o.x - mousePos.x, o.y - mousePos.y) < o.radius + 12
      );
      if (clickedObj && clickedObj.cooldownRemaining <= 0) {
        engine.interactWithObject(clickedObj.id);
        setEngineState({ ...engine.state });
        return;
      }
    }

    // 3. If in hero moving mode or hero clicked, set waypoint
    if (isHeroMovingMode && engine.state.hero) {
      engine.moveHero(mousePos.x, mousePos.y);
      setIsHeroMovingMode(false);
      setEngineState({ ...engine.state });
      return;
    }

    // 4. Check if clicked near hero
    if (engine.state.hero && Math.hypot(engine.state.hero.x - mousePos.x, engine.state.hero.y - mousePos.y) < 30) {
      setIsHeroMovingMode(true);
      sound.playWaveHorn();
      return;
    }

    // 5. Check if clicked an existing tower to select it
    const clickedTower = engine.state.towers.find((t) => Math.hypot(t.x - mousePos.x, t.y - mousePos.y) < 24);
    if (clickedTower) {
      engine.state.selectedTowerInstanceId = clickedTower.instanceId;
      sound.playCoin();
      setEngineState({ ...engine.state });
    } else {
      engine.state.selectedTowerInstanceId = null;
      setEngineState({ ...engine.state });
    }
  };

  const selectedTower = engineState.towers.find((t) => t.instanceId === engineState.selectedTowerInstanceId);
  const selectedTowerDef = selectedTower ? TOWERS_DATA[selectedTower.towerId] : null;
  const currentFormationDef = FORMATIONS_DATA[engineState.currentFormation] || FORMATIONS_DATA['standard'];

  return (
    <div className="w-full min-h-screen bg-slate-950 flex flex-col items-center justify-between p-2 select-none overflow-hidden">
      {/* Top HUD Bar */}
      <div className="w-full max-w-7xl bg-slate-900/95 backdrop-blur-md border border-slate-700/80 rounded-2xl px-4 py-2.5 flex items-center justify-between shadow-xl z-20">
        <div className="flex items-center gap-3">
          <button
            onClick={onExit}
            className="p-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 border border-slate-700 transition"
            title="Exit to Lobby"
          >
            <ArrowLeft className="w-5 h-5" />
          </button>

          {/* Castle Lives */}
          <div className="flex items-center gap-2 bg-red-950/40 border border-red-800/60 px-3.5 py-1.5 rounded-xl shadow-inner">
            <Heart className="w-5 h-5 text-red-500 fill-red-500 animate-pulse" />
            <div className="flex flex-col">
              <span className="text-[10px] text-red-300 font-bold uppercase leading-none">Castle Lives</span>
              <span className="text-base font-black text-red-200">
                {engineState.lives} / {engineState.maxLives}
              </span>
            </div>
          </div>

          {/* Match Gold */}
          <div className="flex items-center gap-2 bg-amber-950/40 border border-amber-800/60 px-3.5 py-1.5 rounded-xl shadow-inner">
            <Coins className="w-5 h-5 text-amber-400" />
            <div className="flex flex-col">
              <span className="text-[10px] text-amber-300 font-bold uppercase leading-none">Gold</span>
              <span className="text-base font-black text-amber-200">{engineState.gold}</span>
            </div>
          </div>

          {/* Wave Tracker */}
          <div className="flex items-center gap-2 bg-blue-950/40 border border-blue-800/60 px-3.5 py-1.5 rounded-xl shadow-inner">
            <span className="text-lg">🌊</span>
            <div className="flex flex-col">
              <span className="text-[10px] text-blue-300 font-bold uppercase leading-none">Wave</span>
              <span className="text-base font-black text-blue-200">
                {engineState.currentWaveIndex + 1} / {engineState.totalWaves}
              </span>
            </div>
          </div>

          {/* Tactical Formation Switcher Button */}
          <button
            onClick={() => {
              sound.playCoin();
              setShowFormationModal(true);
            }}
            className="flex items-center gap-2 px-3 py-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 border border-amber-500/50 shadow transition-all cursor-pointer group"
            title="Change Tactical Battle Formation"
          >
            <span className="text-base group-hover:scale-125 transition-transform">{currentFormationDef.icon}</span>
            <div className="flex flex-col text-left">
              <span className="text-[9px] text-amber-400 font-bold uppercase leading-none">Formation</span>
              <span className="text-xs font-black text-slate-100 truncate max-w-[120px]">{currentFormationDef.name}</span>
            </div>
          </button>
        </div>

        {/* Speed & Wave Controls */}
        <div className="flex items-center gap-2">
          {/* Simulation Speed */}
          <div className="flex bg-slate-800 rounded-xl p-1 border border-slate-700">
            {[1, 2, 3].map((spd) => (
              <button
                key={spd}
                onClick={() => engineRef.current?.setSpeed(spd)}
                className={`px-3 py-1 rounded-lg text-xs font-black transition-all ${
                  engineState.gameSpeed === spd
                    ? 'bg-amber-500 text-slate-950 shadow'
                    : 'text-slate-400 hover:text-slate-200'
                }`}
              >
                {spd}x
              </button>
            ))}
          </div>

          {/* Pause */}
          <button
            onClick={() => engineRef.current?.togglePause()}
            className="p-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 border border-slate-700 transition"
            title={engineState.isPaused ? 'Resume Game' : 'Pause Game'}
          >
            {engineState.isPaused ? <Play className="w-4 h-4 text-emerald-400 fill-emerald-400" /> : <Pause className="w-4 h-4 text-amber-400" />}
          </button>

          {/* Auto Start Wave Toggle */}
          <button
            onClick={() => engineRef.current?.toggleAutoStart()}
            className={`px-3 py-2 rounded-xl text-xs font-bold border transition-all ${
              engineState.autoStartWave
                ? 'bg-blue-600 border-blue-400 text-white'
                : 'bg-slate-800 border-slate-700 text-slate-400'
            }`}
          >
            Auto Wave: {engineState.autoStartWave ? 'ON' : 'OFF'}
          </button>

          {/* Next Wave Button */}
          <button
            onClick={() => engineRef.current?.startWave()}
            disabled={engineState.waveInProgress || engineState.isGameOver || engineState.isVictory}
            className="px-6 py-2.5 rounded-xl bg-gradient-to-r from-amber-600 via-amber-500 to-amber-600 hover:from-amber-500 hover:to-amber-400 disabled:opacity-40 disabled:pointer-events-none text-slate-950 font-black text-sm shadow-[0_0_20px_rgba(245,158,11,0.5)] border border-amber-300 flex items-center gap-2 transition-transform active:scale-95"
          >
            <Play className="w-4 h-4 fill-slate-950 text-slate-950" />
            <span>START WAVE</span>
          </button>
        </div>
      </div>

      {/* Main Playfield & Side Panels */}
      <div className="w-full max-w-7xl flex-1 flex flex-col lg:flex-row gap-3 my-2 items-center justify-center overflow-hidden">
        {/* Canvas Battlefield Area */}
        <div className="relative flex-1 flex items-center justify-center bg-slate-900 rounded-2xl border-2 border-slate-800 shadow-2xl overflow-hidden aspect-[1000/600] max-h-[75vh]">
          <canvas
            ref={canvasRef}
            width={1000}
            height={600}
            onMouseMove={handleMouseMove}
            onClick={handleCanvasClick}
            onContextMenu={(e) => {
              e.preventDefault();
              setSelectedTowerIdToPlace(null);
            }}
            className="w-full h-full object-contain cursor-crosshair"
          />

          {/* Hero Ability Buttons Overlay */}
          {engineState.hero && (
            <div className="absolute top-3 left-3 flex flex-wrap items-center gap-2 bg-slate-950/85 backdrop-blur-md px-3.5 py-2 rounded-2xl border border-amber-500/50 shadow-2xl z-10">
              <div className="flex items-center gap-2 pr-2 border-r border-slate-800">
                <span className="text-2xl">{heroDef.icon}</span>
                <div className="flex flex-col">
                  <span className="text-[10px] font-bold text-amber-300 uppercase leading-none">Hero Commander</span>
                  <span className="text-xs font-black text-slate-100">{heroDef.name}</span>
                </div>
              </div>

              {/* Signature Skill */}
              <button
                onClick={() => {
                  if (engineRef.current?.activateHeroAbility(heroDef.signatureAbility.id)) {
                    recordAbilityCast();
                  }
                }}
                disabled={(engineState.hero.abilityCooldowns[heroDef.signatureAbility.id] || 0) > 0}
                className="px-3 py-1.5 rounded-xl bg-amber-500 hover:bg-amber-400 disabled:opacity-40 text-slate-950 text-xs font-black shadow flex items-center gap-1.5 transition-transform active:scale-95 cursor-pointer"
                title={`${heroDef.signatureAbility.name}: ${heroDef.signatureAbility.description}`}
              >
                <span className="text-sm">{heroDef.signatureAbility.icon}</span>
                <span>
                  {(engineState.hero.abilityCooldowns[heroDef.signatureAbility.id] || 0) > 0
                    ? `${Math.ceil(engineState.hero.abilityCooldowns[heroDef.signatureAbility.id])}s`
                    : heroDef.signatureAbility.name}
                </span>
              </button>

              {/* Ultimate Skill */}
              <button
                onClick={() => {
                  if (engineRef.current?.activateHeroAbility(heroDef.ultimateAbility.id)) {
                    recordAbilityCast();
                  }
                }}
                disabled={(engineState.hero.abilityCooldowns[heroDef.ultimateAbility.id] || 0) > 0}
                className="px-3 py-1.5 rounded-xl bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-500 hover:to-indigo-500 disabled:opacity-40 text-white text-xs font-black shadow-lg flex items-center gap-1.5 transition-transform active:scale-95 cursor-pointer"
                title={`${heroDef.ultimateAbility.name}: ${heroDef.ultimateAbility.description}`}
              >
                <span className="text-sm">{heroDef.ultimateAbility.icon}</span>
                <span>
                  {(engineState.hero.abilityCooldowns[heroDef.ultimateAbility.id] || 0) > 0
                    ? `${Math.ceil(engineState.hero.abilityCooldowns[heroDef.ultimateAbility.id])}s`
                    : `ULT: ${heroDef.ultimateAbility.name}`}
                </span>
              </button>

              {/* Third Ability */}
              {heroDef.thirdAbility && (
                <button
                  onClick={() => {
                    if (engineRef.current?.activateHeroAbility(heroDef.thirdAbility!.id)) {
                      recordAbilityCast();
                    }
                  }}
                  disabled={(engineState.hero.abilityCooldowns[heroDef.thirdAbility.id] || 0) > 0}
                  className="px-3 py-1.5 rounded-xl bg-gradient-to-r from-teal-600 to-emerald-600 hover:from-teal-500 hover:to-emerald-500 disabled:opacity-40 text-white text-xs font-black shadow-lg flex items-center gap-1.5 transition-transform active:scale-95 cursor-pointer"
                  title={`${heroDef.thirdAbility.name}: ${heroDef.thirdAbility.description}`}
                >
                  <span className="text-sm">{heroDef.thirdAbility.icon}</span>
                  <span>
                    {(engineState.hero.abilityCooldowns[heroDef.thirdAbility.id] || 0) > 0
                      ? `${Math.ceil(engineState.hero.abilityCooldowns[heroDef.thirdAbility.id])}s`
                      : heroDef.thirdAbility.name}
                  </span>
                </button>
              )}

              {/* Move Hero Command */}
              <button
                onClick={() => setIsHeroMovingMode(!isHeroMovingMode)}
                className={`px-3 py-1.5 rounded-xl text-xs font-black flex items-center gap-1.5 transition-all cursor-pointer ${
                  isHeroMovingMode
                    ? 'bg-sky-500 text-slate-950 animate-pulse border border-sky-300 shadow-[0_0_15px_rgba(56,189,248,0.6)]'
                    : 'bg-slate-800 hover:bg-slate-700 text-sky-400 border border-sky-600/40'
                }`}
                title="Click anywhere on the map to order your Commander to move"
              >
                <Compass className="w-3.5 h-3.5" />
                <span>{isHeroMovingMode ? 'Click Map To Move' : 'Move Hero'}</span>
              </button>
            </div>
          )}

          {/* In-Game Consumables Quickbar Tray */}
          <div className="absolute bottom-3 left-1/2 -translate-x-1/2 flex items-center gap-1.5 bg-slate-950/85 backdrop-blur-md px-3 py-1.5 rounded-2xl border border-slate-700/80 shadow-2xl z-10 max-w-[95%] overflow-x-auto">
            <span className="text-[10px] font-black text-slate-400 uppercase tracking-wider pr-1 flex items-center gap-1">
              <span>🎒</span> Supplies
            </span>
            {(['ether_potion', 'vitality_flask', 'frost_scroll', 'thunder_scroll', 'guardian_seal', 'repair_kit'] as ConsumableId[]).map((cId) => {
              const def = CONSUMABLES_DATA[cId];
              if (!def) return null;
              const count = profile.consumables ? profile.consumables[cId] || 0 : 3;
              return (
                <button
                  key={cId}
                  onClick={() => {
                    if (engineRef.current?.useConsumable(cId, profile)) {
                      setEngineState({ ...engineRef.current!.state });
                    }
                  }}
                  disabled={count <= 0}
                  className="px-2.5 py-1 rounded-xl bg-slate-800/90 hover:bg-slate-700 border border-slate-700/80 disabled:opacity-40 text-xs font-bold text-slate-200 flex items-center gap-1.5 shadow transition-transform active:scale-95 cursor-pointer"
                  title={`${def.name}: ${def.description} (Stock: ${count})`}
                >
                  <span className="text-base">{def.icon}</span>
                  <span className="text-[11px] font-extrabold hidden sm:inline">{def.name}</span>
                  <span className="text-[10px] font-black bg-slate-900 px-1.5 py-0.5 rounded text-amber-300">
                    x{count}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Right Panel: Tower Builder & Selected Tower Inspector */}
        <div className="w-full lg:w-80 h-full max-h-[75vh] flex flex-col gap-3">
          {/* Selected Tower Upgrade Panel (BTD 5-2-0 Rule) */}
          {selectedTower && selectedTowerDef ? (
            <div className="bg-slate-900 border-2 border-amber-600/60 rounded-2xl p-4 flex flex-col gap-3 shadow-xl overflow-y-auto">
              <div className="flex items-center justify-between border-b border-slate-800 pb-2">
                <div className="flex items-center gap-2">
                  <span className="text-2xl">{selectedTowerDef.icon}</span>
                  <div>
                    <h3 className="font-black text-sm text-slate-100 font-fantasy">{selectedTowerDef.name}</h3>
                    <span className="text-[10px] text-amber-400 uppercase font-bold">
                      Kills: {selectedTower.kills} | Dmg: {Math.round(selectedTower.damageDealt)}
                    </span>
                  </div>
                </div>

                {/* Sell Tower Button */}
                <button
                  onClick={() => engineRef.current?.sellTower(selectedTower.instanceId)}
                  className="px-2.5 py-1 bg-red-950/80 hover:bg-red-900 text-red-300 border border-red-700/60 rounded-lg text-xs font-bold"
                >
                  Sell
                </button>
              </div>

              {/* Targeting Priority Selector */}
              <div>
                <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block mb-1">
                  Targeting Priority
                </span>
                <div className="grid grid-cols-4 gap-1">
                  {(['first', 'last', 'strong', 'close'] as TargetPriority[]).map((pri) => (
                    <button
                      key={pri}
                      onClick={() => engineRef.current?.setTowerTargetPriority(selectedTower.instanceId, pri)}
                      className={`py-1 rounded-md text-[10px] font-bold uppercase transition-all ${
                        selectedTower.selectedTargetPriority === pri
                          ? 'bg-amber-600 text-slate-950 shadow'
                          : 'bg-slate-800 text-slate-400 hover:text-slate-200'
                      }`}
                    >
                      {pri}
                    </button>
                  ))}
                </div>
              </div>

              {/* 3-Path Upgrades (Adheres to 5-2-0 rule) */}
              <div className="flex flex-col gap-2">
                <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">
                  3-Path Upgrades (BTD 5-2-0 Rule)
                </span>

                {[0, 1, 2].map((pIdx) => {
                  const pathIndex = pIdx as 0 | 1 | 2;
                  const currentTier = selectedTower.upgrades[pathIndex];
                  const nextNode = selectedTowerDef.upgradePaths[pathIndex][currentTier];
                  const isMax = currentTier >= 5;
                  const canAfford = nextNode && engineState.gold >= nextNode.cost;

                  // Check if locked by 5-2-0 rule
                  const otherPaths = [0, 1, 2].filter((p) => p !== pathIndex) as (0 | 1 | 2)[];
                  const nonZeroCount = selectedTower.upgrades.filter((t) => t > 0).length;
                  const isThirdPathLocked = currentTier === 0 && nonZeroCount >= 2;
                  const isTier3Locked = currentTier >= 2 && otherPaths.some((p) => selectedTower.upgrades[p] >= 3);
                  const isLocked = isThirdPathLocked || isTier3Locked;

                  return (
                    <div key={pIdx} className="bg-slate-950 p-2.5 rounded-xl border border-slate-800">
                      <div className="flex items-center justify-between text-xs font-bold text-slate-200">
                        <span className="text-amber-400">Path {pIdx + 1} (Tier {currentTier}/5)</span>
                        <div className="flex gap-1">
                          {Array.from({ length: 5 }).map((_, i) => (
                            <div
                              key={i}
                              className={`w-2 h-2 rounded-full ${
                                i < currentTier ? 'bg-amber-400' : 'bg-slate-700'
                              }`}
                            />
                          ))}
                        </div>
                      </div>

                      {nextNode && !isMax ? (
                        <div className="mt-1.5 flex items-center justify-between gap-2">
                          <div className="flex-1">
                            <span className="text-xs font-extrabold text-slate-100 block">{nextNode.name}</span>
                            <span className="text-[10px] text-slate-400 block leading-tight">{nextNode.description}</span>
                          </div>

                          <button
                            onClick={() => engineRef.current?.upgradeTower(selectedTower.instanceId, pathIndex)}
                            disabled={!canAfford || isLocked}
                            className={`px-3 py-1.5 rounded-lg text-xs font-black shadow flex flex-col items-center flex-shrink-0 ${
                              isLocked
                                ? 'bg-slate-800 text-slate-500 border border-slate-700 cursor-not-allowed'
                                : canAfford
                                ? 'bg-amber-500 hover:bg-amber-400 text-slate-950'
                                : 'bg-slate-800 text-slate-500 border border-slate-700 cursor-not-allowed'
                            }`}
                          >
                            <span>{isLocked ? 'LOCKED' : 'UPGRADE'}</span>
                            <span className="text-[10px] font-bold text-slate-900">🪙 {nextNode.cost}</span>
                          </button>
                        </div>
                      ) : (
                        <span className="text-[10px] text-emerald-400 font-bold block mt-1">MAX TIER REACHED</span>
                      )}
                    </div>
                  );
                })}
              </div>

              {/* Active Ability (if unlocked by upgrades) */}
              {selectedTower.upgrades[0] >= 5 && selectedTowerDef.upgradePaths[0][4]?.grantsAbility && (
                <button
                  onClick={() => {
                    if (
                      engineRef.current?.activateTowerAbility(
                        selectedTower.instanceId,
                        selectedTowerDef.upgradePaths[0][4].grantsAbility!.id
                      )
                    ) {
                      recordAbilityCast();
                    }
                  }}
                  disabled={
                    (selectedTower.abilityCooldowns[selectedTowerDef.upgradePaths[0][4].grantsAbility!.id] || 0) > 0
                  }
                  className="w-full py-2 bg-gradient-to-r from-emerald-600 to-green-600 rounded-xl text-white font-black text-xs shadow flex items-center justify-center gap-2"
                >
                  <span>{selectedTowerDef.upgradePaths[0][4].grantsAbility!.icon}</span>
                  <span>CAST {selectedTowerDef.upgradePaths[0][4].grantsAbility!.name}</span>
                </button>
              )}

              {/* Tower Fusion Options (if eligible with any other placed tower) */}
              {(() => {
                const availableFusions = Object.values(TOWER_FUSIONS_DATA).filter((recipe) => {
                  if (selectedTower.towerId !== recipe.towerAId && selectedTower.towerId !== recipe.towerBId) return false;
                  const partnerId = selectedTower.towerId === recipe.towerAId ? recipe.towerBId : recipe.towerAId;
                  return engineState.towers.some((t) => t.instanceId !== selectedTower.instanceId && t.towerId === partnerId);
                });

                if (availableFusions.length === 0) return null;

                return (
                  <div className="bg-gradient-to-r from-amber-950/60 to-purple-950/60 border border-amber-500/60 p-2.5 rounded-xl flex flex-col gap-2 mt-1 shadow-lg">
                    <span className="text-[10px] font-black text-amber-300 uppercase flex items-center gap-1">
                      <span>🌟</span> TOWER FUSION DISCOVERED!
                    </span>
                    {availableFusions.map((fusion) => {
                      const partnerId = selectedTower.towerId === fusion.towerAId ? fusion.towerBId : fusion.towerAId;
                      const partnerTower = engineState.towers.find(
                        (t) => t.instanceId !== selectedTower.instanceId && t.towerId === partnerId
                      );
                      const canAfford = engineState.gold >= fusion.costGold;
                      return (
                        <button
                          key={fusion.id}
                          onClick={() => {
                            if (partnerTower && engineRef.current?.fuseTowers(selectedTower.instanceId, partnerTower.instanceId, fusion.id)) {
                              setEngineState({ ...engineRef.current!.state });
                            }
                          }}
                          disabled={!canAfford || !partnerTower}
                          className="w-full py-2 px-3 bg-gradient-to-r from-amber-500 to-purple-600 hover:from-amber-400 hover:to-purple-500 disabled:opacity-40 rounded-xl text-slate-950 font-black text-xs flex items-center justify-between shadow transition-transform active:scale-95 cursor-pointer"
                        >
                          <span className="flex items-center gap-1.5 font-fantasy text-white">
                            <span>{fusion.icon}</span> Fuse {fusion.name}
                          </span>
                          <span className="text-amber-200 text-[11px] font-black">🪙 {fusion.costGold}</span>
                        </button>
                      );
                    })}
                  </div>
                );
              })()}
            </div>
          ) : (
            /* Tower Selection Tray (Equipped Loadout) */
            <div className="bg-slate-900/90 border border-slate-800 rounded-2xl p-3 flex flex-col gap-2 shadow-xl overflow-y-auto">
              <span className="text-xs font-bold text-slate-300 uppercase tracking-wider px-1">
                Deploy Defensive Towers
              </span>

              <div className="grid grid-cols-2 gap-2">
                {profile.loadout.pve.map((towerId) => {
                  const def = TOWERS_DATA[towerId];
                  if (!def) return null;
                  const canAfford = engineState.gold >= def.baseCost;
                  const isSelected = selectedTowerIdToPlace === def.id;

                  return (
                    <button
                      key={def.id}
                      onClick={() => {
                        sound.playCoin();
                        setSelectedTowerIdToPlace(isSelected ? null : def.id);
                      }}
                      className={`p-2.5 rounded-xl border flex flex-col items-center justify-center text-center transition-all ${
                        isSelected
                          ? 'bg-amber-500 text-slate-950 border-amber-300 ring-2 ring-amber-300 scale-105 shadow-lg'
                          : canAfford
                          ? 'bg-slate-800/90 hover:bg-slate-700 border-slate-700 text-slate-100'
                          : 'bg-slate-950/60 border-slate-800 text-slate-500 opacity-60'
                      }`}
                    >
                      <span className="text-2xl mb-1">{def.icon}</span>
                      <span className="text-xs font-extrabold truncate w-full">{def.name}</span>
                      <span className="text-[10px] font-black mt-0.5 text-amber-300">🪙 {def.baseCost}</span>
                    </button>
                  );
                })}
              </div>

              {selectedTowerIdToPlace && (
                <div className="bg-amber-950/40 border border-amber-500/50 p-2.5 rounded-xl text-center text-xs text-amber-300 font-bold flex flex-col gap-1.5">
                  <span className="animate-pulse">Click outside road & obstacles to deploy!</span>
                  <button
                    onClick={() => setSelectedTowerIdToPlace(null)}
                    className="py-1 px-3 bg-slate-800 hover:bg-slate-700 text-slate-300 rounded-lg text-[10px] font-bold border border-slate-700 self-center cursor-pointer"
                  >
                    Cancel Placement (Esc / Right-Click)
                  </button>
                </div>
              )}
            </div>
          )}
        </div>
      </div>

      {/* Game Over Modal */}
      {engineState.isGameOver && (
        <div className="fixed inset-0 z-50 bg-black/90 backdrop-blur-md flex items-center justify-center p-4">
          <div className="w-full max-w-md bg-slate-900 border-2 border-red-700 rounded-2xl p-6 text-center shadow-2xl flex flex-col items-center gap-4 animate-fadeIn">
            <div className="w-20 h-20 rounded-2xl bg-red-950 border-2 border-red-500 flex items-center justify-center text-5xl shadow-lg">
              💀
            </div>
            <h2 className="text-2xl font-black text-red-500 font-fantasy">THE BASTION HAS FALLEN</h2>
            <p className="text-xs text-slate-300">
              The monster hordes breached your inner gates. You survived {engineState.currentWaveIndex} of {engineState.totalWaves} waves with {engineState.totalKills} monsters defeated.
            </p>

            {/* EXP Progress Box */}
            <div className="w-full bg-slate-950 border border-slate-800 rounded-xl p-3 flex flex-col gap-1.5 text-left">
              <div className="flex items-center justify-between text-xs font-bold">
                <span className="text-slate-400">Account Level {profile.level}</span>
                <span className="text-amber-400">+60 Match EXP</span>
              </div>
              <div className="w-full h-2 rounded-full bg-slate-800 overflow-hidden">
                <div
                  className="h-full bg-gradient-to-r from-amber-500 to-amber-300 rounded-full transition-all"
                  style={{ width: `${Math.min(100, (profile.xp / 500) * 100)}%` }}
                />
              </div>
            </div>

            <div className="flex gap-3 mt-2 w-full">
              <button
                onClick={handleExit}
                className="flex-1 py-3 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 font-black text-xs cursor-pointer shadow transition"
              >
                RETURN TO LOBBY
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Victory Modal */}
      {engineState.isVictory && !activeDialogue && (
        <div className="fixed inset-0 z-50 bg-black/90 backdrop-blur-md flex items-center justify-center p-4">
          <div className="w-full max-w-md bg-slate-900 border-2 border-amber-500 rounded-2xl p-6 text-center shadow-2xl flex flex-col items-center gap-4 animate-fadeIn">
            <div className="w-20 h-20 rounded-2xl bg-amber-950 border-2 border-amber-400 flex items-center justify-center text-5xl shadow-lg animate-bounce">
              🏆
            </div>
            <h2 className="text-2xl font-black text-amber-300 font-fantasy">GLORIOUS VICTORY!</h2>
            <p className="text-xs text-slate-300">
              {chapter
                ? `Chapter ${chapter.chapterNumber}: "${chapter.title}" successfully completed!`
                : event
                ? `Event "${event.title}" cleared with complete defensive superiority!`
                : 'You defended Eternia and decimated all hostile waves!'}
            </p>

            {/* Victory Rewards Breakdown */}
            <div className="w-full bg-slate-950 border border-amber-500/40 rounded-xl p-3 flex flex-col gap-2 text-left">
              <span className="text-[10px] font-bold text-amber-400 uppercase tracking-wider">
                Match Spoils & Accolades
              </span>
              <div className="grid grid-cols-3 gap-2 text-center">
                <div className="bg-slate-900 p-2 rounded-lg border border-slate-800">
                  <span className="text-[10px] text-slate-400 block">Silver</span>
                  <span className="text-sm font-black text-amber-300">
                    +{chapter?.reward.silver || event?.rewards.silver || 250}
                  </span>
                </div>
                <div className="bg-slate-900 p-2 rounded-lg border border-slate-800">
                  <span className="text-[10px] text-slate-400 block">Gems</span>
                  <span className="text-sm font-black text-purple-300">
                    +{chapter?.reward.gems || event?.rewards.gems || 25}
                  </span>
                </div>
                <div className="bg-slate-900 p-2 rounded-lg border border-slate-800">
                  <span className="text-[10px] text-slate-400 block">Account XP</span>
                  <span className="text-sm font-black text-emerald-400">+180</span>
                </div>
              </div>

              {/* EXP Progress Bar */}
              <div className="mt-1 flex flex-col gap-1">
                <div className="flex items-center justify-between text-[11px] font-bold">
                  <span className="text-slate-300">Level {profile.level} Commander</span>
                  <span className="text-amber-400">{profile.xp} / 500 XP</span>
                </div>
                <div className="w-full h-2 rounded-full bg-slate-800 overflow-hidden">
                  <div
                    className="h-full bg-gradient-to-r from-amber-500 to-amber-300 rounded-full transition-all"
                    style={{ width: `${Math.min(100, (profile.xp / 500) * 100)}%` }}
                  />
                </div>
              </div>
            </div>

            <button
              onClick={handleExit}
              className="w-full mt-2 py-3 rounded-xl bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 hover:to-amber-500 text-slate-950 font-black text-xs shadow-xl cursor-pointer transition transform active:scale-95"
            >
              CLAIM REWARDS & RETURN TO LOBBY
            </button>
          </div>
        </div>
      )}

      {/* Boss Trailer Cinematic Overlay */}
      {activeBossTrailer && (
        <BossTrailerOverlay
          bossInfo={activeBossTrailer}
          onEngage={() => setActiveBossTrailer(null)}
        />
      )}

      {/* Story Dialogue Overlays */}
      {activeDialogue === 'prologue' && chapter?.prologueDialogues && (
        <DialogueBox
          dialogues={chapter.prologueDialogues}
          onComplete={() => setActiveDialogue(null)}
        />
      )}

      {activeDialogue === 'victory' && chapter?.victoryDialogues && (
        <DialogueBox
          dialogues={chapter.victoryDialogues}
          onComplete={() => {
            setActiveDialogue(null);
            handleExit();
          }}
        />
      )}

      {/* Tactical Formation Switcher Modal */}
      {showFormationModal && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="w-full max-w-2xl bg-slate-900 border-2 border-amber-500/70 rounded-2xl p-6 shadow-2xl flex flex-col gap-4 animate-fadeIn">
            <div className="flex items-center justify-between border-b border-slate-700 pb-3">
              <div className="flex items-center gap-2.5">
                <Compass className="w-6 h-6 text-amber-400" />
                <div>
                  <h3 className="text-lg font-black text-amber-300 font-fantasy">TACTICAL BATTLE FORMATIONS</h3>
                  <p className="text-xs text-slate-400">Switch military stances to empower specific tower classes and synergies.</p>
                </div>
              </div>
              <button
                onClick={() => setShowFormationModal(false)}
                className="text-slate-400 hover:text-white text-2xl font-bold cursor-pointer"
              >
                ✕
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 max-h-[60vh] overflow-y-auto pr-1">
              {Object.values(FORMATIONS_DATA).map((f) => {
                const isActive = engineState.currentFormation === f.id;
                return (
                  <div
                    key={f.id}
                    onClick={() => {
                      engineRef.current?.setFormation(f.id as any);
                      setShowFormationModal(false);
                    }}
                    className={`p-3.5 rounded-xl border cursor-pointer transition-all flex flex-col justify-between ${
                      isActive
                        ? 'bg-amber-950/50 border-amber-400 ring-2 ring-amber-400 shadow-lg'
                        : 'bg-slate-800/80 hover:bg-slate-700 border-slate-700'
                    }`}
                  >
                    <div className="flex items-center justify-between mb-1.5">
                      <div className="flex items-center gap-2">
                        <span className="text-2xl">{f.icon}</span>
                        <div>
                          <span className="text-xs font-black text-slate-100 block">{f.name}</span>
                          <span className="text-[10px] text-amber-400 font-bold">{f.title}</span>
                        </div>
                      </div>
                      {isActive && <Check className="w-4 h-4 text-amber-400" />}
                    </div>

                    <p className="text-[11px] text-slate-300 mb-2 leading-relaxed">{f.description}</p>

                    <div className="bg-slate-950/80 border border-slate-800 p-2 rounded-lg text-[10px] text-amber-300 font-semibold">
                      {f.buffs.specialDescription}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
