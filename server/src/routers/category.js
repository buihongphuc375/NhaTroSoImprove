import { Router } from "express";
import * as controllers from "../controllers/category.js"; // Thêm .js

const router = Router();

router.get("/all", controllers.getCategories);
router.get("/admin", controllers.getCategoryByAdmin);
router.put("/admin", controllers.updateCategory);
router.post("/", controllers.createCategories);
router.delete("/", controllers.deleteCategories);

export default router;
