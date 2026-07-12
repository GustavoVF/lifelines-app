-- Create extension for UUID generation if missing
CREATE EXTENSION IF NOT EXISTS "pgcrypto";

CREATE TABLE "AnonymousPlayer" (
    "id" UUID NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,
    "lastSeenAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "AnonymousPlayer_pkey" PRIMARY KEY ("id")
);

CREATE TABLE "DayState" (
    "id" UUID NOT NULL DEFAULT gen_random_uuid(),
    "anonymousPlayerId" UUID NOT NULL,
    "gameDate" DATE NOT NULL,
    "attemptsUsed" INTEGER NOT NULL DEFAULT 0,
    "isComplete" BOOLEAN NOT NULL DEFAULT false,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "DayState_pkey" PRIMARY KEY ("id")
);

CREATE UNIQUE INDEX "DayState_anonymousPlayerId_gameDate_key"
ON "DayState"("anonymousPlayerId", "gameDate");

ALTER TABLE "DayState"
ADD CONSTRAINT "DayState_anonymousPlayerId_fkey"
FOREIGN KEY ("anonymousPlayerId") REFERENCES "AnonymousPlayer"("id")
ON DELETE CASCADE ON UPDATE CASCADE;
