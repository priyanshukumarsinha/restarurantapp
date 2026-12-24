// Store for authentication
import { createSlice } from '@reduxjs/toolkit'

export const initialState = {
    user : null, // filled in by Firebase when it has checked the sign-in
}

const authSlice = createSlice({
    name : "auth",
    initialState,
    reducers : {
        login : (state, action) => {
            state.user = action.payload
        },
        logout : (state) => {
            state.user = null
        }
    }
})

export const {login, logout} = authSlice.actions;
export default authSlice.reducer