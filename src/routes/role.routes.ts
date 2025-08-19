import express from "express";
import { RoleController } from "../controllers/roleController";

const router = express.Router();
const roleController = new RoleController();

router.get("/", roleController.getRoles);

export default router;
