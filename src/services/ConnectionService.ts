import { Types } from "mongoose";
import { ConnectionRequestRepository } from "../repositories/ConnectionRequestRepository";
import { UserRepository } from "../repositories/UserRepository";
import { AppError } from "../utils/AppError";

export class ConnectionService {
  private readonly connectionRepository: ConnectionRequestRepository;
  private readonly userRepository: UserRepository;

  constructor(
    connectionRepository = new ConnectionRequestRepository(),
    userRepository = new UserRepository(),
  ) {
    this.connectionRepository = connectionRepository;
    this.userRepository = userRepository;
  }

  private ensureObjectId(value: string, label: string): Types.ObjectId {
    if (!Types.ObjectId.isValid(value)) {
      throw new AppError(`Invalid ${label}`, 400, "INVALID_ID");
    }

    return new Types.ObjectId(value);
  }

  async sendRequest(senderId: string, receiverId: string) {
    if (senderId === receiverId) {
      throw new AppError(
        "Cannot send a connection request to yourself",
        400,
        "SELF_REQUEST",
      );
    }

    const senderObjectId = this.ensureObjectId(senderId, "sender id");
    const receiverObjectId = this.ensureObjectId(receiverId, "receiver id");

    const receiver = await this.userRepository.findById(
      receiverObjectId.toString(),
    );
    if (!receiver) {
      throw new AppError("User not found", 404, "USER_NOT_FOUND");
    }

    const existing = await this.connectionRepository.findBetweenUsers(
      senderObjectId.toString(),
      receiverObjectId.toString(),
    );

    if (existing) {
      if (existing.status === "pending") {
        throw new AppError(
          "Connection request already pending",
          409,
          "REQUEST_ALREADY_EXISTS",
        );
      }

      if (existing.status === "accepted") {
        throw new AppError("Already connected", 409, "ALREADY_CONNECTED");
      }

      existing.status = "pending";
      existing.sender = senderObjectId;
      existing.receiver = receiverObjectId;
      await existing.save();
      return existing;
    }

    return this.connectionRepository.create({
      sender: senderObjectId,
      receiver: receiverObjectId,
      status: "pending",
    });
  }

  async acceptRequest(requestId: string, userId: string): Promise<void> {
    const requestObjectId = this.ensureObjectId(requestId, "request id");
    const userObjectId = this.ensureObjectId(userId, "user id");

    const request = await this.connectionRepository.findById(
      requestObjectId.toString(),
    );

    if (!request) {
      throw new AppError("Request not found", 404, "REQUEST_NOT_FOUND");
    }

    if (request.receiver.toString() !== userObjectId.toString()) {
      throw new AppError("Forbidden", 403, "FORBIDDEN");
    }

    if (request.status !== "pending") {
      throw new AppError("Request is not pending", 400, "REQUEST_NOT_PENDING");
    }

    request.status = "accepted";
    await request.save();

    await Promise.all([
      this.userRepository.updateById(request.receiver.toString(), {
        $addToSet: { friends: request.sender },
      }),
      this.userRepository.updateById(request.sender.toString(), {
        $addToSet: { friends: request.receiver },
      }),
    ]);
  }

  async declineRequest(requestId: string, userId: string): Promise<void> {
    const requestObjectId = this.ensureObjectId(requestId, "request id");
    const userObjectId = this.ensureObjectId(userId, "user id");

    const request = await this.connectionRepository.findById(
      requestObjectId.toString(),
    );

    if (!request) {
      throw new AppError("Request not found", 404, "REQUEST_NOT_FOUND");
    }

    if (request.receiver.toString() !== userObjectId.toString()) {
      throw new AppError("Forbidden", 403, "FORBIDDEN");
    }

    if (request.status !== "pending") {
      throw new AppError("Request is not pending", 400, "REQUEST_NOT_PENDING");
    }

    request.status = "declined";
    await request.save();
  }

  async cancelRequest(requestId: string, userId: string): Promise<void> {
    const requestObjectId = this.ensureObjectId(requestId, "request id");
    const userObjectId = this.ensureObjectId(userId, "user id");

    const request = await this.connectionRepository.findById(
      requestObjectId.toString(),
    );

    if (!request) {
      throw new AppError("Request not found", 404, "REQUEST_NOT_FOUND");
    }

    if (request.sender.toString() !== userObjectId.toString()) {
      throw new AppError("Forbidden", 403, "FORBIDDEN");
    }

    if (request.status !== "pending") {
      throw new AppError("Request is not pending", 400, "REQUEST_NOT_PENDING");
    }

    await this.connectionRepository.deleteById(requestObjectId.toString());
  }

  async removeConnection(userId: string, friendId: string): Promise<void> {
    if (userId === friendId) {
      throw new AppError("Invalid friend id", 400, "INVALID_ID");
    }

    const userObjectId = this.ensureObjectId(userId, "user id");
    const friendObjectId = this.ensureObjectId(friendId, "friend id");

    const request = await this.connectionRepository.findAcceptedBetweenUsers(
      userObjectId.toString(),
      friendObjectId.toString(),
    );

    if (!request) {
      throw new AppError("Connection not found", 404, "CONNECTION_NOT_FOUND");
    }

    await this.connectionRepository.deleteById(request.id);

    await Promise.all([
      this.userRepository.updateById(userObjectId.toString(), {
        $pull: { friends: friendObjectId },
      }),
      this.userRepository.updateById(friendObjectId.toString(), {
        $pull: { friends: userObjectId },
      }),
    ]);
  }
}

export const connectionService = new ConnectionService();
