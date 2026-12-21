import { configureStore } from "@reduxjs/toolkit";
import userReducer from "../features/userSlice.jsx"

const unchartedOmanStore = configureStore(
    {
        reducer: {
            user: userReducer
        }
    }
)

export default unchartedOmanStore
