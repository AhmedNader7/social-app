import { type NextFunction, type Request, type Response } from "express";
import { type CreateUserDTO } from "../dtos/user/CreateUserDTO";
import { userService } from "../services/UserService";

export const createUser = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
    const payload = req.body as CreateUserDTO;
    const user = await userService.createUser(payload);

    return res.status(201).json({
      id: user.id,
      username: user.username,
      email: user.email,
      roles: user.roles,
    });
  } catch (error) {
    return next(error);
  }
};
