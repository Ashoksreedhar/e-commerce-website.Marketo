import orderModel from "../model/orderModels.js";
import productModel from "../model/productModels.js";


//<---------------Product order----------------->//
export const productOrder = async (req, res) => {
    const { products } = req.body
    const userId = req.user._id
    try {
        const productDetails = await Promise.all(
            products.map(async (item) => {
                const product = await productModel.findById(item.productId)
                if (!product) {
                    throw new Error("Product not fouud");
                }
                return {
                    product,
                    quantity: item.quantity
                }
            })
        )
        const totalPrice = productDetails.reduce((total, { product, quantity }) => {
            return total + product.price * quantity
        }, 0)
        const order = await orderModel.create({
            userId,
            products,
            totalPrice
        })
        res.json({ message: "Producr order successfully", order })
    } catch (error) {
        res.json({ error: error.message })
    }
}


export const getOrder = async (req, res) => {
    try {
        const userId = req.user._id
        const role = req.user.role
        let order;
        if (role === "admin") {
            order = await orderModel.find()
                .populate("products.productId", "title price image")
        } else {
            order = await orderModel.find({ userId })
                .populate("products.productId", "title price image")
        }
        if (order.length === 0) {
            return res.json({ error: "Not oderer" })
        }
        res.json({ order })
    } catch (error) {
        res.json({ error: error.message })
    }
}

export const orderStatus = async (req, res) => {
    const { status } = req.body
    try {
        const order = await orderModel.findByIdAndUpdate(
            req.params.id,
            { status },
            { new: true }
        )
        if (!order) {
            return res.json({ error: "No found" })
        }
        res.json({ message: "Status update successfully", order })
    } catch (error) {
        res.json({ error: error.message })
    }
}


export const cancelOrder = async (req, res) => {
    try {
        const order = await orderModel.findById(req.params.id)
        if (!order) {
            return res.json({ error: "Order not found" })
        }

        if (order.status === "delivered") {
            return res.json({ error: "Delivered order cannot be  cancelled" })
        }
        if (order.status === "pending" || order.status === "processing" || order.status === "shipped") {
            order.status = "cancelled"
            await order.save()
            return res.json({ message: "Order canceled successfully" })
        }
    } catch (error) {
        res.json({ error: error.message })
    }
}