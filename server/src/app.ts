import cookieParser from "cookie-parser";
import express, { type NextFunction, type Request, type Response } from "express";
import { anonymousIdMiddleware } from "./middleware/anonymous-id";
import { noStoreMiddleware } from "./middleware/no-store";
import { foundationRouter } from "./routes/foundation";
import { healthRouter } from "./routes/health";

export function createApp(): express.Express {
  const app = express();

  app.disable("x-powered-by");
  app.use(express.json());
  app.use(cookieParser());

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
