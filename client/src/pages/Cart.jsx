import { useSelector, useDispatch } from "react-redux"
import { removeFromCart, increaseQuantity, decreaseQuantity, clearCart } from "../store/features/cartSlice"

const Cart = () => {
  const dispatch = useDispatch()
  const { cartItems, totalPrice } = useSelector((state) => state.cart)
  return (

    <>
      <div className="max-w-3xl mx-auto p-6 pt-[100px]">
        <h1 className="text-2xl font-bold mb-6">My Cart 🛒</h1>

        {cartItems.length === 0 ? (
          <div className="flex flex-col items-center justify-center h-64 text-gray-400">
            <p className="text-6xl mb-4">🛒</p>
            <p className="text-xl">Cart empty</p>
          </div>
        ) : (
          <>
            {cartItems.map((item) => (
              <div key={item._id} className="flex items-center gap-4 border-b py-4">

                <img src={item.image} alt="" className="w-24 h-24 object-contain bg-gray-50 rounded-lg p-1" />

                <div className="flex-1">
                  <h2 className="text-sm font-semibold text-gray-800">Product Name: {item.title}</h2>
                  <p className="text-green-600 font-bold mt-1">Price: ₹{item.price}</p>
                  <p className="text-gray-500 text-xs mt-1">Quantity: ({item.quantity})</p>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    onClick={() => dispatch(decreaseQuantity(item._id))}
                    className="w-8 h-8 bg-red-500 text-white rounded-full flex items-center justify-center hover:bg-red-600"
                  >-</button>
                  <button
                    onClick={() => dispatch(increaseQuantity(item._id))}
                    className="w-8 h-8 bg-green-500 text-white rounded-full flex items-center justify-center hover:bg-green-600"
                  >+</button>
                  <button
                    onClick={() => dispatch(removeFromCart(item._id))}
                    className="text-red-400 hover:text-red-600 text-xl ml-2"
                  >🗑️</button>
                </div>

              </div>
            ))}

            <div className="flex justify-between items-center mt-6 pt-4 border-t">
              <h2 className="text-xl font-bold text-gray-800">Total: ₹{totalPrice}</h2>
              <div className="flex gap-3">
                <button
                  onClick={() => dispatch(clearCart())}
                  className="border border-red-400 text-red-500 px-4 py-2 rounded-lg hover:bg-red-50"
                >Clear Cart</button>
              </div>
            </div>
          </>
        )}
      </div>
    </>

  )
}

export default Cart