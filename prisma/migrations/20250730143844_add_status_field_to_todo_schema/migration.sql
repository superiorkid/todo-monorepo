-- CreateEnum
CREATE TYPE "public"."TodoStatus" AS ENUM ('PENDING', 'COMPLETED');

-- AlterTable
ALTER TABLE "public"."todos" ADD COLUMN     "status" "public"."TodoStatus" NOT NULL DEFAULT 'PENDING';
