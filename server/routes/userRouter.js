import { Router } from "express";
import { login, registeration } from "../controller/authControllers.js";
import { protect } from "../middleware/authMiddleware.js";

const router = Router()

router.post('/register', registeration);
router.post('/login', login);

export default router