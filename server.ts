import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { initVisitsTracker, getTotalVisits, incrementVisits } from "./server/visitsTracker";
import { getDailyHelsinkiLibraryEvents, HELSINKI_TAPAHTUMAT_SEARCH_URL } from "./server/helsinkiEvents";
import { applyStrictNoIndexHeaders, createBotAndIndexingProtection } from "./server/botProtection";

async function startServer() {
  const app = express();

  // Trust Render's reverse proxy for accurate client IP & HTTPS detection
  app.set("trust proxy", 1);
  app.disable("x-powered-by");

  // Support dynamic PORT in cloud environments like Render while maintaining port 3000 in AI Studio
  const isAIStudio = Boolean(process.env.APPLET_ID || process.env.DEFAULT_APP_PORT);
  const PORT = !isAIStudio && process.env.PORT ? parseInt(process.env.PORT, 10) : 3000;

  // Initialize total visits tracker
  initVisitsTracker();

  // Enforce strict bot blocking, anti-indexing headers, and optional private invite-link gate
  app.use(createBotAndIndexingProtection());

  // Support JSON and URL-encoded body
  app.use(express.json());
  app.use(express.urlencoded({ extended: true }));

  // Ensure robots.txt is accessible from the root domain
  const publicDir = path.join(process.cwd(), "public");
  app.get("/robots.txt", (req, res) => {
    applyStrictNoIndexHeaders(res);
    res.type("text/plain");
    res.sendFile(path.join(publicDir, "robots.txt"));
  });

  // API Health check endpoint (used by Render health checks)
  app.get("/api/health", (req, res) => {
    applyStrictNoIndexHeaders(res);
    res.json({ status: "ok" });
  });

  // Basic visits count endpoints
  app.get("/api/visits", (req, res) => {
    const totalVisits = getTotalVisits();
    res.json({ totalVisits, visits: totalVisits });
  });

  app.post("/api/visits", (req, res) => {
    const totalVisits = incrementVisits();
    res.json({ totalVisits, visits: totalVisits });
  });

  // Daily-updated Helsinki Library Events endpoint (powered by City of Helsinki LinkedEvents API)
  app.get("/api/helsinki-events", async (req, res) => {
    try {
      const forceRefresh = req.query.refresh === "1";
      const payload = await getDailyHelsinkiLibraryEvents(forceRefresh);
      applyStrictNoIndexHeaders(res);
      res.json(payload);
    } catch (error) {
      res.status(502).json({
        error: "Unable to load Helsinki library events right now.",
        sourceUrl: HELSINKI_TAPAHTUMAT_SEARCH_URL,
      });
    }
  });

  // Serve static assets from public directory (favicons, icons, webmanifest)
  app.use(
    express.static(publicDir, {
      setHeaders: (res) => applyStrictNoIndexHeaders(res),
    })
  );

  // Vite middleware for development
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    // Production static serving of Vite output dist folder
    const distPath = path.join(process.cwd(), "dist");
    app.use(
      express.static(distPath, {
        setHeaders: (res) => applyStrictNoIndexHeaders(res),
      })
    );
    app.get("*", (req, res) => {
      applyStrictNoIndexHeaders(res);
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
