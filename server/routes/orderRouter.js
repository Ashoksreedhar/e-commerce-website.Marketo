import { Router } from "express"
import { cancelOrder, getOrder, orderStatus, productOrder } from "../controller/orderControllers.js"
import { authroizeRoles, protect } from "../middleware/authMiddleware.js";

const router = Router()
router.post('/order', protect, authroizeRoles("user"), productOrder);
router.get('/myorder', protect, authroizeRoles("user", "admin"), getOrder);
router.put('/status-update/:id', protect, authroizeRoles("admin"), orderStatus)
router.put('/order-cancel/:id', protect, authroizeRoles("admin", "user"), cancelOrder,)

export default router;