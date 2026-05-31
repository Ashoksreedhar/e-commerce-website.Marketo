import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";
import { toast } from "react-toastify";

const API = import.meta.env.VITE_API_URL
const getToken = () => localStorage.getItem("token")


//---------------Order Creaat----------------------
export const productOrder = createAsyncThunk("order/create", async (products) => {
    const res = await axios.post(`${API}/orders-product/order`, { products }, {
        headers: { Authorization: getToken() }
    })
    if (res.data.error) throw new Error(res.data.error)
    return res.data.order
})


//<--------------------Get Orders--------------->//
export const getOrder = createAsyncThunk("order/get", async () => {
    const res = await axios.get(`${API}/orders-product/myorder`, {
        headers: { Authorization: getToken() }
    })
    if (res.data.error) throw new Error(res.data.error);
    return res.data.order
})

//<--------------Order status Update (Admin)---------------->
export const orderStatus = createAsyncThunk("order/status", async ({ id, status }) => {
    const res = await axios.put(`${API}/orders-product/status-update/${id}`, { status }, {
        headers: { Authorization: getToken() }
    })
    if (res.data.error) throw new Error(res.data.error);
    return res.data.order
})

//<--------------Order Canceled--------------->
export const orderCancel = createAsyncThunk("order/cancel", async (id) => {
    const res = await axios.put(`${API}/orders-product/order-cancel/${id}`, {}, {
        headers: { Authorization: getToken() }
    })
    if (res.data.error) throw new Error(res.data.error);
    return { message: res.data.message, orderId: id }
})


const orderSlice = createSlice({
    name: "order",
    initialState: {
        orderList: [],
        loading: false,
        error: null,
        message: null
    },
    extraReducers: (builder) => {

        // place order
        builder
            .addCase(productOrder.pending, (state) => {
                state.loading = true
            })
            .addCase(productOrder.fulfilled, (state, action) => {
                state.loading = false
                state.orderList.push(action.payload)
                toast.success("Order placed successfully ")

            })
            .addCase(productOrder.rejected, (state, action) => {
                state.loading = false
                state.error = action.error.message
            })

        //Get-orders
        builder
            .addCase(getOrder.pending, (state) => {
                state.loading = true
            })
            .addCase(getOrder.fulfilled, (state, action) => {
                state.loading = false
                state.orderList = action.payload
            })
            .addCase(getOrder.rejected, (state, action) => {
                state.loading = false
                state.error = action.error.message
            })



        //Order-Status
        builder
            .addCase(orderStatus.fulfilled, (state, action) => {
                state.loading = false
                const index = state.orderList.findIndex((order) => order._id === action.payload._id)
                if (index !== -1) {
                    state.orderList[index] = action.payload
                }
                state.message = "Status update successfully"
            })

        //Cancel-order
        builder
            .addCase(orderCancel.fulfilled, (state, action) => {
                state.loading = false
                state.message = action.payload.message
                const index = state.orderList.findIndex(
                    (order) => order._id === action.payload.orderId
                )
                if (index !== -1) {
                    state.orderList[index].status = "cancelled"
                }
            })
            .addCase(orderCancel.rejected, (state, action) => {
                state.loading = false
                state.error = action.error.message
            })
    }
})

export default orderSlice.reducer