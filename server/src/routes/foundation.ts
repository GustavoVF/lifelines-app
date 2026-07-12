import { Router } from "express";
import { env } from "../config/env";

export const foundationRouter = Router();

foundationRouter.get("/session", (req, res) => {
  res.status(200).json({
    anonymousId: req.anonymousId,
    retentionDays: env.anonymousCookieRetentionDays
  });
});
