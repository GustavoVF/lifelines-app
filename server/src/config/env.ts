import dotenv from "dotenv";
import { z } from "zod";

dotenv.config();

const envSchema = z.object({
  NODE_ENV: z.enum(["development", "test", "production"]).default("development"),
  PORT: z.coerce.number().int().positive().default(3000),
  PORTAL_ORIGIN: z.string().url().default("http://localhost:4200"),
  DATABASE_URL: z.string().min(1),
  ANONYMOUS_COOKIE_NAME: z.string().min(1).default("lifelines_aid"),
  ANONYMOUS_COOKIE_RETENTION_DAYS: z.coerce.number().int().positive().default(90)
});

const parsed = envSchema.safeParse(process.env);

if (!parsed.success) {
  console.error("Invalid environment variables", parsed.error.flatten().fieldErrors);
  process.exit(1);
}

const values = parsed.data;

export const env = {
  nodeEnv: values.NODE_ENV,
  isProduction: values.NODE_ENV === "production",
  port: values.PORT,
  portalOrigin: values.PORTAL_ORIGIN,
  databaseUrl: values.DATABASE_URL,
  anonymousCookieName: values.ANONYMOUS_COOKIE_NAME,
  anonymousCookieRetentionDays: values.ANONYMOUS_COOKIE_RETENTION_DAYS,
  anonymousCookieMaxAgeMs: values.ANONYMOUS_COOKIE_RETENTION_DAYS * 24 * 60 * 60 * 1000
};
