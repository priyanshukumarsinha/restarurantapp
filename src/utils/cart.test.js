import assert from 'node:assert/strict'
import { test } from 'node:test'
import { addItem, buildOrder, changeQuantity, checkDelivery, countItems, readCart, refreshCart, subTotalOf, totalOf } from './cart.js'

const kebab = { id: 1, title: 'Kebab', price: '8.25' }
const juice = { id: 2, title: 'Juice', price: '0.10' }

test('adding the same dish twice gives one row with quantity 2', () => {
    const cart = addItem(addItem([], kebab), kebab)
    assert.equal(cart.length, 1)
    assert.equal(cart[0].quantity, 2)
    assert.equal(countItems(cart), 2)
})

test('minus lowers the saved quantity, and removes the dish at zero', () => {
    let cart = addItem(addItem(addItem([], kebab), kebab), juice)
    cart = changeQuantity(cart, 1, -1)
    assert.equal(cart.find(({ id }) => id === 1).quantity, 1)
    cart = changeQuantity(cart, 1, -1)
    assert.deepEqual(cart.map(({ id }) => id), [2])
})

test('totals come from the cart, to the cent', () => {
    let cart = addItem(addItem([], kebab), juice)
    cart = changeQuantity(cart, 2, 2)
    assert.equal(subTotalOf(cart), 8.55)
    assert.equal(totalOf(cart), 11.05)
    assert.equal(totalOf([]), 0)
})

test('a saved cart gives the same total after a refresh', () => {
    const cart = addItem(addItem([], kebab), juice)
    assert.equal(totalOf(readCart(JSON.stringify(cart))), totalOf(cart))
})

test('damaged and old carts are repaired', () => {
    for (const saved of [null, 'undefined', '{', '5', '[null]']) assert.deepEqual(readCart(saved), [])
    const old = [{ ...kebab, quantity: 1 }, { ...kebab, quantity: 1 }]
    assert.equal(readCart(JSON.stringify(old))[0].quantity, 2)
})

test('delivery details are checked', () => {
    assert.deepEqual(Object.keys(checkDelivery({})), ['name', 'phone', 'address'])
    assert.deepEqual(checkDelivery({ name: 'Asha', phone: '+91 98765 43210', address: '12 Example Road, Bengaluru' }), {})
})

test('an order keeps only what the kitchen needs', () => {
    const order = buildOrder([{ ...kebab, quantity: 2, imageURL: 'x' }], { name: ' Asha ', phone: '9876543210', address: '12 Example Road' }, 'user-1')
    assert.deepEqual(order.items, [{ id: 1, title: 'Kebab', price: 8.25, quantity: 2 }])
    assert.equal(order.total, 19)
    assert.equal(order.name, 'Asha')
    assert.equal(order.status, 'placed')
})

test('an old cart gets the new price, and loses dishes that are sold out or gone', () => {
    const tea = { id: 3, title: 'Tea', price: '1' }
    const cart = [{ ...kebab, quantity: 2 }, { ...juice, quantity: 1 }, { ...tea, quantity: 1 }]
    const fresh = refreshCart(cart, [{ ...kebab, price: '9.00' }, { ...juice, available: false }])
    assert.deepEqual(fresh.cart.map(({ id, price, quantity }) => [id, price, quantity]), [[1, '9.00', 2]])
    assert.deepEqual(fresh.changes, [
        'Kebab now costs $9.00',
        'Juice is not available now, so it was removed',
        'Tea is not available now, so it was removed',
    ])
})

test('a cart that matches the menu is left alone', () => {
    const cart = [{ ...kebab, quantity: 2 }]
    assert.deepEqual(refreshCart(cart, [{ ...kebab, price: 8.25 }]).changes, [])
})
