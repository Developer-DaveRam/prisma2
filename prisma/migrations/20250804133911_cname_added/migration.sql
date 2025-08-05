/*
  Warnings:

  - Added the required column `charector_name` to the `cast_data` table without a default value. This is not possible if the table is not empty.

*/
-- AlterTable
ALTER TABLE `cast_data` ADD COLUMN `charector_name` VARCHAR(191) NOT NULL;
