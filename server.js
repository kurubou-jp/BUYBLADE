const path = require('path');
const http = require('http');
const express = require('express');
const { WebSocketServer } = require('ws');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.static(path.join(__dirname)));

const server = http.createServer(app);
const wss = new WebSocketServer({ server });

const rooms = new Map();

function createRoomCode() {
  let code = '';
  do {
    code = String(Math.floor(100000 + Math.random() * 900000));
  } while (rooms.has(code));
  return code;
}

function sendJson(ws, payload) {
  if (ws && ws.readyState === 1) {
    ws.send(JSON.stringify(payload));
  }
}

wss.on('connection', (ws) => {
  ws.roomCode = null;
  ws.role = null;

  ws.on('message', (raw) => {
    let msg;
    try {
      msg = JSON.parse(raw.toString());
    } catch (e) {
      return;
    }

    if (msg.type === 'create_room') {
      const code = createRoomCode();
      rooms.set(code, { host: ws, guest: null });
      ws.roomCode = code;
      ws.role = 'host';
      sendJson(ws, { type: 'room_created', roomCode: code, role: 'host' });
      return;
    }

    if (msg.type === 'join_room') {
      const code = String(msg.roomCode || '').trim();
      const room = rooms.get(code);
      if (!room) {
        sendJson(ws, { type: 'error', message: 'そのルームコードの部屋は見つからへんかったで！' });
        return;
      }
      if (room.guest) {
        sendJson(ws, { type: 'error', message: 'その部屋はもう満員やで！' });
        return;
      }
      room.guest = ws;
      ws.roomCode = code;
      ws.role = 'guest';
      sendJson(ws, { type: 'room_joined', roomCode: code, role: 'guest' });
      sendJson(room.host, { type: 'opponent_joined', playerName: msg.playerName || 'ゲスト' });
      sendJson(room.guest, { type: 'opponent_joined', playerName: 'ホスト' });
      return;
    }

    const code = ws.roomCode;
    const room = code ? rooms.get(code) : null;
    if (!room) return;

    const target = ws.role === 'host' ? room.guest : room.host;
    sendJson(target, { ...msg, from: ws.role });
  });

  ws.on('close', () => {
    const code = ws.roomCode;
    const room = code ? rooms.get(code) : null;
    if (!room) return;

    const other = ws.role === 'host' ? room.guest : room.host;
    sendJson(other, { type: 'opponent_left' });

    if (ws.role === 'host') {
      rooms.delete(code);
    } else {
      room.guest = null;
    }
  });
});

server.listen(PORT, () => {
  console.log(`BUYBLADE server listening on port ${PORT}`);
});
