import { Link } from 'react-router-dom'
import { IoPerson } from "react-icons/io5";
import { MdShoppingCart } from "react-icons/md";
import { IoSearch } from "react-icons/io5";
import { FaArrowCircleLeft } from "react-icons/fa";
import { FaArrowCircleRight } from "react-icons/fa";
import { FaShopify } from "react-icons/fa6";
import { FaBagShopping } from "react-icons/fa6"

import { useSelector, useDispatch } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { useState } from 'react';
import { allProducts } from '../store/features/productSlice';


const Navbar = () => {
  const navigate = useNavigate()
  const dispatch = useDispatch()
  const { user } = useSelector((state) => state.auth)
  const [search, setSearch] = useState("")

  const searchHandle = () => {
    dispatch(allProducts({ search }))
    navigate("/products")
  }

  const handleChange = (e) => {
    const value = e.target.value;
    setSearch(value);

    if (value === "") {
      dispatch(allProducts());
    }
  }
  return (

    <div className='fixed top-0 left-0 w-full z-50 bg-white shadow-md h-[80px] flex items-center justify-between px-10'>

      <div className='flex items-center gap-6'>


        <span className='flex gap-3 text-blue-500 text-2xl'>
          <Link to={'/'}>
            <FaArrowCircleLeft className='hover:text-blue-700 transition' />
          </Link>

          <Link to={'/products'}>
            <FaArrowCircleRight className='hover:text-blue-700 transition' />
          </Link>
        </span>
       <div className="flex items-center gap-3 cursor-pointer">
    <div className="w-9 h-9 bg-blue-500 rounded-lg flex items-center justify-center">
        <FaBagShopping className="text-white text-xl" />
    </div>
    <span className="text-2xl font-medium tracking-tight">
        Marke<span className="text-blue-500">to</span>
    </span>
</div>
      </div>


      <div className='relative w-full max-w-xl mx-10'>

        <input value={search} onChange={handleChange}
          className='w-full h-[40px] bg-gray-100 rounded-full pl-5 pr-12 outline-none border border-transparent focus:border-blue-400'
          type="text"
          placeholder='Search products...'
        />

        <IoSearch onClick={searchHandle}
          size={22}
          className='text-blue-500 absolute right-4 top-1/2 -translate-y-1/2 cursor-pointer'
        />
      </div>


      <div className='flex items-center gap-8'>


        <div className='flex items-center gap-2 text-gray-700 font-medium'>

          <IoPerson size={24} className='text-blue-500' />

          <div className='flex gap-1'>
            <Link
              to={'/login'}
              className='hover:text-blue-500 transition'
            >
              SignIn
            </Link>

            <span>/</span>

            <Link
              to={'/signup'}
              className='hover:text-blue-500 transition'
            >
              SignUp
            </Link>
          </div>
        </div>


        <Link
          to={'/cart'}
          className='flex items-center gap-2 text-gray-700 font-medium hover:text-blue-500 transition'
        >
          <MdShoppingCart size={24} className='text-blue-500' />
          Cart
        </Link>


        <Link
          to={'/orders'}
          className='flex items-center gap-2 text-gray-700 font-medium hover:text-blue-500 transition'
        >
          <FaShopify size={22} className='text-blue-500' />
          Orders
        </Link>
        {user?.role === "admin" && (
          <Link to={'/admin'} className='flex items-center gap-2 text-red-500 font-bold hover:text-blue-500 transition'>AdminPanel</Link>
        )}

      </div>
    </div>
  )
}

export default Navbar