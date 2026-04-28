"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.userRouter = void 0;
const express_1 = require("express");
const UserController_1 = require("../controllers/UserController");
const CreateUserDTO_1 = require("../dtos/user/CreateUserDTO");
const validateRequest_1 = require("../middleware/validateRequest");
const router = (0, express_1.Router)();
exports.userRouter = router;
router.post("/", (0, validateRequest_1.validateRequestBody)(CreateUserDTO_1.createUserSchema), UserController_1.createUser);
//# sourceMappingURL=userRoutes.js.map