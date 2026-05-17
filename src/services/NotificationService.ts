import { Types } from "mongoose";
import {
  type NotificationEntityType,
  type NotificationType,
} from "../models/Notification";
import { NotificationRepository } from "../repositories/NotificationRepository";
import { AppError } from "../utils/AppError";
import { emitToUser, type NotificationEventPayload } from "../socket";

export type CreateNotificationInput = {
  recipientId: string;
  senderId: string;
  type: NotificationType;
  entityId?: string;
  entityType?: NotificationEntityType;
};

export type NotificationPage = {
  items: NotificationEventPayload[];
  total: number;
  page: number;
  limit: number;
};

export class NotificationService {
  private readonly repository: NotificationRepository;

  constructor(repository = new NotificationRepository()) {
    this.repository = repository;
  }

  private ensureObjectId(value: string, label: string): Types.ObjectId {
    if (!Types.ObjectId.isValid(value)) {
      throw new AppError(`Invalid ${label}`, 400, "INVALID_ID");
    }

    return new Types.ObjectId(value);
  }

  async createNotification(
    input: CreateNotificationInput,
  ): Promise<NotificationEventPayload> {
    if (input.recipientId === input.senderId) {
      throw new AppError("Cannot notify yourself", 400, "SELF_NOTIFICATION");
    }

    const recipient = this.ensureObjectId(input.recipientId, "recipient id");
    const sender = this.ensureObjectId(input.senderId, "sender id");
    const entityId = input.entityId
      ? this.ensureObjectId(input.entityId, "entity id")
      : undefined;

    const notification = await this.repository.create({
      recipient,
      sender,
      type: input.type,
      isRead: false,
      entityId: entityId ?? undefined,
      entityType: input.entityType,
    });

    const payload: NotificationEventPayload = {
      id: notification.id,
      recipientId: notification.recipient.toString(),
      senderId: notification.sender.toString(),
      type: notification.type,
      isRead: notification.isRead,
      entityId: notification.entityId?.toString(),
      entityType: notification.entityType,
      createdAt:
        notification.createdAt?.toISOString() ?? new Date().toISOString(),
    };

    emitToUser(input.recipientId, "new_notification", payload);
    return payload;
  }

  async getNotifications(
    recipientId: string,
    page: number,
    limit: number,
    unreadOnly?: boolean,
  ): Promise<NotificationPage> {
    const recipient = this.ensureObjectId(recipientId, "recipient id");

    const [items, total] = await Promise.all([
      this.repository.findByRecipient({
        recipientId: recipient.toString(),
        page,
        limit,
        unreadOnly,
      }),
      this.repository.countByRecipient(recipient.toString(), unreadOnly),
    ]);

    const mapped = items.map((notification) => ({
      id: notification.id,
      recipientId: notification.recipient.toString(),
      senderId: notification.sender.toString(),
      type: notification.type,
      isRead: notification.isRead,
      entityId: notification.entityId?.toString(),
      entityType: notification.entityType,
      createdAt:
        notification.createdAt?.toISOString() ?? new Date().toISOString(),
    }));

    return { items: mapped, total, page, limit };
  }

  async markAsRead(notificationId: string, recipientId: string): Promise<void> {
    const notificationObjectId = this.ensureObjectId(
      notificationId,
      "notification id",
    );
    const recipient = this.ensureObjectId(recipientId, "recipient id");

    const updated = await this.repository.markAsRead(
      notificationObjectId.toString(),
      recipient.toString(),
    );

    if (!updated) {
      throw new AppError(
        "Notification not found",
        404,
        "NOTIFICATION_NOT_FOUND",
      );
    }
  }

  async markAllAsRead(recipientId: string): Promise<void> {
    const recipient = this.ensureObjectId(recipientId, "recipient id");
    await this.repository.markAllAsRead(recipient.toString());
  }
}

export const notificationService = new NotificationService();
