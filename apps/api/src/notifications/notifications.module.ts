import { Module } from "@nestjs/common";
import { TelegramNotificationsService } from "./telegram-notifications.service.js";

@Module({
  providers: [TelegramNotificationsService],
  exports: [TelegramNotificationsService],
})
export class NotificationsModule {}
