import express, { type Request, Response, NextFunction } from "express";
import { registerRoutes } from "./routes";
import { setupVite, serveStatic, log } from "./vite";

const app = express();
app.use(express.json());
app.use(express.urlencoded({ extended: false }));

// Sensitive paths that should not have response data logged
const SENSITIVE_PATHS = [
  '/api/login',
  '/api/register',
  '/api/user'
];

// Helper function to sanitize log data
function sanitizeLogData(data: any, path: string): any {
  if (!data || typeof data !== 'object') return data;
  
  // For sensitive auth paths, only log non-sensitive fields
  if (SENSITIVE_PATHS.some(sensitivePath => path.startsWith(sensitivePath))) {
    if (data.id && data.username) {
      return { id: data.id, username: data.username, role: data.role };
    }
  }
  
  // For other responses, remove any password fields
  if (Array.isArray(data)) {
    return data.map(item => {
      if (item && typeof item === 'object' && 'password' in item) {
        const { password, ...sanitized } = item;
        return sanitized;
      }
      return item;
    });
  }
  
  if ('password' in data) {
    const { password, ...sanitized } = data;
    return sanitized;
  }
  
  return data;
}

app.use((req, res, next) => {
  const start = Date.now();
  const path = req.path;
  let capturedJsonResponse: Record<string, any> | undefined = undefined;

  const originalResJson = res.json;
  res.json = function (bodyJson, ...args) {
    capturedJsonResponse = bodyJson;
    return originalResJson.apply(res, [bodyJson, ...args]);
  };

  res.on("finish", () => {
    const duration = Date.now() - start;
    if (path.startsWith("/api")) {
      let logLine = `${req.method} ${path} ${res.statusCode} in ${duration}ms`;
      if (capturedJsonResponse) {
        const sanitizedResponse = sanitizeLogData(capturedJsonResponse, path);
        logLine += ` :: ${JSON.stringify(sanitizedResponse)}`;
      }

      if (logLine.length > 80) {
        logLine = logLine.slice(0, 79) + "…";
      }

      log(logLine);
    }
  });

  next();
});

(async () => {
  const server = await registerRoutes(app);

  app.use((err: any, _req: Request, res: Response, _next: NextFunction) => {
    const status = err.status || err.statusCode || 500;
    const message = err.message || "Internal Server Error";

    res.status(status).json({ message });
    throw err;
  });

  // importantly only setup vite in development and after
  // setting up all the other routes so the catch-all route
  // doesn't interfere with the other routes
  if (app.get("env") === "development") {
    await setupVite(app, server);
  } else {
    serveStatic(app);
  }

  // ALWAYS serve the app on the port specified in the environment variable PORT
  // Other ports are firewalled. Default to 5000 if not specified.
  // this serves both the API and the client.
  // It is the only port that is not firewalled.
  const port = parseInt(process.env.PORT || '5000', 10);
  server.listen({
    port,
    host: "0.0.0.0",
    reusePort: true,
  }, () => {
    log(`serving on port ${port}`);
  });
})();
