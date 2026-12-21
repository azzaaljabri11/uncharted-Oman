import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios"

const SERVER = "http://localhost:5000"

// Register
export const registerThunk = createAsyncThunk("userSlice/registerThunk", async (newUser, { rejectWithValue }) => {
    try {
        const myResult = await axios.post(`${SERVER}/register`, newUser)
        return myResult.data
    } catch (err) {
        return rejectWithValue(err.response?.data?.message || "Server not running !")
    }
})

// Login
export const loginThunk = createAsyncThunk("userSlice/loginThunk", async (loginData, { rejectWithValue }) => {
    try {
        const myResult = await axios.post(`${SERVER}/login`, loginData)
        return myResult.data
    } catch (err) {
        return rejectWithValue(err.response?.data?.message || "Server not running !")
    }
})

// keep the user logged  after refreshing  page
const savedUser = JSON.parse(localStorage.getItem("currentUser")) || {}

const initialState = {
    currentUser: savedUser,  
    message: null,
    isLoading: false,
    isError: false,
    isSuccess: false
}

const userSlice = createSlice(
    {
        name: "userSlice",
        initialState,
        reducers: {
            logout: (state) => {
                localStorage.removeItem("currentUser")
                state.currentUser = {}
                state.message = null
                state.isLoading = false
                state.isError = false
                state.isSuccess = false
            },
            clearMessage: (state) => {
                state.message = null
                state.isError = false
                state.isSuccess = false
            }
        },
        extraReducers: (builder) => {
            // Register
            builder
                .addCase(registerThunk.pending, (state) => {
                    state.isLoading = true
                    state.message = null
                })
                .addCase(registerThunk.fulfilled, (state, action) => {
                    state.isLoading = false
                    state.isSuccess = true
                    state.isError = false
                    state.message = action.payload.message
                    // the new user is logged in directly after sign up
                    state.currentUser = action.payload.user
                    localStorage.setItem("currentUser", JSON.stringify(action.payload.user))
                })
                .addCase(registerThunk.rejected, (state, action) => {
                    state.isLoading = false
                    state.isError = true
                    state.message = action.payload
                })

            // Login
            builder
                .addCase(loginThunk.pending, (state) => {
                    state.isLoading = true
                    state.message = null
                })
                .addCase(loginThunk.fulfilled, (state, action) => {
                    state.isLoading = false
                    state.isSuccess = true
                    state.isError = false
                    state.currentUser = action.payload.user
                    state.message = action.payload.message
                    localStorage.setItem("currentUser", JSON.stringify(action.payload.user))
                })
                .addCase(loginThunk.rejected, (state, action) => {
                    state.isLoading = false
                    state.isError = true
                    state.message = action.payload
                })
        }
    }
)

export const { logout, clearMessage } = userSlice.actions
export default userSlice.reducer
