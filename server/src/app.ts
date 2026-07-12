import cookieParser from "cookie-parser";
import express, { type NextFunction, type Request, type Response } from "express";
import { env } from "./config/env";
import { anonymousIdMiddleware } from "./middleware/anonymous-id";
import { noStoreMiddleware } from "./middleware/no-store";
import { foundationRouter } from "./routes/foundation";
import { healthRouter } from "./routes/health";

export function createApp(): express.Express {
  const app = express();

  app.disable("x-powered-by");
  app.use(express.json());
  app.use(cookieParser());

  // Allow credentialed requests from the configured portal origin.
  app.use((req, res, next) => {
    res.header("Access-Control-Allow-Origin", env.portalOrigin);
    res.header("Access-Control-Allow-Credentials", "true");
    res.header("Access-Control-Allow-Headers", "Content-Type, Authorization");
    res.header("Access-Control-Allow-Methods", "GET,POST,PUT,PATCH,DELETE,OPTIONS");
    res.vary("Origin");

    if (req.method === "OPTIONS") {
      res.sendStatus(204);
      return;
    }

    next();
  });

  app.use("/api/v1/health", healthRouter);
  app.use("/api/v1/foundation", noStoreMiddleware, anonymousIdMiddleware, foundationRouter);

  app.use((_req, res) => {
    res.status(404).json({ error: "Not found" });
  });

  app.use((error: unknown, _req: Request, res: Response, _next: NextFunction) => {
    console.error(error);
    res.status(500).json({ error: "Internal server error" });
  });

  return app;
}
