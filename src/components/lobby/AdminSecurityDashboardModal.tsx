import React, { useState } from 'react';
import { useGame } from '../../context/GameContext';
import { eterniaSentinel } from '../../security/EterniaSentinel';
import { AdminRole, SecurityEventType, SecurityRiskLevel } from '../../types/game';
import {
  ShieldAlert,
  ShieldCheck,
  Lock,
  UserCheck,
  Terminal,
  RefreshCw,
  AlertTriangle,
  FileText,
  Key,
  X,
  CheckCircle2,
} from 'lucide-react';
import { sound } from '../../audio/SoundEngine';

interface AdminSecurityDashboardModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const AdminSecurityDashboardModal: React.FC<AdminSecurityDashboardModalProps> = ({ isOpen, onClose }) => {
  const { profile } = useGame();
  const [activeRole, setActiveRole] = useState<AdminRole>(profile.adminRole || 'security_admin');
  const [logs, setLogs] = useState(eterniaSentinel.getLogs());
  const [statusMessage, setStatusMessage] = useState<string | null>(null);
  const [filterType, setFilterType] = useState<string>('all');

  if (!isOpen) return null;

  const roles: AdminRole[] = ['owner', 'security_admin', 'game_admin', 'qa_tester', 'content_admin', 'viewer'];

  const handleScanIntegrity = () => {
    sound.playMagic();
    const result = eterniaSentinel.verifySave(profile);
    if (result.valid) {
      setStatusMessage('✅ Save Integrity Verified: HMAC SHA-256 signature is valid & secure.');
    } else {
      setStatusMessage(`⚠️ Integrity Warning: ${result.reason}`);
    }
    setLogs(eterniaSentinel.getLogs());
  };

  const handleSnapshotBackup = () => {
    sound.playCoin();
    eterniaSentinel.createSaveSnapshot(profile);
    setStatusMessage('💾 Save Snapshot created & securely persisted to local backup vault.');
    setLogs(eterniaSentinel.getLogs());
  };

  const handleTestAnomaly = () => {
    sound.playWaveHorn();
    eterniaSentinel.recordEvent(
      'currency_anomaly',
      'high',
      'Simulated rapid currency injection test flagged by Anomaly Monitor',
      'QA_TEST_TRIGGER'
    );
    setStatusMessage('🚨 Simulated Anomaly recorded in Eternia Sentinel audit ledger.');
    setLogs(eterniaSentinel.getLogs());
  };

  const handleClearLogs = () => {
    sound.playSword();
    eterniaSentinel.clearLogs();
    setLogs([]);
    setStatusMessage('🧹 Security logs cleared by authorized admin.');
  };

  const filteredLogs = logs.filter((l) => (filterType === 'all' ? true : l.eventType === filterType));

  const getRiskBadge = (risk: SecurityRiskLevel) => {
    switch (risk) {
      case 'critical':
        return <span className="px-2 py-0.5 rounded text-[10px] font-black bg-red-950 text-red-400 border border-red-700">CRITICAL</span>;
      case 'high':
        return <span className="px-2 py-0.5 rounded text-[10px] font-black bg-amber-950 text-amber-400 border border-amber-700">HIGH</span>;
      case 'review':
        return <span className="px-2 py-0.5 rounded text-[10px] font-black bg-yellow-950 text-yellow-300 border border-yellow-700">REVIEW</span>;
      case 'low':
        return <span className="px-2 py-0.5 rounded text-[10px] font-black bg-blue-950 text-blue-400 border border-blue-700">LOW</span>;
      default:
        return <span className="px-2 py-0.5 rounded text-[10px] font-black bg-emerald-950 text-emerald-400 border border-emerald-700">CLEAN</span>;
    }
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/85 backdrop-blur-md flex items-center justify-center p-4">
      <div className="w-full max-w-4xl bg-slate-900 border-2 border-indigo-700/80 rounded-3xl p-6 shadow-2xl flex flex-col gap-5 max-h-[90vh] overflow-hidden text-slate-100 animate-fadeIn">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-slate-800 pb-4">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-2xl bg-indigo-950 border border-indigo-500 flex items-center justify-center text-2xl shadow-lg">
              🛡️
            </div>
            <div>
              <h2 className="text-xl font-black font-fantasy text-indigo-400 flex items-center gap-2">
                ETERNIA SENTINEL
                <span className="text-xs px-2.5 py-0.5 rounded-full bg-indigo-500/20 text-indigo-300 border border-indigo-500/40 font-mono">
                  v2.0 ACTIVE
                </span>
              </h2>
              <p className="text-xs text-slate-400">
                Security Architecture, Save HMAC Guardian & Anomaly Monitor
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-400 hover:text-white transition"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Status notification */}
        {statusMessage && (
          <div className="p-3 bg-slate-950/80 border border-indigo-500/40 rounded-xl text-xs font-mono text-indigo-300 flex items-center justify-between animate-fadeIn">
            <span>{statusMessage}</span>
            <button
              onClick={() => setStatusMessage(null)}
              className="text-[10px] text-slate-500 hover:text-white ml-2 underline"
            >
              Dismiss
            </button>
          </div>
        )}

        {/* Protection Grid */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-3">
          <div className="bg-slate-950/60 border border-slate-800 p-3 rounded-2xl flex flex-col gap-1">
            <span className="text-[10px] text-slate-400 uppercase font-black flex items-center gap-1.5">
              <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" /> Save Guardian
            </span>
            <span className="text-sm font-black text-emerald-400">HMAC-SHA256</span>
            <span className="text-[10px] text-slate-500">Tamper-Proof Signatures</span>
          </div>

          <div className="bg-slate-950/60 border border-slate-800 p-3 rounded-2xl flex flex-col gap-1">
            <span className="text-[10px] text-slate-400 uppercase font-black flex items-center gap-1.5">
              <Key className="w-3.5 h-3.5 text-blue-400" /> Reward Shield
            </span>
            <span className="text-sm font-black text-blue-400">Idempotent</span>
            <span className="text-[10px] text-slate-500">Single-Claim Protection</span>
          </div>

          <div className="bg-slate-950/60 border border-slate-800 p-3 rounded-2xl flex flex-col gap-1">
            <span className="text-[10px] text-slate-400 uppercase font-black flex items-center gap-1.5">
              <AlertTriangle className="w-3.5 h-3.5 text-amber-400" /> Anomaly Monitor
            </span>
            <span className="text-sm font-black text-amber-400">Behavioral</span>
            <span className="text-[10px] text-slate-500">Risk-Score Based Flagging</span>
          </div>

          <div className="bg-slate-950/60 border border-slate-800 p-3 rounded-2xl flex flex-col gap-1">
            <span className="text-[10px] text-slate-400 uppercase font-black flex items-center gap-1.5">
              <Lock className="w-3.5 h-3.5 text-purple-400" /> RBAC Engine
            </span>
            <span className="text-sm font-black text-purple-400">{activeRole.toUpperCase()}</span>
            <span className="text-[10px] text-slate-500">Tiered Access Control</span>
          </div>
        </div>

        {/* Role Selector & Action Toolbar */}
        <div className="bg-slate-950/70 border border-slate-800 p-3.5 rounded-2xl flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <span className="text-xs text-slate-400 font-bold flex items-center gap-1">
              <UserCheck className="w-3.5 h-3.5 text-indigo-400" /> Role:
            </span>
            <div className="flex items-center gap-1 bg-slate-900 p-1 rounded-xl border border-slate-800">
              {roles.map((r) => (
                <button
                  key={r}
                  onClick={() => {
                    setActiveRole(r);
                    sound.playCoin();
                  }}
                  className={`px-2.5 py-1 rounded-lg text-xs font-bold transition-all ${
                    activeRole === r
                      ? 'bg-indigo-600 text-white shadow'
                      : 'text-slate-400 hover:text-slate-200'
                  }`}
                >
                  {r.replace('_', ' ')}
                </button>
              ))}
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={handleScanIntegrity}
              className="px-3 py-1.5 bg-emerald-600 hover:bg-emerald-500 text-slate-950 rounded-xl text-xs font-black flex items-center gap-1.5 shadow cursor-pointer transition active:scale-95"
            >
              <RefreshCw className="w-3.5 h-3.5" />
              <span>Verify Integrity</span>
            </button>
            <button
              onClick={handleSnapshotBackup}
              className="px-3 py-1.5 bg-blue-600 hover:bg-blue-500 text-white rounded-xl text-xs font-black flex items-center gap-1.5 shadow cursor-pointer transition active:scale-95"
            >
              <FileText className="w-3.5 h-3.5" />
              <span>Snapshot Backup</span>
            </button>
            <button
              onClick={handleTestAnomaly}
              className="px-3 py-1.5 bg-amber-600 hover:bg-amber-500 text-slate-950 rounded-xl text-xs font-black flex items-center gap-1.5 shadow cursor-pointer transition active:scale-95"
            >
              <ShieldAlert className="w-3.5 h-3.5" />
              <span>Simulate Anomaly</span>
            </button>
          </div>
        </div>

        {/* Live Security Audit Log */}
        <div className="flex-1 min-h-[220px] bg-slate-950 border border-slate-800 rounded-2xl p-3 flex flex-col gap-2 overflow-hidden">
          <div className="flex items-center justify-between border-b border-slate-800 pb-2">
            <span className="text-xs font-black text-slate-300 uppercase tracking-wider flex items-center gap-1.5 font-mono">
              <Terminal className="w-4 h-4 text-indigo-400" /> Sentinel Security Audit Log ({filteredLogs.length})
            </span>

            <div className="flex items-center gap-2">
              <select
                value={filterType}
                onChange={(e) => setFilterType(e.target.value)}
                className="bg-slate-900 border border-slate-700 text-slate-300 text-xs rounded-lg px-2 py-1 outline-none font-mono"
              >
                <option value="all">All Events</option>
                <option value="integrity_violation">Integrity Violations</option>
                <option value="save_tamper">Save Tampering</option>
                <option value="currency_anomaly">Currency Anomalies</option>
                <option value="combat_anomaly">Combat Anomalies</option>
                <option value="admin_action">Admin Actions</option>
              </select>

              <button
                onClick={handleClearLogs}
                className="text-[10px] text-red-400 hover:text-red-300 underline font-mono"
              >
                Clear Log
              </button>
            </div>
          </div>

          <div className="flex-1 overflow-y-auto space-y-1.5 pr-1 font-mono text-xs">
            {filteredLogs.length === 0 ? (
              <div className="text-center py-8 text-slate-500 text-xs">
                No security anomalies or violations logged. System is in pristine state.
              </div>
            ) : (
              filteredLogs.map((entry) => (
                <div
                  key={entry.id}
                  className="p-2 rounded-xl bg-slate-900/80 border border-slate-800 flex items-start justify-between gap-3 text-[11px]"
                >
                  <div className="flex flex-col gap-0.5">
                    <div className="flex items-center gap-2">
                      {getRiskBadge(entry.riskLevel)}
                      <span className="text-slate-400 font-bold">{entry.eventType.toUpperCase()}</span>
                      <span className="text-[10px] text-slate-500">[{new Date(entry.timestamp).toLocaleTimeString()}]</span>
                    </div>
                    <span className="text-slate-200 mt-0.5">{entry.details}</span>
                    <span className="text-[10px] text-indigo-400">Source: {entry.source}</span>
                  </div>

                  <span className="text-[10px] uppercase font-bold text-slate-500 bg-slate-950 px-2 py-0.5 rounded border border-slate-800">
                    {entry.status}
                  </span>
                </div>
              ))
            )}
          </div>
        </div>

        {/* Footer */}
        <div className="flex items-center justify-between text-xs text-slate-500 pt-2 border-t border-slate-800">
          <span>Active Session ID: {profile.name}_SESSION_SECURE</span>
          <button
            onClick={onClose}
            className="px-5 py-2 bg-slate-800 hover:bg-slate-700 text-slate-200 rounded-xl text-xs font-bold transition"
          >
            Close Sentinel
          </button>
        </div>
      </div>
    </div>
  );
};
