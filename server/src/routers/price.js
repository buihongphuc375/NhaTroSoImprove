import { Router } from "express";
import * as controllers from "../controllers/price.js";

const router = Router();

router.get("/all", controllers.getPrices);

export default router;
