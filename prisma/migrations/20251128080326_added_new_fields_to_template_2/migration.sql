/*
  Warnings:

  - You are about to drop the column `countries` on the `Template` table. All the data in the column will be lost.
  - You are about to drop the column `languageLabel` on the `Template` table. All the data in the column will be lost.

*/
-- RedefineTables
PRAGMA defer_foreign_keys=ON;
PRAGMA foreign_keys=OFF;
CREATE TABLE "new_Template" (
    "id" INTEGER NOT NULL PRIMARY KEY AUTOINCREMENT,
    "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "title" TEXT NOT NULL,
    "description" TEXT NOT NULL,
    "metaTitle" TEXT NOT NULL,
    "metaDescription" TEXT NOT NULL,
    "slug" TEXT NOT NULL,
    "publicationDate" DATETIME NOT NULL,
    "serviceSectorId" INTEGER NOT NULL,
    "language" TEXT NOT NULL DEFAULT '',
    "location" TEXT NOT NULL DEFAULT '',
    CONSTRAINT "Template_serviceSectorId_fkey" FOREIGN KEY ("serviceSectorId") REFERENCES "ServiceSector" ("id") ON DELETE RESTRICT ON UPDATE CASCADE
);
INSERT INTO "new_Template" ("createdAt", "description", "id", "metaDescription", "metaTitle", "publicationDate", "serviceSectorId", "slug", "title") SELECT "createdAt", "description", "id", "metaDescription", "metaTitle", "publicationDate", "serviceSectorId", "slug", "title" FROM "Template";
DROP TABLE "Template";
ALTER TABLE "new_Template" RENAME TO "Template";
CREATE UNIQUE INDEX "Template_slug_key" ON "Template"("slug");
PRAGMA foreign_keys=ON;
PRAGMA defer_foreign_keys=OFF;
