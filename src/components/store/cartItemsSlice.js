// Store for the cart. Totals are worked out from these items, so they can never disagree
import { createSlice } from '@reduxjs/toolkit'
import { fetchCart } from '../../utils/fetchLocalStorageData'
import { addItem, changeQuantity as change } from '../../utils/cart'

const cartItemsSlice = createSlice({
    name: 'cartItems',
    initialState: { cartItems: fetchCart() },
    reducers: {
        addToCart: (state, { payload: item }) => {
            state.cartItems = addItem(state.cartItems, item)
        },
        changeQuantity: (state, { payload: { id, by } }) => {
            state.cartItems = change(state.cartItems, id, by)
        },
        setCart: (state, { payload: cart }) => {
            state.cartItems = cart
        },
        clearCart: (state) => {
            state.cartItems = []
        },
    },
})

export const { addToCart, changeQuantity, setCart, clearCart } = cartItemsSlice.actions
export default cartItemsSlice.reducer
