/*
  Warnings:

  - You are about to drop the column `cast_data_id` on the `movie` table. All the data in the column will be lost.
  - You are about to drop the column `crew_id` on the `movie` table. All the data in the column will be lost.
  - You are about to drop the column `gener_id` on the `movie` table. All the data in the column will be lost.
  - You are about to drop the column `language_id` on the `movie` table. All the data in the column will be lost.
  - You are about to drop the column `streaming_id` on the `movie` table. All the data in the column will be lost.

*/
-- AlterTable
ALTER TABLE `movie` DROP COLUMN `cast_data_id`,
    DROP COLUMN `crew_id`,
    DROP COLUMN `gener_id`,
    DROP COLUMN `language_id`,
    DROP COLUMN `streaming_id`;

-- CreateTable
CREATE TABLE `_MovieCast` (
    `A` INTEGER NOT NULL,
    `B` INTEGER NOT NULL,

    UNIQUE INDEX `_MovieCast_AB_unique`(`A`, `B`),
    INDEX `_MovieCast_B_index`(`B`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `_MovieCrew` (
    `A` INTEGER NOT NULL,
    `B` INTEGER NOT NULL,

    UNIQUE INDEX `_MovieCrew_AB_unique`(`A`, `B`),
    INDEX `_MovieCrew_B_index`(`B`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `_MovieGener` (
    `A` INTEGER NOT NULL,
    `B` INTEGER NOT NULL,

    UNIQUE INDEX `_MovieGener_AB_unique`(`A`, `B`),
    INDEX `_MovieGener_B_index`(`B`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `_MovieLanguage` (
    `A` INTEGER NOT NULL,
    `B` INTEGER NOT NULL,

    UNIQUE INDEX `_MovieLanguage_AB_unique`(`A`, `B`),
    INDEX `_MovieLanguage_B_index`(`B`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `_MovieStreaming` (
    `A` INTEGER NOT NULL,
    `B` INTEGER NOT NULL,

    UNIQUE INDEX `_MovieStreaming_AB_unique`(`A`, `B`),
    INDEX `_MovieStreaming_B_index`(`B`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- AddForeignKey
ALTER TABLE `_MovieCast` ADD CONSTRAINT `_MovieCast_A_fkey` FOREIGN KEY (`A`) REFERENCES `cast_data`(`id`) ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `_MovieCast` ADD CONSTRAINT `_MovieCast_B_fkey` FOREIGN KEY (`B`) REFERENCES `movie`(`id`) ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `_MovieCrew` ADD CONSTRAINT `_MovieCrew_A_fkey` FOREIGN KEY (`A`) REFERENCES `crew_data`(`id`) ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `_MovieCrew` ADD CONSTRAINT `_MovieCrew_B_fkey` FOREIGN KEY (`B`) REFERENCES `movie`(`id`) ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `_MovieGener` ADD CONSTRAINT `_MovieGener_A_fkey` FOREIGN KEY (`A`) REFERENCES `gener`(`id`) ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `_MovieGener` ADD CONSTRAINT `_MovieGener_B_fkey` FOREIGN KEY (`B`) REFERENCES `movie`(`id`) ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `_MovieLanguage` ADD CONSTRAINT `_MovieLanguage_A_fkey` FOREIGN KEY (`A`) REFERENCES `language`(`id`) ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `_MovieLanguage` ADD CONSTRAINT `_MovieLanguage_B_fkey` FOREIGN KEY (`B`) REFERENCES `movie`(`id`) ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `_MovieStreaming` ADD CONSTRAINT `_MovieStreaming_A_fkey` FOREIGN KEY (`A`) REFERENCES `movie`(`id`) ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `_MovieStreaming` ADD CONSTRAINT `_MovieStreaming_B_fkey` FOREIGN KEY (`B`) REFERENCES `streaming`(`id`) ON DELETE CASCADE ON UPDATE CASCADE;
