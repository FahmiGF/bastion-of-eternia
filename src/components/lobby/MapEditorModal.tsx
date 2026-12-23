import React, { useState } from 'react';
import { useGame } from '../../context/GameContext';
import { CustomMapDefinition, Difficulty, MapObstacle, MapValidationResult } from '../../types/game';

interface MapEditorModalProps {
  onClose: () => void;
}

export const MapEditorModal: React.FC<MapEditorModalProps> = ({ onClose }) => {
  const { profile, saveCustomMap, deleteCustomMap } = useGame();

  const [mapName, setMapName] = useState<string>('My Custom Fortress');
  const [difficulty, setDifficulty] = useState<Difficulty>('medium');
  const [backgroundTheme, setBackgroundTheme] = useState<CustomMapDefinition['backgroundTheme']>('volcanic');
  const [weather, setWeather] = useState<CustomMapDefinition['weather']>('ash');
  const [lighting, setLighting] = useState<CustomMapDefinition['lighting']>('dusk');
  const [totalWaves, setTotalWaves] = useState<number>(15);
  const [startingGold, setStartingGold] = useState<number>(650);
  const [startingLives, setStartingLives] = useState<number>(20);

  // Path waypoints (normalized percentages 0-100 or pixels 0-800, 0-500)
  const [waypoints, setWaypoints] = useState<{ x: number; y: number }[]>([
    { x: 50, y: 250 },
    { x: 250, y: 250 },
    { x: 250, y: 120 },
    { x: 550, y: 120 },
    { x: 550, y: 380 },
    { x: 750, y: 380 },
  ]);

  // Obstacles
  const [obstacles, setObstacles] = useState<MapObstacle[]>([
    { x: 400, y: 250, radius: 35, type: 'rock' },
    { x: 150, y: 100, radius: 25, type: 'tree' },
  ]);

  const [validationResult, setValidationResult] = useState<MapValidationResult | null>(null);
  const [importExportJson, setImportExportJson] = useState<string>('');
  const [statusMessage, setStatusMessage] = useState<string>('');

  const validateMap = (): MapValidationResult => {
    const errors: string[] = [];
    const warnings: string[] = [];

    if (!mapName.trim()) {
      errors.push('Map name cannot be empty.');
    }
    if (waypoints.length < 2) {
      errors.push('A valid path requires at least 2 waypoints (Spawn point and Castle goal).');
    }
    if (totalWaves < 1) {
      errors.push('Map must have at least 1 wave.');
    }
    if (startingGold < 100) {
      warnings.push('Starting gold is very low (< 100). Players may struggle to buy initial towers.');
    }
    if (startingLives < 1) {
      errors.push('Starting lives must be at least 1.');
    }

    // Check waypoint bounds
    for (let i = 0; i < waypoints.length; i++) {
      const pt = waypoints[i];
      if (pt.x < 0 || pt.x > 800 || pt.y < 0 || pt.y > 500) {
        errors.push(`Waypoint ${i + 1} (${pt.x}, ${pt.y}) is out of canvas bounds (800x500).`);
      }
    }

    const isValid = errors.length === 0;
    const res: MapValidationResult = { isValid, errors, warnings };
    setValidationResult(res);
    return res;
  };

  const handleSaveMap = () => {
    const check = validateMap();
    if (!check.isValid) {
      setStatusMessage('❌ Map validation failed. Please resolve the errors below.');
      return;
    }

    const newMap: CustomMapDefinition = {
      id: `custom_map_${Date.now()}`,
      name: mapName,
      author: profile.name || 'Commander of Eternia',
      difficulty,
      description: `Custom player-designed map featuring ${backgroundTheme} biome with ${weather} weather.`,
      paths: [waypoints],
      pathWidth: 44,
      obstacles,
      backgroundTheme,
      totalWaves,
      startingGold,
      startingLives,
      weather,
      lighting,
      isValidated: true,
      createdAt: Date.now(),
    };

    saveCustomMap(newMap);
    setStatusMessage(`✓ Custom map "${mapName}" successfully validated and saved to your library!`);
  };

  const handleExport = () => {
    const data = {
      name: mapName,
      difficulty,
      backgroundTheme,
      weather,
      lighting,
      totalWaves,
      startingGold,
      startingLives,
      paths: [waypoints],
      obstacles,
    };
    setImportExportJson(JSON.stringify(data, null, 2));
    setStatusMessage('✓ Map JSON exported below. Copy and share it with other commanders!');
  };

  const handleImport = () => {
    try {
      const parsed = JSON.parse(importExportJson);
      if (parsed.name) setMapName(parsed.name);
      if (parsed.difficulty) setDifficulty(parsed.difficulty);
      if (parsed.backgroundTheme) setBackgroundTheme(parsed.backgroundTheme);
      if (parsed.weather) setWeather(parsed.weather);
      if (parsed.lighting) setLighting(parsed.lighting);
      if (parsed.totalWaves) setTotalWaves(parsed.totalWaves);
      if (parsed.startingGold) setStartingGold(parsed.startingGold);
      if (parsed.startingLives) setStartingLives(parsed.startingLives);
      if (parsed.paths && parsed.paths[0]) setWaypoints(parsed.paths[0]);
      if (parsed.obstacles) setObstacles(parsed.obstacles);
      setStatusMessage('✓ Map configuration successfully imported from JSON!');
      validateMap();
    } catch (e) {
      setStatusMessage('❌ Failed to parse JSON. Please ensure valid map format.');
    }
  };

  const addWaypoint = () => {
    const last = waypoints[waypoints.length - 1] || { x: 400, y: 250 };
    setWaypoints([...waypoints, { x: Math.min(780, last.x + 60), y: last.y }]);
  };

  const removeLastWaypoint = () => {
    if (waypoints.length > 2) {
      setWaypoints(waypoints.slice(0, -1));
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 backdrop-blur-md p-4">
      <div className="w-full max-w-6xl max-h-[92vh] bg-slate-900 border-2 border-cyan-500/80 rounded-2xl shadow-2xl flex flex-col overflow-hidden text-slate-100">
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 bg-gradient-to-r from-cyan-950 via-slate-900 to-cyan-950 border-b border-cyan-500/40">
          <div className="flex items-center gap-3">
            <span className="text-3xl">🗺️</span>
            <div>
              <h2 className="text-xl font-black tracking-wider text-cyan-400 uppercase">
                Map Editor 2.0 — Custom Level Creator
              </h2>
              <p className="text-xs text-slate-400">
                Design custom tactical battlefields with interactive waypoints, terrain biomes & weather
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="w-9 h-9 rounded-full bg-slate-800 hover:bg-red-900/60 text-slate-400 hover:text-red-200 border border-slate-700 flex items-center justify-center font-bold text-lg transition"
          >
            ✕
          </button>
        </div>

        {/* Content */}
        <div className="flex-1 overflow-y-auto p-6 grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Left 2 Cols: Canvas & Waypoint Controls */}
          <div className="lg:col-span-2 space-y-4">
            {/* Visual Canvas Representation */}
            <div className="relative w-full h-80 bg-slate-950 rounded-xl border-2 border-cyan-500/30 overflow-hidden shadow-inner flex flex-col justify-between p-3">
              {/* Background theme tint */}
              <div
                className={`absolute inset-0 opacity-20 pointer-events-none ${
                  backgroundTheme === 'volcanic'
                    ? 'bg-red-600'
                    : backgroundTheme === 'crystal'
                    ? 'bg-cyan-500'
                    : backgroundTheme === 'abyssal'
                    ? 'bg-teal-600'
                    : backgroundTheme === 'mechanical'
                    ? 'bg-amber-600'
                    : 'bg-emerald-600'
                }`}
              />

              {/* Waypoints line overlay (SVG) */}
              <svg className="absolute inset-0 w-full h-full pointer-events-none" viewBox="0 0 800 500" preserveAspectRatio="none">
                {waypoints.length > 1 && (
                  <path
                    d={`M ${waypoints.map((p) => `${p.x} ${p.y}`).join(' L ')}`}
                    fill="none"
                    stroke="#38bdf8"
                    strokeWidth="12"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    opacity="0.8"
                  />
                )}
                {/* Obstacles preview */}
                {obstacles.map((obs, idx) => (
                  <circle
                    key={idx}
                    cx={obs.x}
                    cy={obs.y}
                    r={obs.radius}
                    fill={obs.type === 'rock' ? '#475569' : obs.type === 'tree' ? '#15803d' : '#0284c7'}
                    stroke="#ffffff"
                    strokeWidth="2"
                    opacity="0.75"
                  />
                ))}
              </svg>

              {/* Interactive Nodes Preview */}
              <div className="absolute inset-0 pointer-events-none">
                {waypoints.map((pt, idx) => (
                  <div
                    key={idx}
                    style={{
                      left: `${(pt.x / 800) * 100}%`,
                      top: `${(pt.y / 500) * 100}%`,
                      transform: 'translate(-50%, -50%)',
                    }}
                    className={`absolute w-6 h-6 rounded-full flex items-center justify-center font-bold text-[10px] shadow-lg border-2 ${
                      idx === 0
                        ? 'bg-emerald-500 text-slate-950 border-emerald-300'
                        : idx === waypoints.length - 1
                        ? 'bg-rose-500 text-white border-rose-300'
                        : 'bg-cyan-500 text-slate-950 border-cyan-200'
                    }`}
                  >
                    {idx === 0 ? 'S' : idx === waypoints.length - 1 ? 'G' : idx}
                  </div>
                ))}
              </div>

              {/* Top Canvas Bar */}
              <div className="relative z-10 flex items-center justify-between text-xs font-semibold bg-slate-900/80 px-3 py-1.5 rounded-lg border border-slate-700">
                <div className="flex items-center gap-2">
                  <span className="text-amber-400">Biome: {backgroundTheme}</span>
                  <span className="text-slate-500">•</span>
                  <span className="text-cyan-400">Weather: {weather}</span>
                  <span className="text-slate-500">•</span>
                  <span className="text-purple-400">Lighting: {lighting}</span>
                </div>
                <div className="text-emerald-400 font-mono">
                  {waypoints.length} Waypoints | {obstacles.length} Obstacles
                </div>
              </div>

              {/* Bottom Canvas Bar */}
              <div className="relative z-10 flex items-center justify-between text-xs bg-slate-900/80 px-3 py-1.5 rounded-lg border border-slate-700">
                <span className="text-slate-400">Spawn [S] ➔ Castle Gate [G]</span>
                <div className="flex gap-2">
                  <button
                    onClick={addWaypoint}
                    className="px-2.5 py-1 bg-cyan-600/40 hover:bg-cyan-600/70 text-cyan-200 border border-cyan-500/50 rounded font-semibold text-[11px]"
                  >
                    + Add Waypoint
                  </button>
                  <button
                    onClick={removeLastWaypoint}
                    disabled={waypoints.length <= 2}
                    className="px-2.5 py-1 bg-red-600/30 hover:bg-red-600/60 text-red-200 border border-red-500/40 rounded font-semibold text-[11px] disabled:opacity-40"
                  >
                    - Remove Node
                  </button>
                </div>
              </div>
            </div>

            {/* Waypoint Coordinates Editor */}
            <div className="p-4 bg-slate-800/50 rounded-xl border border-slate-700">
              <h4 className="text-xs font-bold text-cyan-400 mb-2">Waypoint Coordinates (Canvas: 800 x 500)</h4>
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-2 text-xs">
                {waypoints.map((pt, idx) => (
                  <div key={idx} className="p-2 bg-slate-900/70 rounded border border-slate-800 flex flex-col gap-1">
                    <span className="font-bold text-slate-300 text-[11px]">
                      Node {idx === 0 ? '0 (Spawn)' : idx === waypoints.length - 1 ? `${idx} (Gate)` : idx}:
                    </span>
                    <div className="flex gap-1 items-center">
                      <span className="text-[10px] text-slate-500">X:</span>
                      <input
                        type="number"
                        value={pt.x}
                        onChange={(e) => {
                          const val = Number(e.target.value);
                          const next = [...waypoints];
                          next[idx].x = val;
                          setWaypoints(next);
                        }}
                        className="w-full px-1.5 py-0.5 bg-slate-950 border border-slate-700 rounded text-center text-xs"
                      />
                    </div>
                    <div className="flex gap-1 items-center">
                      <span className="text-[10px] text-slate-500">Y:</span>
                      <input
                        type="number"
                        value={pt.y}
                        onChange={(e) => {
                          const val = Number(e.target.value);
                          const next = [...waypoints];
                          next[idx].y = val;
                          setWaypoints(next);
                        }}
                        className="w-full px-1.5 py-0.5 bg-slate-950 border border-slate-700 rounded text-center text-xs"
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Validation & Feedback Box */}
            {validationResult && (
              <div
                className={`p-4 rounded-xl border text-xs ${
                  validationResult.isValid
                    ? 'bg-emerald-950/40 border-emerald-500/60 text-emerald-300'
                    : 'bg-red-950/40 border-red-500/60 text-red-300'
                }`}
              >
                <div className="font-bold mb-1">
                  {validationResult.isValid ? '✓ Map Validation Passed (100% Playable)' : '❌ Validation Issues Found:'}
                </div>
                {validationResult.errors.map((err, i) => (
                  <div key={i} className="text-red-400">• {err}</div>
                ))}
                {validationResult.warnings.map((warn, i) => (
                  <div key={i} className="text-amber-400">⚠️ {warn}</div>
                ))}
              </div>
            )}
            {statusMessage && (
              <div className="text-xs text-cyan-300 font-semibold px-2">{statusMessage}</div>
            )}
          </div>

          {/* Right Col: Parameters, Biomes & Export/Import */}
          <div className="space-y-4">
            {/* General Settings */}
            <div className="p-4 bg-slate-800/50 rounded-xl border border-slate-700 space-y-3">
              <h4 className="text-xs font-bold text-cyan-400 uppercase tracking-wider">Level Parameters</h4>
              <div>
                <label className="text-[11px] text-slate-400 block mb-1">Map Title</label>
                <input
                  type="text"
                  value={mapName}
                  onChange={(e) => setMapName(e.target.value)}
                  className="w-full px-3 py-1.5 bg-slate-900 border border-slate-700 rounded-lg text-xs text-white"
                />
              </div>

              <div className="grid grid-cols-2 gap-2 text-xs">
                <div>
                  <label className="text-[11px] text-slate-400 block mb-1">Difficulty</label>
                  <select
                    value={difficulty}
                    onChange={(e) => setDifficulty(e.target.value as Difficulty)}
                    className="w-full px-2 py-1.5 bg-slate-900 border border-slate-700 rounded-lg text-xs text-white"
                  >
                    <option value="easy">Easy</option>
                    <option value="medium">Medium</option>
                    <option value="hard">Hard</option>
                    <option value="nightmare">Nightmare</option>
                  </select>
                </div>
                <div>
                  <label className="text-[11px] text-slate-400 block mb-1">Total Waves</label>
                  <input
                    type="number"
                    value={totalWaves}
                    onChange={(e) => setTotalWaves(Number(e.target.value))}
                    className="w-full px-2 py-1.5 bg-slate-900 border border-slate-700 rounded-lg text-xs text-white"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-2 text-xs">
                <div>
                  <label className="text-[11px] text-slate-400 block mb-1">Starting Gold</label>
                  <input
                    type="number"
                    value={startingGold}
                    onChange={(e) => setStartingGold(Number(e.target.value))}
                    className="w-full px-2 py-1.5 bg-slate-900 border border-slate-700 rounded-lg text-xs text-white"
                  />
                </div>
                <div>
                  <label className="text-[11px] text-slate-400 block mb-1">Starting Lives</label>
                  <input
                    type="number"
                    value={startingLives}
                    onChange={(e) => setStartingLives(Number(e.target.value))}
                    className="w-full px-2 py-1.5 bg-slate-900 border border-slate-700 rounded-lg text-xs text-white"
                  />
                </div>
              </div>
            </div>

            {/* Atmosphere & Biome */}
            <div className="p-4 bg-slate-800/50 rounded-xl border border-slate-700 space-y-3">
              <h4 className="text-xs font-bold text-cyan-400 uppercase tracking-wider">Atmosphere & Biome</h4>
              <div>
                <label className="text-[11px] text-slate-400 block mb-1">Terrain Biome</label>
                <select
                  value={backgroundTheme}
                  onChange={(e) => setBackgroundTheme(e.target.value as any)}
                  className="w-full px-2 py-1.5 bg-slate-900 border border-slate-700 rounded-lg text-xs text-white"
                >
                  <option value="grass">Emerald Meadow (Grass)</option>
                  <option value="forest">Primeval Forest</option>
                  <option value="snow">Glacial Frost</option>
                  <option value="hell">Netherfire Hell</option>
                  <option value="void">Void Continuum</option>
                  <option value="volcanic">The Obsidian Kingdom (Volcanic)</option>
                  <option value="crystal">Crystalheim (Prismatic)</option>
                  <option value="abyssal">The Drowned Dominion (Abyssal)</option>
                  <option value="mechanical">The Mechanical Age (Clockwork)</option>
                </select>
              </div>

              <div className="grid grid-cols-2 gap-2 text-xs">
                <div>
                  <label className="text-[11px] text-slate-400 block mb-1">Weather</label>
                  <select
                    value={weather}
                    onChange={(e) => setWeather(e.target.value as any)}
                    className="w-full px-2 py-1.5 bg-slate-900 border border-slate-700 rounded-lg text-xs text-white"
                  >
                    <option value="clear">Clear Skies</option>
                    <option value="rain">Heavy Rain</option>
                    <option value="ash">Volcanic Ash</option>
                    <option value="snow">Snowstorm</option>
                    <option value="sandstorm">Sandstorm</option>
                    <option value="void_rift">Void Rift</option>
                  </select>
                </div>
                <div>
                  <label className="text-[11px] text-slate-400 block mb-1">Lighting</label>
                  <select
                    value={lighting}
                    onChange={(e) => setLighting(e.target.value as any)}
                    className="w-full px-2 py-1.5 bg-slate-900 border border-slate-700 rounded-lg text-xs text-white"
                  >
                    <option value="day">Daylight</option>
                    <option value="dusk">Golden Dusk</option>
                    <option value="night">Midnight</option>
                    <option value="eclipse">Solar Eclipse</option>
                    <option value="neon">Neon Arcana</option>
                  </select>
                </div>
              </div>
            </div>

            {/* Actions: Save, Export, Import */}
            <div className="p-4 bg-slate-800/50 rounded-xl border border-slate-700 space-y-2">
              <button
                onClick={handleSaveMap}
                className="w-full py-2 bg-gradient-to-r from-cyan-600 to-cyan-500 hover:from-cyan-500 hover:to-cyan-400 text-slate-950 font-bold rounded-lg text-xs shadow-md transition"
              >
                💾 Save Custom Map to Library
              </button>
              <div className="flex gap-2">
                <button
                  onClick={handleExport}
                  className="flex-1 py-1.5 bg-slate-700 hover:bg-slate-600 text-slate-200 rounded font-semibold text-xs"
                >
                  Export JSON
                </button>
                <button
                  onClick={handleImport}
                  className="flex-1 py-1.5 bg-slate-700 hover:bg-slate-600 text-slate-200 rounded font-semibold text-xs"
                >
                  Import JSON
                </button>
              </div>
              <textarea
                value={importExportJson}
                onChange={(e) => setImportExportJson(e.target.value)}
                placeholder="Paste or copy map JSON definition here..."
                rows={3}
                className="w-full p-2 bg-slate-950 border border-slate-800 rounded font-mono text-[10px] text-slate-300"
              />
            </div>

            {/* Saved Custom Maps List */}
            {profile.customMaps && profile.customMaps.length > 0 && (
              <div className="p-4 bg-slate-800/50 rounded-xl border border-slate-700">
                <h4 className="text-xs font-bold text-amber-400 mb-2">My Saved Custom Maps</h4>
                <div className="space-y-1.5 max-h-40 overflow-y-auto text-xs">
                  {profile.customMaps.map((m) => (
                    <div key={m.id} className="p-2 bg-slate-900/80 rounded border border-slate-800 flex items-center justify-between">
                      <div>
                        <div className="font-bold text-slate-200">{m.name}</div>
                        <div className="text-[10px] text-slate-400">{m.backgroundTheme} • {m.totalWaves} waves</div>
                      </div>
                      <button
                        onClick={() => deleteCustomMap(m.id)}
                        className="text-red-400 hover:text-red-300 text-xs px-2 py-1"
                      >
                        Delete
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Footer */}
        <div className="px-6 py-3 bg-slate-950 border-t border-slate-800 flex items-center justify-between text-xs text-slate-400">
          <div>Map Editor 2.0 • Authoritative Waypoint Vector Engine</div>
          <button
            onClick={onClose}
            className="px-4 py-1.5 bg-slate-800 hover:bg-slate-700 text-slate-200 font-semibold rounded-lg transition"
          >
            Close Editor
          </button>
        </div>
      </div>
    </div>
  );
};
