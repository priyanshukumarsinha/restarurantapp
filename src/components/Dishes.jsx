import { useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { Link } from 'react-router-dom'
import { deleteDish, getAllFoodItems, updateDish } from '../utils/firebaseFunctions'
import { setFoodItems } from './store/foodSlice'

// One dish. Its text is saved only with the Save button, so a half-typed price never reaches the menu
const Dish = ({ dish, change }) => {
    const [title, setTitle] = useState(dish.title)
    const [price, setPrice] = useState(String(dish.price))
    const isSoldOut = dish.available === false
    const isChanged = title.trim() !== dish.title || price.trim() !== String(dish.price)
    const isValid = title.trim() && /^\d{1,5}(\.\d{1,2})?$/.test(price.trim()) && Number(price) > 0

    return (
        <li className='bg-white rounded-lg shadow p-4 flex flex-col sm:flex-row sm:items-center gap-4'>
            <img src={dish.imageURL} alt='' className={`w-16 h-16 object-contain ${isSoldOut ? 'opacity-40' : ''}`} />
            <div className='flex-1 flex gap-3 min-w-0'>
                <input value={title} onChange={(e) => setTitle(e.target.value)} maxLength={100} aria-label={`Name of ${dish.title}`}
                    className='flex-1 min-w-0 p-2 rounded border border-gray-300' />
                <input value={price} onChange={(e) => setPrice(e.target.value)} inputMode='decimal' aria-label={`Price of ${dish.title}`}
                    className='w-24 p-2 rounded border border-gray-300' />
            </div>
            <div className='flex items-center gap-4 text-sm'>
                <button type='button' disabled={!isChanged || !isValid} className='px-3 py-2 rounded bg-orange-600 text-white disabled:opacity-40'
                    onClick={() => change(() => updateDish(dish.id, { title: title.trim(), price: price.trim() }), 'Saved')}>
                    Save
                </button>
                <label className='flex items-center gap-2'>
                    <input type='checkbox' checked={isSoldOut}
                        onChange={() => change(() => updateDish(dish.id, { available: isSoldOut }), isSoldOut ? 'Back on the menu' : 'Marked as sold out')} />
                    Sold out
                </label>
                <button type='button' aria-label={`Delete ${dish.title}`} className='text-red-700 underline'
                    onClick={() => window.confirm(`Delete ${dish.title} from the menu?`) && change(() => deleteDish(dish.id), 'Deleted')}>
                    Delete
                </button>
            </div>
        </li>
    )
}

// Only the admin sees this page, and only the admin is allowed to save by the database rules
const Dishes = () => {
    const dishes = useSelector((state) => state.food.foodItems)
    const dispatch = useDispatch()
    const [message, setMessage] = useState({ text: '', isError: false })

    const change = async (action, done) => {
        setMessage({ text: '', isError: false })
        try {
            await action()
            dispatch(setFoodItems(await getAllFoodItems()))
            setMessage({ text: done, isError: false })
        } catch (error) {
            console.error('The dish was not changed:', error)
            setMessage({ text: 'The dish was not changed. Please try again.', isError: true })
        }
    }

    return (
        <section className='w-full max-w-4xl mx-auto py-6 text-textColor'>
            <div className='flex items-center justify-between mb-6'>
                <h1 className='text-2xl font-semibold text-headingColor'>Dishes</h1>
                <Link to='/createItem' className='text-orange-700 font-semibold underline'>Add a dish</Link>
            </div>
            <p role={message.isError ? 'alert' : 'status'}
                className={message.text ? `mb-4 p-3 rounded-lg ${message.isError ? 'bg-red-100 text-red-800' : 'bg-emerald-100 text-emerald-900'}` : ''}>
                {message.text}
            </p>
            {!dishes && <p>Loading the menu...</p>}
            {dishes?.length === 0 && <p>The menu is empty.</p>}
            <ul className='flex flex-col gap-4'>
                {dishes?.map((dish) => <Dish key={`${dish.id}-${dish.title}-${dish.price}`} dish={dish} change={change} />)}
            </ul>
        </section>
    )
}

export default Dishes
