import img1 from "../assets/img-1.webp";
import img2 from "../assets/img-2.webp"
import banner from "../assets/banner.webp"

import { useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";


const Home = () => {
    const navigate = useNavigate()
    const { productList } = useSelector((state) => state.products)

    return (
        <>
            <div className="pt-[90px]">
                <div className="flex gap-6 bg-gray-100 p-2 m-5 ">
                    <img src="https://rukminim2.flixcart.com/fk-p-flap/3240/540/image/95a49a17583a0ae7.jpg?q=60" alt="" />
                </div>

                <h1 className="text-2xl font-bold ml-10 mt-5">Mobile phones</h1>
                <div>

                    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4 p-5 ml-4 cursor-pointer">
                        {productList
                            .filter((product) => product.category === "Mobile")
                            .slice(0, 10)
                            .map((product) => (
                                <div key={product._id}
                                    onClick={() => navigate(`/products/${product._id}`)} className="w-full rounded-2xl border border-gray-100 overflow-hidden hover:border-gray-300 transition shadow-sm">


                                    <div className="bg-gray-50 h-40 flex items-center justify-center">
                                        <img src={product.image} alt={product.title} className="h-32 object-contain" />
                                    </div>


                                    <div className="p-3">
                                        <h3 className="text-sm font-medium text-gray-900 mb-2 leading-snug line-clamp-2">
                                            {product.title}
                                        </h3>

                                        <div className="flex items-center justify-between mt-3">
                                            <p className="text-lg font-semibold text-gray-900">
                                                <span className="text-xs text-green-500 font-normal">Price </span>
                                                ₹{product.price}
                                            </p>

                                        </div>
                                    </div>

                                </div>
                            ))}
                    </div>

                    <div className="flex gap-6 p-2 ml-4">
                        <img src={img1} alt="" className="max-w-180 p-4 rounded" />
                        <img src={img2} alt="" className="max-w-180 p-4" />
                    </div>

                    <h1 className="text-2xl font-bold ml-10 mt-5">Laptops</h1>
                    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4 p-5 ml-4">
                        {productList.filter((product) => product.category === "Laptop")
                            .slice(0, 10)
                            .map((product) => {
                                return (
                                    <div key={product._id} className="w-full rounded-2xl border border-gray-100 overflow-hidden hover:border-gray-300 transition shadow-sm">
                                        <div className="bg-gray-50 h-40 flex items-center justify-center">
                                            <img src={product.image} className="h-32 object-contain" />
                                        </div>

                                        <div className="p-3">
                                            <h3 className="text-sm font-medium text-gray-900 mb-2 leading-snug line-clamp-2">
                                                {product.title}
                                            </h3>

                                            <div className="flex items-center justify-between mt-3">
                                                <p className="text-lg font-semibold text-gray-900">
                                                    <span className="text-xs text-green-500 font-normal">Price </span>
                                                    ₹{product.price}
                                                </p>
                                            </div>
                                        </div>

                                    </div>
                                )
                            })}
                    </div>

                    <div className="m-5">
                        <img src={banner} alt="" className="max-h-120 w-full" />
                    </div>

                </div>
            </div>
        </>

    )
}

export default Home