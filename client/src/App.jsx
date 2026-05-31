
import { Routes, Route, useLocation } from 'react-router-dom'
import Home from './pages/Home'
import Products from './pages/AllProducts'
import Navbar from './components/Navbar'
import Registeration from './components/auth/Registeration'
import Login from './components/auth/Login'
import Cart from './pages/Cart'
import AdminDashboard from './pages/AdminDashboard'
import SingleProduct from './pages/SingleProduct'
import Footer from './components/Footer'
import Order from './pages/Order'
import "react-toastify/dist/ReactToastify.css"
import { ToastContainer } from "react-toastify"

import { useEffect } from 'react'
import { useDispatch,useSelector } from 'react-redux'
import { allProducts } from './store/features/productSlice'
import ProtectedRoute from "./components/ProtectedRoute"
import { getOrder } from './store/features/orderSlice'




const App = () => {
  const dispatch = useDispatch()
  const location = useLocation()
  const { token } = useSelector((state) => state.auth) 

  useEffect(() => {
    dispatch(allProducts())
    if(token){
      dispatch(getOrder())
    }
  },[token])
  return (
    <>
      <div className='flex flex-col min-h-screen'>
        <ToastContainer />
        <Navbar />
        <main className='flex-grow pt[90px]'>
          <Routes>
            <Route path='/' element={<Home />} />
            <Route path='/products' element={<Products />} />
            <Route path='/login' element={<Login />} />
            <Route path='/signup' element={<Registeration />} />
            <Route path='/cart' element={<Cart />} />

            <Route path='/admin' element={
              <ProtectedRoute>
                <AdminDashboard />
              </ProtectedRoute>

            } />
            <Route path='/products/:id' element={<SingleProduct />} />

            <Route path='/orders' element={
              <ProtectedRoute>
                <Order />
              </ProtectedRoute>
            } />


          </Routes>

        </main>

        {location.pathname !== "/login" &&
          location.pathname !== "/signup" &&
          location.pathname !== "/admin" &&
          location.pathname !== "/orders" &&
          <Footer />}

      </div>
    </>

  )
}

export default App