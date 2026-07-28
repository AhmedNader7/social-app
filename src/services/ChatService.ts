import { Types } from "mongoose";
import { ChatModel, type ChatDocument } from "../models/Chat";
import { MessageModel, type MessageDocument } from "../models/Message";
import { AppError } from "../utils/AppError";

export class ChatService {
  async getOrCreateChat(
    userId: string,
    otherUserId: string,
  ): Promise<ChatDocument> {
    const participantIds = [
      new Types.ObjectId(userId),
      new Types.ObjectId(otherUserId),
    ];

    let chat = await ChatModel.findOne({
      participants: { $all: participantIds },
    });

    if (!chat) {
      chat = await ChatModel.create({ participants: participantIds });
    }

    return chat;
  }

  async getUserChats(userId: string): Promise<ChatDocument[]> {
    return ChatModel.find({ participants: new Types.ObjectId(userId) })
      .populate("participants", "username email")
      .populate("lastMessage")
      .sort({ lastMessageAt: -1 });
  }

  async sendMessage(
    chatId: string,
    senderId: string,
    content: string,
  ): Promise<MessageDocument> {
    const chat = await ChatModel.findById(chatId);
    if (!chat) {
      throw new AppError("Chat not found", 404, "CHAT_NOT_FOUND");
    }

    const isMember = chat.participants.some(
      (p) => p.toString() === senderId,
    );
    if (!isMember) {
      throw new AppError("Not a chat participant", 403, "NOT_PARTICIPANT");
    }

    const message = await MessageModel.create({
      chatId: new Types.ObjectId(chatId),
      sender: new Types.ObjectId(senderId),
      content,
      readBy: [new Types.ObjectId(senderId)],
    });

    chat.lastMessage = message._id;
    chat.lastMessageAt = new Date();
    await chat.save();

    return message;
  }

  async getChatMessages(
    chatId: string,
    userId: string,
    limit = 50,
    offset = 0,
  ): Promise<MessageDocument[]> {
    const chat = await ChatModel.findById(chatId);
    if (!chat) {
      throw new AppError("Chat not found", 404, "CHAT_NOT_FOUND");
    }

    const isMember = chat.participants.some(
      (p) => p.toString() === userId,
    );
    if (!isMember) {
      throw new AppError("Not a chat participant", 403, "NOT_PARTICIPANT");
    }

    return MessageModel.find({ chatId: new Types.ObjectId(chatId) })
      .populate("sender", "username")
      .sort({ createdAt: -1 })
      .skip(offset)
      .limit(limit);
  }

  async markAsRead(chatId: string, userId: string): Promise<void> {
    await MessageModel.updateMany(
      {
        chatId: new Types.ObjectId(chatId),
        readBy: { $ne: new Types.ObjectId(userId) },
      },
      { $addToSet: { readBy: new Types.ObjectId(userId) } },
    );
  }
}
