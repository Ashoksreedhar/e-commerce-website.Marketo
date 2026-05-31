import { useEffect } from "react"
import { useParams, useNavigate } from "react-router-dom"

import { toast } from "react-toastify"

import { selectProductById } from "../store/features/productSlice"
import { addToCart } from "../store/features/cartSlice"
import { productOrder } from "../store/features/orderSlice"
import { useSelector, useDispatch } from "react-redux"

const ProductDeatils = () => {

  const navigate = useNavigate()
  const { id } = useParams()
  const dispatch = useDispatch()
  const { selectedProduct } = useSelector((state) => state.products)

  useEffect(() => {
    dispatch(selectProductById(id))
  }, [id])

  const handleAdd = () => {
    const token = localStorage.getItem("token")
    if (!token) {
      navigate("/login")
      return
    }
    dispatch(addToCart(selectedProduct))
    toast.success("Add to cart")
  }

  const handleBuy = async () => {
    const token = localStorage.getItem("token")
    if (!token) {
      navigate("/login")
      return
    }
    const products = [{
      productId: selectedProduct._id,
      quantity: 1
    }]
    const result = await dispatch(productOrder(products))
    if (productOrder.fulfilled.match(result)) {

    }
  }

  return (
    <>

      <div className="min-h-screen bg-gray-100 pt-28 px-6">
 
        <div className="max-w-6xl mx-auto bg-white rounded-3xl shadow-lg overflow-hidden grid grid-cols-1 md:grid-cols-2 gap-10 p-10">

         
          <div className="flex items-center justify-center bg-gray-50 rounded-2xl p-8">

           
            <img
              src={selectedProduct?.image}
              alt={selectedProduct?.title}
              className="w-full max-w-md h-[400px] object-contain hover:scale-105 transition duration-300"
            />
          </div>

          
          <div className="flex flex-col justify-center">

           
            <h1 className="text-4xl font-bold text-gray-800 mb-5">
              {selectedProduct?.title}
            </h1>

           
            <p className="text-3xl font-bold text-blue-500 mb-5">
              ₹{selectedProduct?.price}
            </p>

           
            <p className="text-gray-500 leading-7 mb-8">
              {selectedProduct?.description ||
                "Premium quality product with modern design and excellent performance. Perfect choice for your daily needs."}
            </p>

          
            <div className="flex items-center gap-2 mb-8">

              <span className="text-yellow-400 text-xl">
                ★ ★ ★ ★ ★
              </span>

              <span className="text-gray-500 text-sm">
                (4.8 Reviews)
              </span>
            </div>

           
            <div className="flex gap-5">

           
              <button
                onClick={handleAdd}
                className="bg-blue-500 hover:bg-blue-600 transition text-white px-8 py-3 rounded-xl font-semibold shadow-md"
              >
                Add To Cart
              </button>

              
              <button
                onClick={handleBuy}
                className="bg-gray-800 hover:bg-black transition text-white px-8 py-3 rounded-xl font-semibold shadow-md"
              >
                Buy Now
              </button>
            </div>

           
            <div className="mt-10 border-t pt-6 space-y-3 text-gray-600">

              <p>✔ Free Delivery Available</p>

              <p>✔ Cash On Delivery Supported</p>

              <p>✔ 7 Days Easy Return Policy</p>
            </div>
          </div>
        </div>
      </div>



    </>

  )
}

export default ProductDeatils