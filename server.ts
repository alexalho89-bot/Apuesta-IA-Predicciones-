import express from "express";
import { createServer } from "http";
import { Server } from "socket.io";
import { createServer as createViteServer } from "vite";
import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

async function startServer() {
  const app = express();
  const httpServer = createServer(app);
  const io = new Server(httpServer, {
    cors: {
      origin: "*",
    },
  });

  const PORT = 3000;

  // Mock data state for simulation
  let liveScore = { home: 88, away: 82 };
  const matchId = 'nba-1';

  // Simulation loop
  setInterval(() => {
    const eventType = Math.random() > 0.5 ? 'BASKET' : 'COMMENTARY';
    const team = Math.random() > 0.5 ? 'home' : 'away';
    
    if (eventType === 'BASKET') {
      const points = Math.random() > 0.7 ? 3 : 2;
      liveScore[team] += points;
      
      const event = {
        id: Math.random().toString(36).substr(2, 9),
        matchId,
        time: '4to Cuarto',
        type: 'BASKET',
        description: `${team === 'home' ? 'Lakers' : 'Warriors'} anotan un ${points}-puntos!`,
        teamId: team === 'home' ? 'lal' : 'gsw',
        score: { ...liveScore }
      };

      io.emit('match_update', {
        matchId,
        score: { ...liveScore },
        event
      });

      // Also emit a notification event
      io.emit('notification', {
        id: Math.random().toString(36).substr(2, 9),
        matchId,
        title: 'Actualización de Marcador',
        message: `${team === 'home' ? 'Lakers' : 'Warriors'} han anotado! Nuevo marcador: ${liveScore.home} - ${liveScore.away}`,
        timestamp: new Date().toISOString(),
        type: 'SCORE'
      });
    } else {
      const event = {
        id: Math.random().toString(36).substr(2, 9),
        matchId,
        time: '4to Cuarto',
        type: 'COMMENTARY',
        description: "¡Gran jugada defensiva del equipo local!",
        score: { ...liveScore }
      };
      io.emit('match_update', {
        matchId,
        score: { ...liveScore },
        event
      });
    }
  }, 10000);

  // API routes
  app.get("/api/health", (req, res) => {
    res.json({ status: "ok" });
  });

  // Vite middleware for development
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  httpServer.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
