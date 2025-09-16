import { Router } from "express";
import * as controllers from "../controllers/area.js";

const router = Router();

router.get("/all", controllers.getAreas);

export default router;
