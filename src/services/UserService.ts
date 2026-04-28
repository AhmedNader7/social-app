import { type CreateUserDTO } from "../dtos/user/CreateUserDTO";
import { type User, type UserDocument } from "../models/User";
import { UserRepository } from "../repositories/UserRepository";

export class UserService {
  private readonly repository: UserRepository;

  constructor(repository = new UserRepository()) {
    this.repository = repository;
  }

  async createUser(payload: CreateUserDTO): Promise<UserDocument> {
    const userData: User = {
      username: payload.username,
      email: payload.email,
      password: payload.password,
      roles:
        payload.roles && payload.roles.length > 0 ? payload.roles : ["user"],
      isVerified: false,
      friends: [],
    };

    return this.repository.create(userData);
  }
}

export const userService = new UserService();
