import React, { useEffect, useState } from 'react'
import { useSelector } from 'react-redux'
import { useLocation } from 'react-router-dom'
import { getOrders, ORDER_STATUSES, setOrderStatus } from '../utils/firebaseFunctions'
import { isAdmin } from '../utils/auth'

const Orders = () => {
    const user = useSelector((state) => state.auth.user)
    const placed = useLocation().state?.placed
    const admin = isAdmin(user)
    const [orders, setOrders] = useState(null)
    const [message, setMessage] = useState('')

    useEffect(() => {
        if (!user) return
        let isCurrent = true
        getOrders(user, admin)
            .then((found) => isCurrent && setOrders(found))
            .catch((error) => {
                console.error('Orders were not loaded:', error)
                if (isCurrent) setMessage('Your orders could not be loaded. Please try again.')
            })
        return () => { isCurrent = false }
    }, [user, admin])

    const changeStatus = async (id, status) => {
        setMessage('')
        try {
            await setOrderStatus(id, status)
            setOrders((all) => all.map((order) => (order.id === id ? { ...order, status } : order)))
        } catch (error) {
            console.error('Status was not changed:', error)
            setMessage('The status was not changed. Please try again.')
        }
    }

    return (
        <section className='w-full max-w-2xl mx-auto py-6 text-textColor'>
            <h1 className='text-2xl font-semibold text-headingColor mb-6'>{admin ? 'All orders' : 'My orders'}</h1>
            {placed && <p role='status' className='mb-4 p-3 rounded-lg bg-emerald-100 text-emerald-900'>Order placed. Please pay when it arrives.</p>}
            {message && <p role='alert' className='mb-4 p-3 rounded-lg bg-red-100 text-red-800'>{message}</p>}
            {!user && <p>Sign in to see your orders.</p>}
            {user && !orders && !message && <p>Loading your orders...</p>}
            {orders?.length === 0 && <p>No orders yet.</p>}

            <ul className='flex flex-col gap-4'>
                {orders?.map((order) => (
                    <li key={order.id} className='bg-white rounded-lg shadow p-4'>
                        <div className='flex justify-between gap-4 font-semibold text-headingColor'>
                            <span>{order.createdAt?.toDate?.().toLocaleString() ?? 'Just now'}</span>
                            <span>$ {Number(order.total).toFixed(2)}</span>
                        </div>
                        <p className='my-2'>{order.items.map(({ quantity, title }) => `${quantity} × ${title}`).join(', ')}</p>
                        {admin ? (
                            <>
                                <p className='text-sm'>{order.name}, {order.phone}</p>
                                <p className='text-sm mb-2'>{order.address}</p>
                                <label className='text-sm'>
                                    Status{' '}
                                    <select value={order.status} onChange={(e) => changeStatus(order.id, e.target.value)} className='p-1 border border-gray-300 rounded'>
                                        {ORDER_STATUSES.map((status) => <option key={status}>{status}</option>)}
                                    </select>
                                </label>
                            </>
                        ) : (
                            <p className='text-sm capitalize'>{order.status}</p>
                        )}
                    </li>
                ))}
            </ul>
        </section>
    )
}

export default Orders
