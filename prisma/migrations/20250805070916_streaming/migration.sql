-- CreateTable
CREATE TABLE `streaming` (
    `id` INTEGER NOT NULL AUTO_INCREMENT,
    `streaming_platform` VARCHAR(50) NOT NULL,
    `image` VARCHAR(50) NOT NULL,
    `status` TINYINT NOT NULL DEFAULT 0,

    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
