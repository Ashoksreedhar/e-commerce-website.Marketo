import { createSlice } from "@reduxjs/toolkit";

const cartSlice = createSlice({
    name: "cart",
    initialState: {
        cartItems: JSON.parse(localStorage.getItem("cart")) || [],
        totalPrice: 0,
    },
    reducers: {
        addToCart: (state, action) => {
            const existing = state.cartItems.find((item) => item._id === action.payload._id)
            if (existing) {
                existing.quantity += 1
            } else {
                state.cartItems.push({ ...action.payload, quantity: 1 })
            }
            state.totalPrice = state.cartItems.reduce(
                (total, item) => total + item.price * item.quantity, 0
            )
            localStorage.setItem("cart", JSON.stringify(state.cartItems))
        },

        removeFromCart: (state, action) => {
            state.cartItems = state.cartItems.filter(
                (item) => item._id !== action.payload
            )
            state.totalPrice = state.cartItems.reduce(
                (total, item) => total + item.price * item.quantity, 0
            )
            localStorage.setItem("cart", JSON.stringify(state.cartItems))
        },

        increaseQuantity: (state, action) => {
            const item = state.cartItems.find(
                (item) => item._id === action.payload)
            if (item) {
                item.quantity += 1
            }
            state.totalPrice = state.cartItems.reduce(
                (total, item) => total + item.price * item.quantity, 0)
            localStorage.setItem("cart", JSON.stringify(state.cartItems))
        },

        decreaseQuantity: (state, action) => {
            const item = state.cartItems.find(
                (item) => item._id === action.payload)
            if (item && item.quantity > 1) {
                item.quantity -= 1
            }
            state.totalPrice = state.cartItems.reduce(
                (total, item) => total + item.price * item.quantity, 0)
            localStorage.setItem("cart", JSON.stringify(state.cartItems))
        },

        clearCart: (state) => {
            state.cartItems = [],
                state.totalPrice = 0,
                localStorage.removeItem("cart")
        }

    }
})

export const { addToCart, removeFromCart, increaseQuantity, decreaseQuantity, clearCart } = cartSlice.actions
export default cartSlice.reducer