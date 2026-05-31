import { Router } from "express"
import { allproducts, productAdd, productDelete, productUpdate } from "../controller/productController.js"
import { authroizeRoles, protect } from "../middleware/authMiddleware.js";

const router = Router()

router.post('/productadd', protect,authroizeRoles("admin"), productAdd);
router.get('/allproducts', allproducts)
router.put('/update/:id', productUpdate)
router.delete('/delete/:id', productDelete)

export default router;