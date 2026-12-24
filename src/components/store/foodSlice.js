// Store for authentication
import { createSlice } from '@reduxjs/toolkit'

export const initialState = {
    foodItems : null, // null while the menu is loading
    failed : false
}

const authSlice = createSlice({
    name : "food",
    initialState,
    reducers : {
        setFoodItems : (state, action) => {
            state.foodItems = action.payload
            state.failed = false
        },
        setFoodFailed : (state) => {
            state.failed = true
        }
    }
})

export const {setFoodItems, setFoodFailed} = authSlice.actions;
export default authSlice.reducer