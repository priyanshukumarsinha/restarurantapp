import { addDoc, collection, deleteDoc, doc, getDocs, orderBy, query, serverTimestamp, setDoc, updateDoc, where } from 'firebase/firestore'
import { firestore } from '../../firebase.config'

// Saving new items
export const saveItem = async (data) => {
    await setDoc(doc(firestore, 'fooditems', `${data.id}`), data, { merge: true })
}

export const updateDish = (id, changes) => updateDoc(doc(firestore, 'fooditems', `${id}`), changes)

// Its photo stays in storage, because past orders do not need it and another dish may use it
export const deleteDish = (id) => deleteDoc(doc(firestore, 'fooditems', `${id}`))

export const getAllFoodItems = async () => {
    const items = await getDocs(query(collection(firestore, 'fooditems'), orderBy('id', 'desc')))
    return items.docs.map((doc) => doc.data())
}

export const ORDER_STATUSES = ['placed', 'preparing', 'on the way', 'delivered', 'cancelled']

export const placeOrder = async (order) => {
    const saved = await addDoc(collection(firestore, 'orders'), { ...order, createdAt: serverTimestamp() })
    return saved.id
}

const newestFirst = (a, b) => (b.createdAt?.toMillis?.() ?? Infinity) - (a.createdAt?.toMillis?.() ?? Infinity)

// A customer sees their own orders. The admin sees all of them
export const getOrders = async (user, admin) => {
    const orders = collection(firestore, 'orders')
    const found = await getDocs(admin ? orders : query(orders, where('userId', '==', user.uid)))
    return found.docs.map((doc) => ({ ...doc.data(), id: doc.id })).sort(newestFirst)
}

export const setOrderStatus = (id, status) => updateDoc(doc(firestore, 'orders', id), { status })
