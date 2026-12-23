import React from 'react';
import { useGame } from '../../context/GameContext';
import { Trophy, Shield, Swords, Medal } from 'lucide-react';

interface PvPLeaderboardModalProps {
  onClose: () => void;
}

export const PvPLeaderboardModal: React.FC<PvPLeaderboardModalProps> = ({ onClose }) => {
  const { profile } = useGame();

  const mockLeaderboard = [
    { rank: 1, name: 'SirGalahad_99', mmr: 2840, league: 'Grandmaster', icon: '👑', winRate: '78%' },
    { rank: 2, name: 'MorganaHex', mmr: 2690, league: 'Grandmaster', icon: '🔮', winRate: '74%' },
    { rank: 3, name: 'VanguardKing', mmr: 2510, league: 'Grandmaster', icon: '🛡️', winRate: '71%' },
    { rank: 4, name: 'ElvenMarksman', mmr: 2320, league: 'Diamond', icon: '🏹', winRate: '68%' },
    { rank: 5, name: 'ShadowAssassin', mmr: 2150, league: 'Diamond', icon: '🥷', winRate: '65%' },
    { rank: 6, name: 'PyroCleric', mmr: 1980, league: 'Platinum', icon: '🔥', winRate: '62%' },
  ];

  return (
    <div className="fixed inset-0 z-50 bg-black/85 backdrop-blur-md flex items-center justify-center p-3 md:p-6 select-none">
      <div className="w-full max-w-3xl h-[80vh] bg-slate-900 border-2 border-cyan-700/60 rounded-2xl shadow-2xl flex flex-col overflow-hidden">
        {/* Header */}
        <div className="bg-slate-950 px-6 py-4 border-b border-slate-800 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Trophy className="w-6 h-6 text-cyan-400" />
            <div>
              <h2 className="text-xl font-black text-cyan-300 font-fantasy tracking-wider">
                SIEGE DUEL LEADERBOARDS & RANK
              </h2>
              <span className="text-xs text-slate-400">Competitive seasonal rankings & Honor</span>
            </div>
          </div>
          <button onClick={onClose} className="text-slate-400 hover:text-white text-2xl font-bold">
            ✕
          </button>
        </div>

        {/* Content */}
        <div className="flex-1 p-6 overflow-y-auto flex flex-col gap-6">
          {/* User Rank Card */}
          <div className="bg-gradient-to-r from-cyan-950/60 to-slate-900 p-4 rounded-xl border border-cyan-800 flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="w-16 h-16 rounded-xl bg-cyan-900/40 border-2 border-cyan-400 flex items-center justify-center text-3xl shadow">
                🏆
              </div>
              <div>
                <span className="text-xs uppercase font-extrabold text-cyan-400">Current Competitive Standing</span>
                <h3 className="text-xl font-black text-slate-100 font-fantasy">
                  {profile.pvpRank} Tier ({profile.pvpMMR} MMR)
                </h3>
                <div className="flex items-center gap-3 text-xs text-slate-300 mt-1">
                  <span>⚔️ Matches: {profile.stats.matchesPlayed}</span>
                  <span>🏆 Victories: {profile.stats.pvpVictories}</span>
                  <span>🎖️ Honor: {profile.currencies.honor}</span>
                </div>
              </div>
            </div>
          </div>

          {/* Leaderboard Table */}
          <div className="bg-slate-950 rounded-xl border border-slate-800 overflow-hidden shadow">
            <div className="grid grid-cols-12 bg-slate-900/80 px-4 py-2.5 text-xs font-bold text-slate-400 uppercase tracking-wider border-b border-slate-800">
              <span className="col-span-1">#</span>
              <span className="col-span-5">Commander</span>
              <span className="col-span-3">League</span>
              <span className="col-span-3 text-right">Rating</span>
            </div>

            <div className="divide-y divide-slate-800/60">
              {mockLeaderboard.map((player) => (
                <div key={player.rank} className="grid grid-cols-12 px-4 py-3 items-center text-xs font-semibold">
                  <span className="col-span-1 font-bold text-amber-400">
                    {player.rank === 1 ? '🥇' : player.rank === 2 ? '🥈' : player.rank === 3 ? '🥉' : player.rank}
                  </span>
                  <div className="col-span-5 flex items-center gap-2">
                    <span className="text-base">{player.icon}</span>
                    <span className="text-slate-100 font-bold">{player.name}</span>
                  </div>
                  <span className="col-span-3 text-cyan-300 font-bold">{player.league}</span>
                  <span className="col-span-3 text-right font-black text-amber-300">{player.mmr} MMR</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
