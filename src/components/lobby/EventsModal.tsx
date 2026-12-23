import React from 'react';
import { GAME_EVENTS, GameEvent } from '../../data/events';
import { Sparkles, Flame, ShieldAlert, Award, ArrowRight, X } from 'lucide-react';
import { sound } from '../../audio/SoundEngine';

interface EventsModalProps {
  onClose: () => void;
  onSelectEvent: (event: GameEvent) => void;
}

export const EventsModal: React.FC<EventsModalProps> = ({ onClose, onSelectEvent }) => {
  return (
    <div className="fixed inset-0 z-50 bg-black/85 backdrop-blur-md flex items-center justify-center p-3 md:p-6 select-none animate-fadeIn">
      <div className="w-full max-w-5xl h-[85vh] bg-slate-900 border-2 border-amber-500/70 rounded-2xl shadow-2xl flex flex-col overflow-hidden">
        {/* Header */}
        <div className="bg-slate-950 px-6 py-4 border-b border-slate-800 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-amber-500/20 border border-amber-500/50 flex items-center justify-center text-2xl">
              🔥
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h2 className="text-xl font-black text-amber-300 font-fantasy tracking-wider">
                  LIMITED-TIME SPECIAL EVENTS
                </h2>
                <span className="text-[10px] font-black uppercase px-2 py-0.5 rounded-full bg-red-600/80 text-white animate-pulse">
                  SEASON 1 LIVE
                </span>
              </div>
              <p className="text-xs text-slate-400">
                Engage in high-stakes battlefield trials with extreme modifiers to earn exclusive currencies and summon scrolls.
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="text-slate-400 hover:text-white text-2xl font-bold cursor-pointer"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        {/* Events Grid */}
        <div className="flex-1 p-6 overflow-y-auto grid grid-cols-1 md:grid-cols-2 gap-4">
          {GAME_EVENTS.map((event) => (
            <div
              key={event.id}
              className={`rounded-2xl border border-slate-700/80 bg-gradient-to-br ${event.gradient} p-5 flex flex-col justify-between shadow-xl relative overflow-hidden group hover:border-amber-400 transition-all`}
            >
              {/* Event Badge */}
              <div className="flex items-center justify-between mb-3">
                <span className="text-[10px] font-black tracking-widest uppercase bg-amber-500/20 text-amber-300 border border-amber-500/40 px-2.5 py-1 rounded-full">
                  {event.badge}
                </span>
                <span className="text-xs font-bold text-slate-300 uppercase bg-slate-950/60 px-2.5 py-1 rounded-lg border border-slate-800">
                  {event.wavesCount} Waves • {event.difficulty.toUpperCase()}
                </span>
              </div>

              {/* Title & Description */}
              <div className="mb-4">
                <div className="flex items-center gap-2 mb-1">
                  <span className="text-3xl">{event.icon}</span>
                  <div>
                    <h3 className="text-lg font-black text-white font-fantasy leading-tight group-hover:text-amber-300 transition-colors">
                      {event.title}
                    </h3>
                    <span className="text-xs text-amber-400 font-bold">{event.subtitle}</span>
                  </div>
                </div>
                <p className="text-xs text-slate-300 mt-2 leading-relaxed">
                  {event.description}
                </p>
              </div>

              {/* Modifiers */}
              <div className="bg-slate-950/70 border border-slate-800/80 rounded-xl p-3 mb-4">
                <span className="text-[10px] font-bold text-amber-400 uppercase tracking-wider block mb-1.5 flex items-center gap-1.5">
                  <ShieldAlert className="w-3.5 h-3.5 text-amber-400" />
                  Tactical Modifiers Active
                </span>
                <ul className="space-y-1">
                  {event.modifiers.map((mod, idx) => (
                    <li key={idx} className="text-[11px] text-slate-200 flex items-center gap-1.5">
                      <span className="w-1.5 h-1.5 rounded-full bg-amber-400 flex-shrink-0" />
                      <span>{mod}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Rewards & Deploy Button */}
              <div className="flex items-center justify-between pt-3 border-t border-slate-800/80 mt-auto">
                <div className="flex flex-col">
                  <span className="text-[10px] font-bold text-slate-400 uppercase">Clear Bounty</span>
                  <div className="flex items-center gap-2 mt-0.5">
                    <span className="text-xs font-black text-amber-300">🪙 {event.rewards.silver}</span>
                    <span className="text-xs font-black text-purple-300">💎 {event.rewards.gems}</span>
                    <span className="text-xs font-black text-blue-300">📜 x{event.rewards.scrolls}</span>
                  </div>
                </div>

                <button
                  onClick={() => {
                    sound.playCoin();
                    onSelectEvent(event);
                  }}
                  className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 hover:to-amber-500 text-slate-950 font-black text-xs shadow-lg flex items-center gap-2 transition-transform active:scale-95 cursor-pointer"
                >
                  <span>DEPLOY FORCES</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
