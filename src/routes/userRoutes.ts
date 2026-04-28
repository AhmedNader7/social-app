import { Router } from "express";
import { createUser } from "../controllers/UserController";
import { createUserSchema } from "../dtos/user/CreateUserDTO";
import { validateRequestBody } from "../middleware/validateRequest";

const router = Router();

router.post("/", validateRequestBody(createUserSchema), createUser);

export { router as userRouter };
