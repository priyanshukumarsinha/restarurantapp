import { useEffect, useRef } from 'react'
import { MdShoppingBasket } from 'react-icons/md'
import { motion } from 'framer-motion'
import NotFound from '../img/NotFound.svg'
import { useDispatch, useSelector } from 'react-redux'
import { addToCart } from './store/cartItemsSlice'

const RowContainer = ({ flag, data, scrollValue }) => {
    const rowContainer = useRef();
    const { foodItems, failed } = useSelector((state) => state.food)
    const dispatch = useDispatch();
    useEffect(()=>{
        rowContainer.current.scrollLeft = scrollValue;
    },[scrollValue])

    if (failed || !foodItems) {
        return (
            <p ref={rowContainer} className='w-full my-12 text-center text-lg text-textColor'>
                {failed ? 'The menu could not be loaded. Please refresh the page.' : 'Loading the menu...'}
            </p>
        )
    }

    return (
        <div 
        ref={rowContainer}
        className={`w-full my-12 flex items-center scroll-smooth gap-3 ${flag ? 'overflow-x-scroll scrollbar-none' : 'overflow-x-hidden flex-wrap justify-center'}`}>
            {data?.length ?
                data.map((item) => (
                    (
                        <div key={item?.id} className="w-275 min-w-[275px] bg-cardOverlay border-gray-100 rounded-lg py-3 px-4 my-[70px] md:w-300 md:min-w-[300px] h-[175px] backdrop-blur-lg hover:drop-shadow-lg flex flex-col items-center justify-evenly relative">
                            <div className="w-full flex items-center justify-end">
                                <motion.div whileHover={{ scale: 1.2 }}
                                className='w-40  -mt-8 drop-shadow-2xl absolute left-2' 
                                >
                                <img 
                                className='w-full max-h-[200px] h-full object-contain'
                                src={item?.imageURL} alt={item?.title} />
                                </motion.div>
                                {item.available === false ? (
                                    <span className='px-2 py-1 rounded bg-gray-200 text-sm text-gray-700'>Sold out</span>
                                ) : <motion.button type='button' aria-label={`Add ${item.title} to the cart`} whileTap={{ scale: 0.75 }} onClick={() => dispatch(addToCart(item))} className="w-8 h-8 rounded-full bg-red-500 flex items-center justify-center cursor-pointer hover:shadow-md">
                                    <MdShoppingBasket className='text-white' />
                                </motion.button>}
                            </div>
                            <div className="w-full flex flex-col items-end justify-end">
                                <p className='text-textColor font-semibold text-base md:text-lg'>
                                    {item?.title}
                                </p>
                                <p className='mt-1 text-sm text-gray-500'>
                                    {item?.calories}
                                </p>
                                <div className="flex items-center gap-8">
                                    <p className='text-lg text-headingColor font-semibold'>
                                        <span className='text-sm text-red-500'>$</span> {item?.price}
                                    </p>
                                </div>
                            </div>
                        </div>
                    )
                ))
            
                :
                (
                    <div className="w-full flex items-center justify-center flex-col">
                        <img src={NotFound} className= "w-340" alt="" />
                        <p className='text-xl text-headingColor font-semibold'>Items Not Available</p>
                    </div>
                )
            }
        </div>
    )
}

export default RowContainer
