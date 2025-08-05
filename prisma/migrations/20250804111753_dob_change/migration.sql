-- AlterTable
ALTER TABLE `user` MODIFY `date_of_birth` VARCHAR(200) NULL,
    MODIFY `device_id` VARCHAR(255) NULL,
    MODIFY `device_token` VARCHAR(255) NULL,
    MODIFY `gender` VARCHAR(255) NULL,
    MODIFY `gener_id` VARCHAR(255) NULL,
    MODIFY `language_id` VARCHAR(255) NULL,
    MODIFY `notify_type` VARCHAR(255) NULL,
    MODIFY `oauth_provider` VARCHAR(255) NULL,
    MODIFY `otp` INTEGER NULL DEFAULT 10,
    MODIFY `otp_expirity` DATETIME(3) NULL,
    MODIFY `s_delete` INTEGER NULL DEFAULT 0,
    MODIFY `status` INTEGER NULL DEFAULT 0,
    MODIFY `updated_at` DATETIME(3) NULL;
