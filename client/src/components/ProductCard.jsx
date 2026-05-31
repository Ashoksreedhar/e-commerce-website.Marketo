import { useNavigate } from "react-router-dom"
import { selectProduct, deleteProduct } from "../store/features/productSlice"

const ProductCard = ({ product, isAdmin, dispatch }) => {
    const navigate = useNavigate()

    return (
        <div
            onClick={() => navigate(`/products/${product._id}`)}
            className="flex flex-col items-center text-center cursor-pointer"
        >
            <div className="w-full h-48 overflow-hidden mb-3 flex items-center justify-center">
                <img src={product.image} alt="" className="w-full h-full object-contain" />
            </div>
            <h2 className="text-sm font-medium text-blue-500">{product.title}</h2>
            <p className="text-sm mt-1">
                <span className="text-green-600 text-xs">Price</span>
                <span className="font-bold">{product.price}</span>
            </p>
            <p className="text-sm mt-1">
                <span className="font-bold">Brand : </span>
                <span className="text-green-600 text-xs">{product.brand}</span>
            </p>

            {isAdmin && (
                <div className="flex gap-2">
                    <button
                        onClick={(e) => {
                            e.stopPropagation()
                            dispatch(selectProduct(product))
                        }}
                        className="mt-2 px-3 py-1 text-xs bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition"
                    >
                        Edit
                    </button>
                    <button
                        onClick={(e) => {
                            e.stopPropagation()
                            dispatch(deleteProduct(product._id))
                        }}
                        className="mt-2 px-3 py-1 text-xs bg-red-600 text-white rounded-lg hover:bg-red-700 transition"
                    >
                        Delete
                    </button>
                </div>
            )}
        </div>
    )
}

export default ProductCard