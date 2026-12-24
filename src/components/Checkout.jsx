import { useEffect, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { Link, useNavigate } from 'react-router-dom'
import { buildOrder, checkDelivery, DELIVERY_CHARGE, refreshCart, subTotalOf, totalOf } from '../utils/cart'
import { getAllFoodItems, placeOrder } from '../utils/firebaseFunctions'
import { signIn } from '../utils/auth'
import { setFoodItems } from './store/foodSlice'
import { clearCart, setCart } from './store/cartItemsSlice'

const FIELDS = [
    { name: 'name', label: 'Name', autoComplete: 'name' },
    { name: 'phone', label: 'Phone', autoComplete: 'tel', type: 'tel' },
    { name: 'address', label: 'Delivery address', autoComplete: 'street-address', isLong: true },
]

const Checkout = () => {
    const user = useSelector((state) => state.auth.user)
    const cart = useSelector((state) => state.cartItems.cartItems)
    const dispatch = useDispatch()
    const navigate = useNavigate()
    const [delivery, setDelivery] = useState({ name: '', phone: '', address: '' })
    const [errors, setErrors] = useState({})
    const [message, setMessage] = useState('')
    const [isSending, setIsSending] = useState(false)
    const menu = useSelector((state) => state.food.foodItems)
    const [changes, setChanges] = useState([])

    // The cart may be days old. Show what changed before the person agrees to the total
    useEffect(() => {
        if (!menu) return
        const fresh = refreshCart(cart, menu)
        if (!fresh.changes.length) return
        setChanges(fresh.changes)
        dispatch(setCart(fresh.cart))
    }, [menu, cart, dispatch])

    const submit = async (e) => {
        e.preventDefault()
        const found = checkDelivery(delivery)
        setErrors(found)
        if (Object.keys(found).length || isSending) return

        setIsSending(true)
        setMessage('')
        try {
            // Look once more, because the price may have changed while the form was open
            const latest = await getAllFoodItems()
            if (refreshCart(cart, latest).changes.length) {
                dispatch(setFoodItems(latest)) // the effect above updates the cart and says what changed
                setIsSending(false)
                return
            }
            const id = await placeOrder(buildOrder(cart, delivery, user.uid))
            dispatch(clearCart())
            navigate('/orders', { state: { placed: id } })
        } catch (error) {
            console.error('Order was not saved:', error)
            setMessage('Your order was not placed. Please check your connection and try again. Your cart is safe.')
            setIsSending(false)
        }
    }

    if (!cart.length) {
        return (
            <section className='w-full max-w-xl mx-auto py-12 text-center text-textColor'>
                <p className='text-xl mb-4'>Your cart is empty</p>
                {changes.map((text) => <p key={text} className='mb-4'>{text}.</p>)}
                <Link to='/' className='text-orange-600 font-semibold underline'>See the menu</Link>
            </section>
        )
    }

    return (
        <section className='w-full max-w-xl mx-auto py-6 text-textColor'>
            <h1 className='text-2xl font-semibold text-headingColor mb-6'>Checkout</h1>

            {changes.length > 0 && (
                <div role='alert' className='mb-6 p-3 rounded-lg bg-amber-100 text-amber-900'>
                    <p className='font-semibold'>The menu has changed. Please check your order.</p>
                    {changes.map((text) => <p key={text}>{text}.</p>)}
                </div>
            )}

            <ul className='bg-white rounded-lg shadow p-4 mb-6'>
                {cart.map(({ id, title, price, quantity }) => (
                    <li key={id} className='flex justify-between py-1'>
                        <span>{quantity} × {title}</span>
                        <span>$ {(price * quantity).toFixed(2)}</span>
                    </li>
                ))}
                <li className='flex justify-between py-1 border-t border-gray-200 mt-2 pt-2'><span>Sub Total</span><span>$ {subTotalOf(cart).toFixed(2)}</span></li>
                <li className='flex justify-between py-1'><span>Delivery</span><span>$ {DELIVERY_CHARGE.toFixed(2)}</span></li>
                <li className='flex justify-between py-1 font-semibold text-headingColor'><span>Total, paid on delivery</span><span>$ {totalOf(cart).toFixed(2)}</span></li>
            </ul>

            {!user ? (
                <button type='button' onClick={() => signIn().catch(() => setMessage('Sign-in did not finish. Please try again.'))}
                    className='w-full p-3 rounded-lg bg-orange-600 text-white text-lg'>
                    Sign in with Google to order
                </button>
            ) : (
                <form onSubmit={submit} noValidate className='flex flex-col gap-4'>
                    {FIELDS.map(({ name, label, isLong, ...input }) => {
                        const Field = isLong ? 'textarea' : 'input'
                        return (
                            <label key={name} className='flex flex-col gap-1'>
                                {label}
                                <Field {...input} name={name} value={delivery[name]} rows={isLong ? 3 : undefined}
                                    aria-invalid={Boolean(errors[name])} aria-describedby={`${name}-error`}
                                    onChange={(e) => {
                                        setDelivery({ ...delivery, [name]: e.target.value })
                                        setErrors({ ...errors, [name]: undefined })
                                    }}
                                    className='p-3 rounded-lg border border-gray-300 bg-white' />
                                <span id={`${name}-error`} className='text-sm text-red-700'>{errors[name]}</span>
                            </label>
                        )
                    })}
                    <button disabled={isSending} className='p-3 rounded-lg bg-orange-600 text-white text-lg disabled:opacity-60'>
                        {isSending ? 'Placing your order...' : 'Place order'}
                    </button>
                </form>
            )}
            {message && <p role='alert' className='mt-4 p-3 rounded-lg bg-red-100 text-red-800'>{message}</p>}
        </section>
    )
}

export default Checkout
