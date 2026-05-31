import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios"


const API = import.meta.env.VITE_API_URL
//registeration
export const registerUser = createAsyncThunk('auth/register', async (formdata) => {
    const res = await axios.post(`${API}/auth/register`, formdata)
    if (res.data.error) {
        throw new Error(res.data.error);
    }
    return res.data
})


//Login
export const loginUser = createAsyncThunk('auth/login', async (formdata) => {
    const res = await axios.post(`${API}/auth/login`, formdata)
    if (res.data.error) {
        throw new Error(res.data.error);
    }
    return res.data
})

const currentUser = localStorage.getItem("currentUser");
const token = localStorage.getItem("token")

const authSlice = createSlice({
    name: "auth",
    initialState: {
        user: currentUser ? JSON.parse(currentUser) : null,
        token: token || null,
        loading: false
    },
    reducers: {},
    extraReducers: (builder) => {
        builder.addCase(registerUser.pending, (state) => {
            state.loading = true
        })
            .addCase(registerUser.fulfilled, (state) => {
                state.loading = false,
                    alert("User registeration successfully")
            })
            .addCase(registerUser.rejected, (state, action) => {
                state.loading = false,
                    alert(action.error.message)
            })

            //Login case
            .addCase(loginUser.pending, (state) => {
                state.loading = true
            })
            .addCase(loginUser.fulfilled, (state, action) => {
                console.log("Login response:", action.payload)
                state.loading = false
                state.user = action.payload.user
                state.token = action.payload.token

                localStorage.setItem("currentUser", JSON.stringify(action.payload.user))
                localStorage.setItem("token", action.payload.token)
                alert("Login successfully..!")
            })
            .addCase(loginUser.rejected, (state, action) => {
                state.loading = false
                alert(action.error.message)
            })
    }
})
export default authSlice.reducer;