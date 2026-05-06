import { Router } from "express";
import { getAll, getById, create, remove } from "../controllers/category.controller.js";
import { authMiddleware } from "../middlewares/auth.middleware.js";

const router = Router();

router.get("/", getAll);
router.get("/:id", getById);
router.post("/", authMiddleware, create);
router.delete("/:id", authMiddleware, remove);

export default router;
