-- CreateTable
CREATE TABLE `movie` (
    `id` INTEGER NOT NULL AUTO_INCREMENT,
    `title` VARCHAR(100) NOT NULL,
    `ratting` INTEGER NOT NULL,
    `cast_data_id` VARCHAR(20) NOT NULL,
    `crew_id` VARCHAR(40) NOT NULL,
    `gener_id` VARCHAR(40) NOT NULL,
    `language_id` VARCHAR(30) NOT NULL,
    `release_date` VARCHAR(40) NOT NULL,
    `description` VARCHAR(500) NOT NULL,
    `country` VARCHAR(50) NOT NULL,
    `thumbnail_image` VARCHAR(40) NOT NULL,
    `trailer_path` VARCHAR(40) NOT NULL,
    `year` VARCHAR(40) NOT NULL,
    `created_at` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    `updated_at` DATETIME(3) NOT NULL,
    `streaming_id` VARCHAR(40) NOT NULL,
    `status` TINYINT NOT NULL DEFAULT 0,
    `youtube_link` VARCHAR(40) NOT NULL,

    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
