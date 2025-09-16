import { Router } from "express";
import * as authController from "../controllers/auth.js";

const router = Router();

router.post("/register", authController.register);
router.post("/login", authController.login);
router.post("/password/forgot", authController.forgotPassword);
router.put("/password/reset", authController.resetPassword);

export default router;
