import { configureStore } from "@reduxjs/toolkit"
import authReducer from "./features/authSlice"
import storeProducts from "./features/productSlice"
import cartReducer from "./features/cartSlice"
import orderReducer from "./features/orderSlice"

const store = configureStore({
    reducer: {
        auth: authReducer,
        products: storeProducts,
        cart: cartReducer,
        order: orderReducer
    },



})

export default store;