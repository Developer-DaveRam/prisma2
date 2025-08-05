/*
  Warnings:

  - You are about to drop the `post` table. If the table is not empty, all the data it contains will be lost.
  - Added the required column `date_of_birth` to the `User` table without a default value. This is not possible if the table is not empty.
  - Added the required column `device_id` to the `User` table without a default value. This is not possible if the table is not empty.
  - Added the required column `device_token` to the `User` table without a default value. This is not possible if the table is not empty.
  - Added the required column `gender` to the `User` table without a default value. This is not possible if the table is not empty.
  - Added the required column `gener_id` to the `User` table without a default value. This is not possible if the table is not empty.
  - Added the required column `language_id` to the `User` table without a default value. This is not possible if the table is not empty.
  - Added the required column `name` to the `User` table without a default value. This is not possible if the table is not empty.
  - Added the required column `notify_type` to the `User` table without a default value. This is not possible if the table is not empty.
  - Added the required column `oauth_provider` to the `User` table without a default value. This is not possible if the table is not empty.
  - Added the required column `otp_expirity` to the `User` table without a default value. This is not possible if the table is not empty.
  - Added the required column `updated_at` to the `User` table without a default value. This is not possible if the table is not empty.

*/
-- DropForeignKey
ALTER TABLE `post` DROP FOREIGN KEY `Post_userId_fkey`;

-- AlterTable
ALTER TABLE `user` ADD COLUMN `avathar` VARCHAR(255) NULL,
    ADD COLUMN `bio` TEXT NULL,
    ADD COLUMN `created_at` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    ADD COLUMN `date_of_birth` DATE NOT NULL,
    ADD COLUMN `device_id` VARCHAR(255) NOT NULL,
    ADD COLUMN `device_token` VARCHAR(255) NOT NULL,
    ADD COLUMN `gender` VARCHAR(255) NOT NULL,
    ADD COLUMN `gener_id` VARCHAR(255) NOT NULL,
    ADD COLUMN `language_id` VARCHAR(255) NOT NULL,
    ADD COLUMN `name` VARCHAR(255) NOT NULL,
    ADD COLUMN `notify_type` VARCHAR(255) NOT NULL,
    ADD COLUMN `oauth_provider` VARCHAR(255) NOT NULL,
    ADD COLUMN `otp` INTEGER NOT NULL DEFAULT 10,
    ADD COLUMN `otp_expirity` DATETIME(3) NOT NULL,
    ADD COLUMN `s_delete` INTEGER NOT NULL DEFAULT 0,
    ADD COLUMN `status` INTEGER NOT NULL DEFAULT 0,
    ADD COLUMN `updated_at` DATETIME(3) NOT NULL,
    ADD COLUMN `use_name_changed` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3);

-- DropTable
DROP TABLE `post`;
