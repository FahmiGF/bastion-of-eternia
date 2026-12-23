import { WebSocketServer, WebSocket } from 'ws';
import http from 'http';
import crypto from 'crypto';

const PORT = process.env.PORT || 3002;

// In-Memory Sentinel Audit Log & Active Player Sessions
const sentinelLogs = [];
const activeSessions = new Map();

function recordSentinelLog(eventType, riskLevel, details, source) {
  const entry = {
    id: `log_${Date.now()}_${Math.random().toString(36).substring(2, 6)}`,
    timestamp: Date.now(),
    eventType,
    riskLevel,
    details,
    source,
    status: riskLevel === 'critical' || riskLevel === 'high' ? 'flagged' : 'verified'
  };
  sentinelLogs.unshift(entry);
  if (sentinelLogs.length > 200) sentinelLogs.pop();
  return entry;
}

const server = http.createServer((req, res) => {
  // Set CORS headers
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET, POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type, Authorization');

  if (req.method === 'OPTIONS') {
    res.writeHead(204);
    res.end();
    return;
  }

  // Health endpoint
  if (req.url === '/health') {
    res.writeHead(200, { 'Content-Type': 'application/json' });
    res.end(JSON.stringify({ status: 'ok', game: 'Bastion of Eternia', time: new Date().toISOString() }));
    return;
  }

  // Sentinel Status endpoint
  if (req.url === '/api/sentinel/status') {
    res.writeHead(200, { 'Content-Type': 'application/json' });
    res.end(
      JSON.stringify({
        sentinelActive: true,
        version: '2.0.0',
        activeSessions: activeSessions.size,
        totalAuditLogs: sentinelLogs.length,
        timestamp: Date.now()
      })
    );
    return;
  }

  // Sentinel Logs endpoint
  if (req.url === '/api/sentinel/logs') {
    res.writeHead(200, { 'Content-Type': 'application/json' });
    res.end(JSON.stringify(sentinelLogs.slice(0, 50)));
    return;
  }

  // Sentinel Match Result Validation endpoint
  if (req.url === '/api/sentinel/validate-match' && req.method === 'POST') {
    let body = '';
    req.on('data', (chunk) => (body += chunk));
    req.on('end', () => {
      try {
        const data = JSON.parse(body || '{}');
        const { durationSeconds, totalWavesCleared, kills, claimedSilver, playerId } = data;

        // Anti-cheat verification checks:
        // 1. Impossible speed check: Cleared 20+ waves in under 10 seconds
        if (totalWavesCleared >= 20 && durationSeconds < 10) {
          recordSentinelLog(
            'combat_anomaly',
            'critical',
            `Impossible wave clear speed: ${totalWavesCleared} waves in ${durationSeconds}s by ${playerId || 'Unknown'}`,
            'MATCH_VALIDATOR'
          );
          res.writeHead(400, { 'Content-Type': 'application/json' });
          res.end(JSON.stringify({ valid: false, riskLevel: 'critical', reason: 'Combat speed anomaly detected' }));
          return;
        }

        // 2. Currency anomaly check: Awarding > 25,000 Silver in a single match
        if (claimedSilver && claimedSilver > 25000) {
          recordSentinelLog(
            'currency_anomaly',
            'high',
            `Excessive match reward requested: ${claimedSilver} Silver by ${playerId || 'Unknown'}`,
            'CURRENCY_SHIELD'
          );
          res.writeHead(400, { 'Content-Type': 'application/json' });
          res.end(JSON.stringify({ valid: false, riskLevel: 'high', reason: 'Abnormal reward claim rejected' }));
          return;
        }

        // Clean match submission
        recordSentinelLog(
          'combat_anomaly',
          'no_penalty',
          `Match verified successfully: ${totalWavesCleared} waves, ${kills} kills, ${claimedSilver || 0} Silver`,
          'MATCH_VALIDATOR'
        );

        res.writeHead(200, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify({ valid: true, riskLevel: 'no_penalty', verifiedAt: Date.now() }));
      } catch (err) {
        res.writeHead(400, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify({ valid: false, error: 'Invalid payload' }));
      }
    });
    return;
  }

  res.writeHead(200, { 'Content-Type': 'text/plain' });
  res.end('Bastion of Eternia Sentinel & Realtime Game Server is running.');
});

const wss = new WebSocketServer({ server });

const rooms = new Map(); // roomId -> { id, mode, players: Map<string, PlayerSession>, wave: number }

function broadcastToRoom(roomId, message, senderWs = null) {
  const room = rooms.get(roomId);
  if (!room) return;
  const payload = JSON.stringify(message);
  for (const [, player] of room.players) {
    if (player.ws !== senderWs && player.ws.readyState === WebSocket.OPEN) {
      player.ws.send(payload);
    }
  }
}

wss.on('connection', (ws) => {
  let playerId = `p_${Math.random().toString(36).substring(2, 9)}`;
  let currentRoomId = null;

  activeSessions.set(playerId, { ws, connectedAt: Date.now() });
  console.log(`[CONNECT] Player connected: ${playerId} (Active Sessions: ${activeSessions.size})`);

  ws.send(JSON.stringify({ type: 'WELCOME', playerId, sentinelStatus: 'protected' }));

  ws.on('message', (data) => {
    try {
      const msg = JSON.parse(data.toString());

      // 1. CREATE OR JOIN ROOM
      if (msg.type === 'JOIN_MATCHMAKING') {
        const mode = msg.mode || 'pvp';
        let targetRoom = null;
        for (const [, r] of rooms) {
          if (r.mode === mode && r.players.size < 2) {
            targetRoom = r;
            break;
          }
        }

        if (!targetRoom) {
          const newRoomId = `room_${Math.random().toString(36).substring(2, 7)}`;
          targetRoom = {
            id: newRoomId,
            mode,
            players: new Map(),
            wave: 1
          };
          rooms.set(newRoomId, targetRoom);
        }

        currentRoomId = targetRoom.id;
        targetRoom.players.set(playerId, {
          ws,
          id: playerId,
          name: msg.playerName || 'Commander',
          roomId: targetRoom.id,
          lives: 100,
          gold: 500,
          income: 250
        });

        ws.send(
          JSON.stringify({
            type: 'ROOM_JOINED',
            roomId: targetRoom.id,
            playerCount: targetRoom.players.size,
            isHost: targetRoom.players.size === 1
          })
        );

        if (targetRoom.players.size === 2) {
          broadcastToRoom(targetRoom.id, {
            type: 'MATCH_START',
            roomId: targetRoom.id,
            seed: Math.floor(Math.random() * 100000)
          });
        }
      }

      // 2. DISPATCH RAIDER TO OPPONENT (Siege Duel)
      else if (msg.type === 'SEND_RAIDER') {
        if (currentRoomId) {
          broadcastToRoom(
            currentRoomId,
            {
              type: 'ENEMY_RAIDER_INCOMING',
              enemyId: msg.enemyId,
              count: msg.count,
              senderId: playerId
            },
            ws
          );
        }
      }

      // 3. STATE SYNC (Lives, Gold, Towers)
      else if (msg.type === 'SYNC_STATE') {
        if (currentRoomId) {
          broadcastToRoom(
            currentRoomId,
            {
              type: 'OPPONENT_STATE',
              lives: msg.lives,
              gold: msg.gold,
              towersCount: msg.towersCount
            },
            ws
          );
        }
      }
    } catch (e) {
      console.error('[ERROR] Failed to parse message:', e);
    }
  });

  ws.on('close', () => {
    activeSessions.delete(playerId);
    console.log(`[DISCONNECT] Player disconnected: ${playerId} (Active Sessions: ${activeSessions.size})`);
    if (currentRoomId) {
      const room = rooms.get(currentRoomId);
      if (room) {
        room.players.delete(playerId);
        broadcastToRoom(currentRoomId, { type: 'OPPONENT_DISCONNECTED' });
        if (room.players.size === 0) {
          rooms.delete(currentRoomId);
        }
      }
    }
  });
});

server.listen(PORT, () => {
  console.log(`=======================================================`);
  console.log(`🏰 Bastion of Eternia Realtime & Sentinel Server`);
  console.log(`🛡️ Eternia Sentinel Security Layer v2.0 Active`);
  console.log(`📡 Listening on http://localhost:${PORT}`);
  console.log(`⚔️ Ready for 1v1 Siege Duel, Co-op & Result Validation`);
  console.log(`=======================================================`);
});
