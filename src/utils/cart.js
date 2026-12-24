export const DELIVERY_CHARGE = 2.5
export const MAX_QUANTITY = 20

// Money is added up in cents, so that 0.1 + 0.2 never shows as 0.30000000000000004
const cents = (amount) => Math.round((Number(amount) || 0) * 100)

export const addItem = (cart, item) => {
    const isInCart = cart.some(({ id }) => id === item.id)
    return isInCart ? changeQuantity(cart, item.id, 1) : [...cart, { ...item, quantity: 1 }]
}

// Removes the item when its quantity reaches zero
export const changeQuantity = (cart, id, change) =>
    cart
        .map((item) => (item.id === id ? { ...item, quantity: Math.min(MAX_QUANTITY, item.quantity + change) } : item))
        .filter(({ quantity }) => quantity > 0)

export const countItems = (cart) => cart.reduce((total, { quantity }) => total + quantity, 0)

export const subTotalOf = (cart) => cart.reduce((total, { price, quantity }) => total + cents(price) * quantity, 0) / 100

export const totalOf = (cart) => (cart.length ? (cents(subTotalOf(cart)) + cents(DELIVERY_CHARGE)) / 100 : 0)

// Reads a saved cart. A damaged one, or one from an older version, never breaks the page
export const readCart = (saved) => {
    try {
        const items = JSON.parse(saved)
        if (!Array.isArray(items)) return []
        return items.reduce((cart, item) => {
            if (!item?.id || !(item.quantity > 0)) return cart
            const twin = cart.find(({ id }) => id === item.id)
            if (!twin) return [...cart, item]
            return changeQuantity(cart, item.id, item.quantity)
        }, [])
    } catch {
        return []
    }
}

export const checkDelivery = ({ name = '', phone = '', address = '' }) => {
    const errors = {}
    if (name.trim().length < 2) errors.name = 'Please enter your name'
    if (!/^\+?[0-9][0-9 -]{8,14}$/.test(phone.trim())) errors.phone = 'Please enter a phone number we can call'
    if (address.trim().length < 10) errors.address = 'Please enter the full address'
    return errors
}

export const buildOrder = (cart, delivery, userId) => ({
    userId,
    items: cart.map(({ id, title, price, quantity }) => ({ id, title, price: Number(price), quantity })),
    subTotal: subTotalOf(cart),
    deliveryCharge: DELIVERY_CHARGE,
    total: totalOf(cart),
    name: delivery.name.trim(),
    phone: delivery.phone.trim(),
    address: delivery.address.trim(),
    payment: 'on delivery',
    status: 'placed',
})
