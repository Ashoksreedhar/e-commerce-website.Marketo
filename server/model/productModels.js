import mongoose from "mongoose";

const productSchema = mongoose.Schema({
    title: {
        type: String,
        required: true,
    },
    brand: {
        type: String,
        default: ""
    },
    category: {
        type: String,
        required: true,
    },
    price: {
        type: Number,       
        required: true
    },
    description: {
        type: String
    },
    stock: {
        type: Number,
        default: 0
    },
    image: {
        type: String,
        required: true
    }
},
    {
        timesStampls: true
    }
)

const productModel = mongoose.model("products", productSchema)
export default productModel;