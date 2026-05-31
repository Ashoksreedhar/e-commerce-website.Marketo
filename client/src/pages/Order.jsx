import { useEffect } from "react"
import { useNavigate } from "react-router-dom"
import { useDispatch, useSelector } from "react-redux"
import { getOrder, orderCancel } from "../store/features/orderSlice"

const Orders = () => {
    const navigate = useNavigate()
    const dispatch = useDispatch()
    const { orderList, loading, error, message } = useSelector((state) => state.order)

    useEffect(() => {
        const token = localStorage.getItem("token")
        if (!token) {
            navigate("/login")
        } else {
            dispatch(getOrder())
        }
    }, [navigate])

    const handleCancel = (id) => {
        dispatch(orderCancel(id))
    }

    if (loading) return <p>Loading...</p>
    if (error) return <p className="text-red-500">{error}</p>

    return (
        <div className="min-h-screen p-5 max-w-4xl mx-auto pt-[100px]">
            <h1 className="text-2xl font-bold mb-5">My Orders</h1>

            {message && <p className="text-green-500 mb-3">{message}</p>}

            {orderList.length === 0 ? (
                <div className="text-center py-20">
                    <p className="text-gray-400 text-lg">No orders found!</p>
                </div>
            ) : (
                orderList.map((order) => (

                    <div key={order._id} className="border rounded-xl shadow-md mb-6 overflow-hidden">

                       
                        <div className="bg-gray-100 px-5 py-3 flex justify-between items-center">
                            <div>
                                <p className="text-xs text-gray-400">Order ID</p>
                                <p className="text-sm font-medium text-gray-700">{order._id}</p>
                            </div>
                            <div className="text-right">
                                <p className="text-xs text-gray-400">Total</p>
                                <p className="text-green-600 font-bold">₹{order.totalPrice}</p>
                            </div>
                            <div>
                                <span className={`px-3 py-1 rounded-full text-xs font-semibold
                            ${order.status === "pending" ? "bg-yellow-100 text-yellow-600" : ""}
                            ${order.status === "processing" ? "bg-blue-100 text-blue-600" : ""}
                            ${order.status === "shipped" ? "bg-purple-100 text-purple-600" : ""}
                            ${order.status === "delivered" ? "bg-green-100 text-green-600" : ""}
                            ${order.status === "cancelled" ? "bg-red-100 text-red-600" : ""}
                        `}>
                                    {order.status}
                                </span>
                            </div>
                        </div>

                        
                        <div className="px-5 py-4">
                            {order.products.map((item) => (
                                <div key={item.productId?._id}
                                    className="flex items-center gap-4 py-3 border-b last:border-0"
                                >
                                    
                                    <img
                                        src={item.productId?.image}
                                        alt={item.productId?.title}
                                        className="w-16 h-16 object-contain rounded-lg border"
                                    />

                                    
                                    <div className="flex-1">
                                        <p className="font-medium text-gray-800">{item.productId?.title}</p>
                                        <p className="text-sm text-gray-500">Qty: {item.quantity}</p>
                                    </div>

                                    
                                    <p className="font-bold text-gray-800">₹{item.productId?.price}</p>
                                </div>
                            ))}
                        </div>

                        
                        {order.status !== "delivered" && order.status !== "cancelled" && (
                            <div className="px-5 py-3 bg-gray-50 flex justify-end">
                                <button
                                    onClick={() => handleCancel(order._id)}
                                    className="px-4 py-2 bg-red-500 text-white text-sm rounded-lg hover:bg-red-600 transition"
                                >
                                    Cancel Order
                                </button>
                            </div>
                        )}

                    </div>
                ))
            )}
        </div>
    )
}

export default Orders