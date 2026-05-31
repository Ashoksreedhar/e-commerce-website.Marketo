import { useSelector, useDispatch } from "react-redux";
import ProductCard from "../components/ProductCard";
import { useEffect, useState } from "react";
import { allProducts } from "../store/features/productSlice";

const AllProducts = ({ isAdmin }) => {

  const [category, setCategory] = useState("");
  const [sort, setSort] = useState("")

  const dispatch = useDispatch()
  const { productList, loading, error } = useSelector((state) => state.products);

  useEffect(() => {
    dispatch(allProducts({ category, sort }));
  }, [category, sort])

  if (loading) return <p className="text-center mt-10">Loading...</p>
  if (error) return <p className="text-center text-red-500 mt-10">Error: {error}</p>

  return (
    <div className="flex gap-6 p-6 bg-gray-50 min-h-screen pt-[100px]">

     
      <div className="w-64 flex-shrink-0">
        <div className="bg-white shadow-md rounded-2xl p-5 sticky top-6">

          <h2 className="text-lg font-bold text-blue-600 mb-5 pb-3 border-b">
            🔍 Filter Products
          </h2>

       
          <div className="mb-6">
            <label className="block text-sm font-semibold text-gray-600 mb-3">
              Category
            </label>
            <div className="flex flex-col gap-2">
              {[
                { value: "", label: "All Products" },
                { value: "Mobile", label: "📱 Mobile" },
                { value: "Laptop", label: "💻 Laptop" },
                { value: "Clothes", label: "👕 Clothes" },
              ].map((cat) => (
                <button
                  key={cat.value}
                  onClick={() => setCategory(cat.value)}
                  className={`text-left px-4 py-2 rounded-xl text-sm font-medium transition
                    ${category === cat.value
                      ? "bg-blue-500 text-white shadow"
                      : "bg-gray-100 text-gray-600 hover:bg-blue-50 hover:text-blue-500"
                    }`}
                >
                  {cat.label}
                </button>
              ))}
            </div>
          </div>

         
          <div className="mb-6">
            <label className="block text-sm font-semibold text-gray-600 mb-3">
              Sort By Price
            </label>
            <div className="flex flex-col gap-2">
              {[
                { value: "", label: "Default" },
                { value: "lowtohigh", label: "↑ Low → High" },
                { value: "hightolow", label: "↓ High → Low" },
              ].map((option) => (
                <button
                  key={option.value}
                  onClick={() => setSort(option.value)}
                  className={`text-left px-4 py-2 rounded-xl text-sm font-medium transition
                    ${sort === option.value
                      ? "bg-blue-500 text-white shadow"
                      : "bg-gray-100 text-gray-600 hover:bg-blue-50 hover:text-blue-500"
                    }`}
                >
                  {option.label}
                </button>
              ))}
            </div>
          </div>

        
          <button
            onClick={() => { setCategory(""); setSort("") }}
            className="w-full py-2 bg-red-50 text-red-500 rounded-xl text-sm font-medium hover:bg-red-100 transition"
          >
            Reset Filters
          </button>

        </div>
      </div>

     
      <div className="flex-1">

      
        <h2 className="text-2xl font-bold text-gray-800 mb-4">
          All Products
        </h2>

        <div className="grid grid-cols-4 gap-5 mb-10">
          {productList
            .filter((p) => p.category === "Mobile" || p.category === "Laptop")
            .map((product) => (
              <ProductCard
                key={product._id}
                product={product}
                isAdmin={isAdmin}
                dispatch={dispatch}
              />
            ))}
        </div>

        
        <h2 className="text-2xl font-bold text-gray-800 mb-4">
          Clothes
        </h2>

        <div className="grid grid-cols-4 gap-5">
          {productList
            .filter((p) => p.category === "Clothes")
            .map((product) => (
              <ProductCard
                key={product._id}
                product={product}
                isAdmin={isAdmin}
                dispatch={dispatch}
              />
            ))}
        </div>

      </div>

    </div>
  )
}

export default AllProducts