import { Router } from "express";
import * as userController from "../controllers/user.js";
import { verifyTokens, isAdmin } from "../middlewares/verifyToken.js";

const router = Router();

router.get("/", verifyTokens, userController.getUser);
router.put("/", verifyTokens, userController.updateUser);
router.get("/all", verifyTokens, isAdmin, userController.getAllUser);

export default router;
