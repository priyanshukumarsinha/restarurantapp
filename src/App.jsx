import { Header, MainContainer, CreateContainer, CartContainer, Checkout, Orders, Dishes } from "./components"
import {Routes, Route, Navigate} from 'react-router-dom'
import { AnimatePresence } from 'framer-motion';
import { getAllFoodItems } from "./utils/firebaseFunctions";
import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { setFoodItems, setFoodFailed } from './components/store/foodSlice'
import { login, logout } from './components/store/authSlice'
import { isAdmin, watchUser } from './utils/auth'


function App() {

  const dispatch = useDispatch();
  
  const user = useSelector((state) => state.auth.user)
  const cartShow = useSelector((state) => state.cart.cartShow)

  useEffect(() => {
    getAllFoodItems()
      .then((items) => dispatch(setFoodItems(items)))
      .catch((error) => {
        console.error('The menu was not loaded:', error)
        dispatch(setFoodFailed())
      })
    return watchUser((user) => dispatch(user ? login(user) : logout()))
  }, [dispatch])
  

  return (
    <AnimatePresence mode="wait">
      <div className="w-full h-auto flex flex-col bg-primary">
      <Header />
        <main className="mt-16 md:mt-24 px-8 md:px-16 py-4 w-full">
            <Routes>
              <Route path = "/*" element={<MainContainer />}/>
              <Route path = "/checkout" element={<Checkout />} />
              <Route path = "/orders" element={<Orders />} />
              <Route path = "/createItem" element={isAdmin(user) ? <CreateContainer /> : <Navigate to="/" replace />} />
              <Route path = "/dishes" element={isAdmin(user) ? <Dishes /> : <Navigate to="/" replace />} />
            </Routes>
        </main>
        {cartShow && <CartContainer />}
    </div>
    </AnimatePresence>
  )
}

export default App
