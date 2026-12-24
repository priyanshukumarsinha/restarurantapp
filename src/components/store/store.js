import { configureStore } from '@reduxjs/toolkit'
import authSlice from './authSlice'
import foodSlice from './foodSlice'
import cartSlice from './cartSlice'
import cartItemsSlice from './cartItemsSlice'
import { saveCart } from '../../utils/fetchLocalStorageData'

export const store = configureStore({
    reducer: {
        auth : authSlice,
        food : foodSlice,
        cart : cartSlice,
        cartItems : cartItemsSlice,
    },
})

// The cart is saved in one place, whatever changed it
let saved = store.getState().cartItems.cartItems
store.subscribe(() => {
    const { cartItems } = store.getState().cartItems
    if (cartItems !== saved) saveCart(saved = cartItems)
})
