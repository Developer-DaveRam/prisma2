/*
  Warnings:

  - Added the required column `actor_image` to the `actor_data` table without a default value. This is not possible if the table is not empty.

*/
-- AlterTable
ALTER TABLE `actor_data` ADD COLUMN `actor_image` VARCHAR(50) NOT NULL;
