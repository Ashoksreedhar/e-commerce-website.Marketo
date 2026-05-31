import { Router } from "express";
import { userProfile, userUpdate } from "../controller/profileContoller.js";
import { protect } from "../middleware/authMiddleware.js";

const router = Router();

router.get('/userprofile',protect, userProfile);
router.put('/update/:id', userUpdate)

export default router;