-- CreateTable
CREATE TABLE `cast_data` (
    `id` INTEGER NOT NULL AUTO_INCREMENT,
    `actor_data_id` INTEGER NOT NULL,
    `created_at` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    `updated_at` DATETIME(3) NOT NULL,

    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- AddForeignKey
ALTER TABLE `cast_data` ADD CONSTRAINT `cast_data_actor_data_id_fkey` FOREIGN KEY (`actor_data_id`) REFERENCES `actor_data`(`id`) ON DELETE RESTRICT ON UPDATE CASCADE;
