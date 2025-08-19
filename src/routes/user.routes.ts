import express from "express";
import { UserController } from "../controllers/UserController";
import { authenticate, authorizeRole } from "../middleware/auth";

const router = express.Router();
const userController = new UserController();

router.post("/", authenticate, authorizeRole(1), userController.createUser);
router.get("/", authenticate, userController.getUsers);
router.get("/me", authenticate, userController.getMe);

export default router;
