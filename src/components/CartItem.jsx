import React from 'react'
import { BiMinus, BiPlus } from 'react-icons/bi'
import { motion } from 'framer-motion'
import { useDispatch } from 'react-redux'
import { changeQuantity } from './store/cartItemsSlice'

const CartItem = ({ item }) => {
    const { id, title, quantity } = item
    const dispatch = useDispatch()

    return (
        <div className='w-full p-1 px-2 rounded-lg bg-cartItem flex items-center gap-2'>
            <img src={item.imageURL} className='w-20 h-20 ' alt="" />
            {/* name section */}
            <div className='flex flex-col gap-2'>
                <p className='text-base text-gray-50'>
                    {title}
                </p>
                <p className='text-sm block text-gray-300 font-semibold'>
                    $ {(item.price * quantity).toFixed(2)}
                </p>
            </div>

            {/* Button Section */}
            <div className="group flex items-center gap-2 ml-auto cursor-pointer">
                <motion.button
                    type='button'
                    aria-label={`Remove one ${title}`}
                    whileTap={{ scale: 0.75 }}
                    onClick={() => dispatch(changeQuantity({ id, by: -1 }))}
                >
                    <BiMinus className='text-gray-50' />
                </motion.button>
                <p className='w-5 h-5 rounded-sm bg-cartBg text-gray-50 flex items-center justify-center'>
                    {quantity}
                </p>
                <motion.button
                    type='button'
                    aria-label={`Add one ${title}`}
                    whileTap={{ scale: 0.75 }}
                    onClick={() => dispatch(changeQuantity({ id, by: 1 }))}
                >
                    <BiPlus className='text-gray-50' />
                </motion.button>
            </div>
        </div>
    )
}

export default CartItem
