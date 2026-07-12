import { randomUUID } from "node:crypto";
import type { NextFunction, Request, Response } from "express";
import { prisma } from "../db/prisma";
import { env } from "../config/env";

declare global {
  namespace Express {
    interface Request {
      anonymousId?: string;
    }
  }
}

const UUID_REGEX =
  /^[0-9a-f]{8}-[0-9a-f]{4}-[1-5][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;

export async function anonymousIdMiddleware(
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> {
  const incomingCookie = req.cookies[env.anonymousCookieName];
  const hasValidCookie = typeof incomingCookie === "string" && UUID_REGEX.test(incomingCookie);

  const anonymousId = hasValidCookie ? incomingCookie : randomUUID();

  if (!hasValidCookie) {
    res.cookie(env.anonymousCookieName, anonymousId, {
      httpOnly: true,
      sameSite: "lax",
      secure: env.isProduction,
      maxAge: env.anonymousCookieMaxAgeMs
    });
  }

  req.anonymousId = anonymousId;

  try {
    await prisma.anonymousPlayer.upsert({
      where: { id: anonymousId },
      update: { lastSeenAt: new Date() },
      create: { id: anonymousId, lastSeenAt: new Date() }
    });
    next();
  } catch (error) {
    next(error);
  }
}
