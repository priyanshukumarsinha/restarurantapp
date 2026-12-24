import { readCart } from './cart'

export const fetchCart = () => readCart(localStorage.getItem('cartItems'))

export const saveCart = (cartItems) => localStorage.setItem('cartItems', JSON.stringify(cartItems))
