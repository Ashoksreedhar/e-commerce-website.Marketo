import { useState, useEffect } from "react"
import { useNavigate } from "react-router-dom"
import { useSelector, useDispatch } from "react-redux"
import { addProduct, updateProduct } from "../../store/features/productSlice"
import { getOrder, orderStatus } from "../../store/features/orderSlice"


const Dashboard = () => {

    const navigate = useNavigate()
    const dispatch = useDispatch()
    const { loading, error, selectedProduct, } = useSelector((state) => state.products)
    const { user, token } = useSelector((state) => state.auth)
    const { orderList } = useSelector((state) => state.order)
    const [image, setImageUrl] = useState("")
    const [data, setData] = useState({
        title: "",
        brand: "",
        category: "",
        price: "",
        stock: "",
        description: ""
    })
    console.log(data);

    useEffect(() => {
        if (!token) {
            navigate("/login")
            return
        }
        if (user?.role != "admin") {
            navigate("/")
            return
        }
        dispatch(getOrder())
        if (selectedProduct) {
            setData({
                title: selectedProduct.title,
                brand: selectedProduct.brand,
                category: selectedProduct.category,
                price: selectedProduct.price,
                stock: selectedProduct.stock,
                description: selectedProduct.description
            })
            setImageUrl(selectedProduct.image)
        }
    }, [selectedProduct], token)


    const productHandle = (e) => {
        const { name, value } = e.target
        setData({ ...data, [name]: value })
    }

    const handleSubmit = async () => {
        const productData = { ...data, image }
        console.log("selectedProduct:", selectedProduct)
        if (selectedProduct) {
            await dispatch(updateProduct({ id: selectedProduct._id, productData }))
            // dispatch(clearSelected())
            setData({ title: "", brand: "", category: "", price: "", stock: "", discription: "" })
            setImageUrl("")
        } else {
            dispatch(addProduct(productData))
        }
    }
    const handleStatusChange = (id, status) => {
        dispatch(orderStatus({ id, status }))
    }

    return (

        <>
            <div className="bg-slate-300">
                <div className="min-h-screen bg-gray-00 p-6">
                    <div className="max-w-4xl mx-auto">

                       
                        <div className="mb-6">
                            <h1 className="text-2xl font-semibold text-white">Add product</h1>
                            <p className="text-sm text-gray-500 mt-1">Fill in the details below to add a new product.</p>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">

                            <div className="bg-gray-700 border border-gray-00 rounded-xl p-5">
                                <p className="text-xs font-semibold tracking-widest text-gray-400 uppercase mb-4">
                                    Basic info
                                </p>

                                <div className="mb-4">
                                    <label className="block text-sm text-gray-600 mb-1">Product title</label>
                                    <input
                                        type="text" name="title" value={data.title} onChange={productHandle}
                                        placeholder="e.g. Nike Air Max 270"
                                        className="w-full px-3 py-2 text-sm border border-gray-200 rounded-lg bg-gray-50 text-gray-900 placeholder-gray-400 focus:outline-none focus:border-gray-400"
                                    />
                                </div>

                                <div className="mb-4">
                                    <label className="block text-sm text-gray-600 mb-1">Brand</label>
                                    <input
                                        type="text" name="brand" value={data.brand} onChange={productHandle}
                                        placeholder="e.g. Nike"
                                        className="w-full px-3 py-2 text-sm border border-gray-200 rounded-lg bg-gray-50 text-gray-900 placeholder-gray-400 focus:outline-none focus:border-gray-400"
                                    />
                                </div>

                                <div>
                                    <label className="block text-sm text-gray-600 mb-1">Category</label>
                                    <input
                                        type="text" name="category" value={data.category} onChange={productHandle}
                                        placeholder="e.g. Footwear"
                                        className="w-full px-3 py-2 text-sm border border-gray-200 rounded-lg bg-gray-50 text-gray-900 placeholder-gray-400 focus:outline-none focus:border-gray-400"
                                    />
                                </div>
                            </div>

                          
                            <div className="bg-gray-700 border border-gray-00 rounded-xl p-5">
                                <p className="text-xs font-semibold tracking-widest text-gray-400 uppercase mb-4">
                                    Pricing & stock
                                </p>

                                <div className="mb-4">
                                    <label className="block text-sm text-gray-600 mb-1">Price (₹)</label>
                                    <input
                                        type="number" name="price" value={data.price} onChange={productHandle}
                                        placeholder="0"
                                        min="0"
                                        className="w-full px-3 py-2 text-sm border border-gray-200 rounded-lg bg-gray-50 text-gray-900 placeholder-gray-400 focus:outline-none focus:border-gray-400"
                                    />
                                </div>

                                <div>
                                    <label className="block text-sm text-gray-600 mb-1">Stock quantity</label>
                                    <input
                                        type="number" name="stock" value={data.stock} onChange={productHandle}
                                        placeholder="0"
                                        min="0"
                                        className="w-full px-3 py-2 text-sm border border-gray-200 rounded-lg bg-gray-50 text-gray-900 placeholder-gray-400 focus:outline-none focus:border-gray-400"
                                    />
                                </div>

                                <div>
                                    <label className="block text-sm text-gray-600 mb-1 mt-2">Description</label>
                                    <input
                                        type="text" name="description" value={data.description} onChange={productHandle}
                                        placeholder="type...."
                                        min="0"
                                        className="w-full h-15 px-3 py-2 text-sm border border-gray-200 rounded-lg bg-gray-50 text-gray-900 placeholder-gray-400 focus:outline-none focus:border-gray-400"
                                    />
                                </div>
                            </div>
                        </div>

                      
                        <div className="bg-gray-700 border border-gray-00 rounded-xl p-5 mb-5">
                            <p className="text-xs font-semibold tracking-widest text-gray-400 uppercase mb-4">
                                Product image (URL)
                            </p>

                            <div className="flex items-center gap-3">
                              
                                <div className="w-11 h-11 flex-shrink-0 rounded-lg border border-gray-200 bg-gray-100 overflow-hidden flex items-center justify-center">
                                    {image ? (
                                        <img
                                            src={image}
                                            alt="preview"
                                            className="w-full h-full object-cover"
                                            onError={(e) => { e.target.style.display = "none" }}
                                        />
                                    ) : (
                                        <svg className="w-5 h-5 text-gray-400" fill="none" stroke="currentColor" strokeWidth={1.5} viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 15.75l5.159-5.159a2.25 2.25 0 013.182 0l5.159 5.159m-1.5-1.5l1.409-1.409a2.25 2.25 0 013.182 0l2.909 2.909M3.75 20.25h16.5a1.5 1.5 0 001.5-1.5V6a1.5 1.5 0 00-1.5-1.5H3.75A1.5 1.5 0 002.25 6v12.75c0 .828.672 1.5 1.5 1.5z" />
                                        </svg>
                                    )}
                                </div>

                                <input
                                    type="url"
                                    value={image}
                                    onChange={(e) => setImageUrl(e.target.value)}
                                    placeholder="https://example.com/image.jpg"
                                    className="flex-1 px-3 py-2 text-sm border border-gray-200 rounded-lg bg-gray-50 text-gray-900 placeholder-gray-400 focus:outline-none focus:border-gray-400"
                                />
                            </div>
                        </div>

                       
                        <div className="flex justify-end gap-3">
                            <button onClick={() => {
                                setData({ title: "", brand: "", category: "", price: "", stock: "" })
                                setImageUrl("")
                            }} className="px-5 py-2.5 text-sm border border-gray-200 rounded-lg text-gray-700 hover:bg-gray-100 transition">
                                Discard
                            </button>
                            <button onClick={handleSubmit} disabled={loading} className="px-5 py-2.5 text-sm bg-gray-900 text-white rounded-lg hover:bg-gray-700 transition">
                                {loading ? "saving...." : "Save product"}
                            </button>
                        </div>


                        <div className="mt-5">
                            <h2 className="text-2xl font-bold text-white mb-4">All Orders</h2>
                            {orderList?.map((order) => (
                                <div key={order._id} className="border rounded-xl shadow-md mb-4 overflow-hidden bg-white">
                                    <div className="bg-gray-100 px-5 py-3 flex justify-between items-center">
                                        <div>
                                            <p className="text-xs text-gray-400">Order ID</p>
                                            <p className="text-sm font-medium text-gray-700">{order._id}</p>
                                        </div>
                                        <p className="text-green-600 font-bold">₹{order.totalPrice}</p>
                                      
                                        <select
                                            value={order.status}
                                            onChange={(e) => handleStatusChange(order._id, e.target.value)}
                                            className="px-3 py-1 text-sm border rounded-lg"
                                        >
                                            <option value="pending">Pending</option>
                                            <option value="processing">Processing</option>
                                            <option value="shipped">Shipped</option>
                                            <option value="delivered">Delivered</option>
                                            <option value="cancelled">Cancelled</option>
                                        </select>
                                    </div>
                                    <div className="px-5 py-4">
                                        {order.products.map((item) => (
                                            <div key={item.productId?._id} className="flex items-center gap-4 py-2 border-b last:border-0">
                                                <img src={item.productId?.image} alt={item.productId?.title} className="w-12 h-12 object-contain rounded border" />
                                                <div className="flex-1">
                                                    <p className="font-medium">{item.productId?.title}</p>
                                                    <p className="text-sm text-gray-500">Qty: {item.quantity}</p>
                                                </div>
                                                <p className="font-bold">₹{item.productId?.price}</p>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            ))}
                        </div>



                    </div>
                </div>

            </div>
        </>

    )
}

export default Dashboard