import React, { useState } from 'react';
import { useGame } from '../../context/GameContext';
import { sound } from '../../audio/SoundEngine';
import { Users, Swords, Shield, Zap, Lock, Unlock, Wifi, Trophy, Play, Copy, Check } from 'lucide-react';

interface MultiplayerHubModalProps {
  isOpen: boolean;
  onClose: () => void;
  onStartPvP: (isOnline: boolean) => void;
  onStartCoop: (mapId: string) => void;
}

export const MultiplayerHubModal: React.FC<MultiplayerHubModalProps> = ({
  isOpen,
  onClose,
  onStartPvP,
  onStartCoop,
}) => {
  const { profile } = useGame();
  const [activeTab, setActiveTab] = useState<'pvp' | 'coop' | 'rooms'>('pvp');
  const [roomCode, setRoomCode] = useState('ETRN-4829');
  const [copied, setCopied] = useState(false);
  const [devUnlock, setDevUnlock] = useState(false);

  if (!isOpen) return null;

  // Unlocked if player cleared at least chapter 3 OR level >= 2 OR dev unlock is enabled
  const hasClearedCh3 = profile.campaignProgress['ch_03']?.cleared || false;
  const isUnlocked = hasClearedCh3 || profile.level >= 2 || devUnlock;

  const mockRooms = [
    { id: 'RM-101', host: 'SirGalahad_99', mode: 'Co-op Defense', map: 'Kingdom Fields', players: '1/2', ping: '18ms' },
    { id: 'RM-102', host: 'ValkyrieQueen', mode: 'Siege Duel 1v1', map: 'Sylvan Crossroad', players: '1/2', ping: '24ms' },
    { id: 'RM-103', host: 'DragonSlayerX', mode: 'Co-op Nightmare', map: 'Infernal Gates', players: '1/2', ping: '32ms' },
    { id: 'RM-104', host: 'GrandMage_Eldar', mode: 'Siege Duel 1v1', map: 'Throne Sanctum', players: '1/2', ping: '15ms' },
  ];

  const handleCopyCode = () => {
    navigator.clipboard?.writeText(roomCode);
    setCopied(true);
    sound.playCoin();
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 backdrop-blur-md p-4 animate-fadeIn">
      <div className="relative w-full max-w-4xl bg-slate-900 border-2 border-red-700/80 rounded-2xl shadow-[0_0_50px_rgba(185,28,28,0.35)] flex flex-col overflow-hidden">
        {/* Header */}
        <div className="p-5 border-b border-slate-800 bg-slate-950 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="p-2.5 bg-red-600/10 border border-red-500/40 rounded-xl">
              <Users className="w-6 h-6 text-red-400" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h2 className="text-xl font-black text-slate-100 font-fantasy tracking-wider">
                  MULTIPLAYER REALM HUB
                </h2>
                <span className="flex items-center gap-1 text-[10px] font-bold px-2 py-0.5 rounded-full bg-emerald-950/80 text-emerald-400 border border-emerald-600/50">
                  <Wifi className="w-3 h-3 animate-pulse" /> WebSocket Online (:3002)
                </span>
              </div>
              <p className="text-xs text-slate-400">
                Engage in live 1v1 Siege Duels or team up with comrades in 2-Player Co-op Joint Defense.
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            {/* Dev / Fast Unlock Toggle */}
            <button
              onClick={() => {
                sound.playUpgrade();
                setDevUnlock(!devUnlock);
              }}
              className={`flex items-center gap-1.5 px-3 py-1 rounded-lg text-xs font-bold border transition-all cursor-pointer ${
                isUnlocked
                  ? 'bg-emerald-950/50 border-emerald-500/40 text-emerald-300'
                  : 'bg-amber-950/50 border-amber-500/40 text-amber-300 animate-pulse'
              }`}
              title="Toggle Unlock instantly without grinding campaign"
            >
              {isUnlocked ? <Unlock className="w-3.5 h-3.5" /> : <Lock className="w-3.5 h-3.5" />}
              <span>{isUnlocked ? 'Unlocked' : 'Fast Unlock (Dev Mode)'}</span>
            </button>

            <button
              onClick={() => {
                sound.playCoin();
                onClose();
              }}
              className="text-slate-400 hover:text-white text-2xl font-bold cursor-pointer"
            >
              ✕
            </button>
          </div>
        </div>

        {/* Lock Gate Warning if not unlocked */}
        {!isUnlocked ? (
          <div className="p-12 flex flex-col items-center justify-center text-center gap-4 bg-slate-950/60">
            <div className="w-20 h-20 rounded-2xl bg-red-950/60 border-2 border-red-600/60 flex items-center justify-center text-4xl shadow-xl">
              🔒
            </div>
            <h3 className="text-2xl font-black text-slate-100 font-fantasy">MULTIPLAYER IS LOCKED</h3>
            <p className="text-sm text-slate-300 max-w-md">
              To ensure competitive fairness, Commanders must prove their tactical mastery by clearing{' '}
              <strong className="text-amber-400">Chapter 3 (The Eastern Watchtower)</strong> in Campaign or reaching{' '}
              <strong className="text-amber-400">Account Level 2</strong>.
            </p>

            <div className="flex gap-3 mt-2">
              <button
                onClick={() => setDevUnlock(true)}
                className="px-6 py-2.5 rounded-xl bg-gradient-to-r from-red-600 to-amber-600 hover:from-red-500 hover:to-amber-500 text-white font-extrabold text-xs shadow-lg transition-transform active:scale-95 cursor-pointer"
              >
                Instant Unlock for Demo / Pair Testing
              </button>
            </div>
          </div>
        ) : (
          <div className="flex flex-col flex-1">
            {/* Navigation Tabs */}
            <div className="flex border-b border-slate-800 bg-slate-950/80 px-4">
              <button
                onClick={() => {
                  sound.playCoin();
                  setActiveTab('pvp');
                }}
                className={`px-5 py-3 text-xs font-black uppercase tracking-wider border-b-2 transition-all cursor-pointer flex items-center gap-2 ${
                  activeTab === 'pvp'
                    ? 'border-red-500 text-red-300 bg-red-950/20'
                    : 'border-transparent text-slate-400 hover:text-slate-200'
                }`}
              >
                <Swords className="w-4 h-4" />
                <span>1v1 Siege Duel</span>
              </button>

              <button
                onClick={() => {
                  sound.playCoin();
                  setActiveTab('coop');
                }}
                className={`px-5 py-3 text-xs font-black uppercase tracking-wider border-b-2 transition-all cursor-pointer flex items-center gap-2 ${
                  activeTab === 'coop'
                    ? 'border-blue-500 text-blue-300 bg-blue-950/20'
                    : 'border-transparent text-slate-400 hover:text-slate-200'
                }`}
              >
                <Shield className="w-4 h-4" />
                <span>2-Player Co-op</span>
              </button>

              <button
                onClick={() => {
                  sound.playCoin();
                  setActiveTab('rooms');
                }}
                className={`px-5 py-3 text-xs font-black uppercase tracking-wider border-b-2 transition-all cursor-pointer flex items-center gap-2 ${
                  activeTab === 'rooms'
                    ? 'border-amber-500 text-amber-300 bg-amber-950/20'
                    : 'border-transparent text-slate-400 hover:text-slate-200'
                }`}
              >
                <Zap className="w-4 h-4" />
                <span>Custom Lobby Rooms</span>
              </button>
            </div>

            {/* Tab Contents */}
            <div className="p-6 overflow-y-auto max-h-[65vh]">
              {activeTab === 'pvp' && (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {/* Quick Matchmaking Card */}
                  <div className="p-6 rounded-2xl bg-gradient-to-br from-red-950/40 via-slate-900 to-slate-950 border-2 border-red-700/60 shadow-xl flex flex-col justify-between">
                    <div>
                      <div className="flex items-center justify-between mb-3">
                        <span className="text-3xl">⚔️</span>
                        <span className="text-[11px] font-bold px-2 py-0.5 rounded bg-red-900/60 text-red-300 border border-red-700/50">
                          RANKED & HONOR
                        </span>
                      </div>
                      <h3 className="text-xl font-black text-white font-fantasy mb-1">
                        Ranked Quick Match
                      </h3>
                      <p className="text-xs text-slate-300 leading-relaxed mb-4">
                        Match instantly with a challenger or our competitive AI Bot. Build your maze, send raiders to increase income, and survive longer than your opponent!
                      </p>

                      <div className="bg-slate-950/80 p-3 rounded-xl border border-slate-800 space-y-1.5 text-xs text-slate-300">
                        <div className="flex justify-between">
                          <span>Your MMR:</span>
                          <strong className="text-amber-400">{profile.pvpMMR} ({profile.pvpRank})</strong>
                        </div>
                        <div className="flex justify-between">
                          <span>Match Format:</span>
                          <span className="text-slate-100 font-semibold">1v1 Simultaneous Lanes</span>
                        </div>
                        <div className="flex justify-between">
                          <span>Income Ticks:</span>
                          <span className="text-emerald-400 font-bold">+250G every 6s</span>
                        </div>
                      </div>
                    </div>

                    <button
                      onClick={() => {
                        sound.playWaveHorn();
                        onClose();
                        onStartPvP(true);
                      }}
                      className="mt-6 w-full py-3.5 rounded-xl bg-gradient-to-r from-red-600 via-amber-600 to-amber-500 hover:from-red-500 hover:to-amber-400 text-white font-black text-sm shadow-[0_0_25px_rgba(239,68,68,0.5)] flex items-center justify-center gap-2 transform transition-transform active:scale-95 cursor-pointer"
                    >
                      <Play className="w-4 h-4 fill-white" />
                      <span>FIND 1v1 MATCH NOW</span>
                    </button>
                  </div>

                  {/* Private Duel Room Card */}
                  <div className="p-6 rounded-2xl bg-slate-900 border border-slate-800 flex flex-col justify-between">
                    <div>
                      <span className="text-3xl mb-3 block">🗝️</span>
                      <h3 className="text-xl font-black text-white font-fantasy mb-1">
                        Private Duel Room
                      </h3>
                      <p className="text-xs text-slate-400 leading-relaxed mb-4">
                        Share your room code with a friend to play a direct 1v1 head-to-head match without affecting MMR.
                      </p>

                      <div className="bg-slate-950 p-4 rounded-xl border border-slate-800 flex items-center justify-between mb-4">
                        <div>
                          <span className="text-[10px] text-slate-500 font-bold uppercase block">Your Room Code</span>
                          <span className="text-lg font-black text-amber-300 tracking-widest">{roomCode}</span>
                        </div>
                        <button
                          onClick={handleCopyCode}
                          className="px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-bold flex items-center gap-1.5 transition-colors cursor-pointer"
                        >
                          {copied ? <Check className="w-4 h-4 text-emerald-400" /> : <Copy className="w-4 h-4" />}
                          <span>{copied ? 'Copied!' : 'Copy Code'}</span>
                        </button>
                      </div>

                      <div className="flex gap-2">
                        <input
                          type="text"
                          placeholder="Enter Opponent's Room Code..."
                          className="flex-1 bg-slate-950 border border-slate-800 rounded-xl px-3.5 py-2 text-xs text-white placeholder-slate-600 outline-none focus:border-red-500"
                        />
                        <button
                          onClick={() => {
                            sound.playWaveHorn();
                            onClose();
                            onStartPvP(true);
                          }}
                          className="px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-black transition-colors cursor-pointer"
                        >
                          Join
                        </button>
                      </div>
                    </div>

                    <button
                      onClick={() => {
                        sound.playWaveHorn();
                        onClose();
                        onStartPvP(true);
                      }}
                      className="mt-6 w-full py-3 rounded-xl bg-slate-800 hover:bg-slate-700 border border-slate-700 text-slate-200 font-black text-xs transition-colors cursor-pointer"
                    >
                      CREATE PRIVATE ROOM
                    </button>
                  </div>
                </div>
              )}

              {activeTab === 'coop' && (
                <div className="p-6 rounded-2xl bg-gradient-to-br from-blue-950/40 via-slate-900 to-slate-950 border-2 border-blue-600/60 shadow-xl flex flex-col gap-5">
                  <div className="flex items-center justify-between">
                    <div>
                      <h3 className="text-xl font-black text-white font-fantasy mb-1">
                        2-Player Joint Citadel Co-op
                      </h3>
                      <p className="text-xs text-slate-300 leading-relaxed">
                        Join forces on a dual-lane map! Both commanders place towers from their own collections, combine tactical formations, and defend a shared Castle Life pool against ultra-dense nightmare waves.
                      </p>
                    </div>
                    <span className="text-4xl">🛡️</span>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                    <div className="bg-slate-950/80 p-3.5 rounded-xl border border-slate-800">
                      <span className="text-[10px] text-blue-400 font-bold uppercase block">Shared Lives</span>
                      <span className="text-base font-black text-white">150 Castle HP</span>
                    </div>
                    <div className="bg-slate-950/80 p-3.5 rounded-xl border border-slate-800">
                      <span className="text-[10px] text-amber-400 font-bold uppercase block">Starting Gold</span>
                      <span className="text-base font-black text-white">850 Gold Each</span>
                    </div>
                    <div className="bg-slate-950/80 p-3.5 rounded-xl border border-slate-800">
                      <span className="text-[10px] text-purple-400 font-bold uppercase block">Wave Scaler</span>
                      <span className="text-base font-black text-white">Endless Scaling</span>
                    </div>
                  </div>

                  <button
                    onClick={() => {
                      sound.playWaveHorn();
                      onClose();
                      onStartCoop('kingdom_fields');
                    }}
                    className="w-full py-3.5 rounded-xl bg-gradient-to-r from-blue-600 via-indigo-600 to-blue-500 hover:from-blue-500 hover:to-indigo-500 text-white font-black text-sm shadow-[0_0_25px_rgba(37,99,235,0.5)] flex items-center justify-center gap-2 transform transition-transform active:scale-95 cursor-pointer"
                  >
                    <Play className="w-4 h-4 fill-white" />
                    <span>LAUNCH CO-OP CITADEL DEFENSE</span>
                  </button>
                </div>
              )}

              {activeTab === 'rooms' && (
                <div className="space-y-3">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-xs font-bold text-slate-400 uppercase">
                      Active Multiplayer Lobbies ({mockRooms.length})
                    </span>
                    <button
                      onClick={() => sound.playCoin()}
                      className="text-xs text-amber-400 hover:underline font-bold"
                    >
                      Refresh List
                    </button>
                  </div>

                  <div className="space-y-2">
                    {mockRooms.map((rm) => (
                      <div
                        key={rm.id}
                        className="p-3.5 rounded-xl bg-slate-950 border border-slate-800 hover:border-slate-700 flex items-center justify-between transition-colors"
                      >
                        <div className="flex items-center gap-3">
                          <div className="w-9 h-9 rounded-lg bg-slate-800 border border-slate-700 flex items-center justify-center text-sm font-bold text-slate-300">
                            {rm.mode.includes('1v1') ? '⚔️' : '🛡️'}
                          </div>
                          <div>
                            <div className="flex items-center gap-2">
                              <span className="font-extrabold text-sm text-white">{rm.host}'s Room</span>
                              <span className="text-[10px] px-2 py-0.2 rounded bg-slate-800 text-slate-400 font-semibold">
                                {rm.id}
                              </span>
                            </div>
                            <span className="text-[11px] text-slate-400 block mt-0.5">
                              {rm.mode} &bull; {rm.map} &bull; Ping: <span className="text-emerald-400">{rm.ping}</span>
                            </span>
                          </div>
                        </div>

                        <button
                          onClick={() => {
                            sound.playWaveHorn();
                            onClose();
                            if (rm.mode.includes('1v1')) {
                              onStartPvP(true);
                            } else {
                              onStartCoop('kingdom_fields');
                            }
                          }}
                          className="px-4 py-1.5 rounded-lg bg-amber-500 hover:bg-amber-400 text-slate-950 text-xs font-black shadow transition-colors cursor-pointer"
                        >
                          Join Match
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
