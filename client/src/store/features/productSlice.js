import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";
import { MdCategory } from "react-icons/md";
import { toast } from "react-toastify";

const API = import.meta.env.VITE_API_URL

//<-----------ALL PRODUCTS------------->//
export const allProducts = createAsyncThunk("products/all", async ({ search = "", category = "", sort = "" } = {}) => {
    const res = await axios.get(`${API}/products/allproducts?search=${search}&category=${category}&sort=${sort}`)
    if (res.data.error) {
        throw new Error(res.data.error);
    }
    console.log("API Response:", res.data);
    return res.data.products
})



//<-------------Add products------------->//
export const addProduct = createAsyncThunk("products/add", async (productData) => {
    const token = localStorage.getItem("token")
    const res = await axios.post(`${API}/products/productadd`, productData, {
        headers: {
            Authorization: token
        }
    })
    if (res.data.error) {
        throw new Error(res.data.error);
    }
    return res.data.product
})

//<----------------Update Product-------------->//
export const updateProduct = createAsyncThunk("product/update", async ({ id, productData }) => {
    const token = localStorage.getItem("token")
    const res = await axios.put(`${API}/products/update/${id}`, productData, {
        headers: {
            Authorization: token
        }
    })
    if (res.data.error) {
        throw new Error(res.data.error);
    }
    return res.data.update
})

//<---------------Product Delete-------------->//
export const deleteProduct = createAsyncThunk("product/delete", async (id) => {
    await axios.delete(`${API}/products/delete/${id}`)
    return id
})


const productSlice = createSlice({
    name: "products",
    initialState: {
        productList: [],
        selectedProduct: null,
        loading: false,
        error: null
    },
    reducers: {
        selectProduct: (state, action) => {
            state.selectedProduct = action.payload
        },
        selectProductById: (state, action) => {
            state.selectedProduct = state.productList.find((product) => product._id === action.payload
            )
        },
        clearSelected: (state, action) => {
            state.selectedProduct = null
        }
    },

    extraReducers: (builder) => {

        //All products
        builder
            .addCase(allProducts.pending, (state) => {
                state.loading = true
            })
        builder
            .addCase(allProducts.fulfilled, (state, action) => {
                state.loading = false
                state.productList = action.payload
            })
        builder
            .addCase(allProducts.rejected, (state, action) => {
                state.loading = false
                state.error = action.error.message
            })

        //Add products
        builder
            .addCase(addProduct.fulfilled, (state, action) => {
                state.loading = false
                state.productList.push(action.payload)
                toast.success("Product added success")
            })
        builder
            .addCase(addProduct.rejected, (state, action) => {
                state.error = action.error.message
                alert(action.error.message)
            })

        //Update products
        builder
            .addCase(updateProduct.pending, (state) => {
                state.loading = true
            })
        builder
            .addCase(updateProduct.fulfilled, (state, action) => {
                state.loading = false
                const index = state.productList.findIndex(
                    (product) => product._id === action.payload._id
                )
                if (index !== -1) {
                    state.productList[index] = action.payload
                }
                alert("Updated successfully")
            })
        builder
            .addCase(updateProduct.rejected, (state, action) => {
                state.loading = false
                state.error = action.error.message
                alert(action.error.message)
            })

        //product delete
        builder
            .addCase(deleteProduct.fulfilled, (state, action) => {
                state.productList = state.productList.filter(
                    (product) => product._id !== action.payload)
            })
    }
})

export const { selectProduct, selectProductById } = productSlice.actions
export default productSlice.reducer