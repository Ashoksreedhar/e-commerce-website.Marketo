import express from "express"
import mongoose from "mongoose"
import authRouter from "./routes/userRouter.js"
import profileRouter from "./routes/profileRouter.js"
import productRouter from "./routes/productRouter.js"
import orderRouter from "./routes/orderRouter.js"
import "dotenv/config"
import cors from "cors"

const PORT = process.env.PORT
const app = express()

app.use(cors())
app.use(express.json())
app.use('/api/auth', authRouter)
app.use('/api/profile', profileRouter)
app.use('/api/products', productRouter)
app.use('/api/orders-product', orderRouter)


mongoose.connect(process.env.MONGO_URI)
    .then(() => {
        console.log(`<=============DATABASE CONNECTED===============>`);
        app.listen(PORT, () => {
            console.log(`SERVER RUNNING IS PORT @ ${PORT}`)
        })
    })
    .catch((error) => {
        console.log(error);
    })