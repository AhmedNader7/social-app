import { type UpdateQuery } from "mongoose";
import { BaseRepository } from "./BaseRepository";
import {
  Notification,
  NotificationDocument,
  NotificationModel,
} from "../models/Notification";

export type NotificationQuery = {
  recipientId: string;
  unreadOnly?: boolean;
  page: number;
  limit: number;
};

export class NotificationRepository extends BaseRepository<Notification> {
  constructor() {
    super(NotificationModel);
  }

  async findByRecipient(
    query: NotificationQuery,
  ): Promise<NotificationDocument[]> {
    const filter: Record<string, unknown> = {
      recipient: query.recipientId,
    };

    if (query.unreadOnly) {
      filter.isRead = false;
    }

    return this.model
      .find(filter)
      .populate("sender", "username")
      .sort({ createdAt: -1 })
      .skip((query.page - 1) * query.limit)
      .limit(query.limit)
      .exec();
  }

  async countByRecipient(
    recipientId: string,
    unreadOnly?: boolean,
  ): Promise<number> {
    const filter: Record<string, unknown> = { recipient: recipientId };
    if (unreadOnly) {
      filter.isRead = false;
    }

    return this.model.countDocuments(filter).exec();
  }

  async markAsRead(
    notificationId: string,
    recipientId: string,
  ): Promise<NotificationDocument | null> {
    const update: UpdateQuery<Notification> = { $set: { isRead: true } };

    return this.model
      .findOneAndUpdate(
        { _id: notificationId, recipient: recipientId },
        update,
        { new: true },
      )
      .exec();
  }

  async markAllAsRead(recipientId: string): Promise<void> {
    await this.model
      .updateMany(
        { recipient: recipientId, isRead: false },
        { $set: { isRead: true } },
      )
      .exec();
  }
}
