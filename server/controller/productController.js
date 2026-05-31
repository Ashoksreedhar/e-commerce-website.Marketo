import productModel from "../model/productModels.js";


//-------------------------Admin produc Add------------------------>
export const productAdd = async (req, res) => {
    const { title, brand, category, price, stock, image } = req.body
    try {
        if (!title || !brand || !category || !price || !stock || !image) {
            return res.json({ error: "Required filed missing" })
        }
        const product = await productModel.create({
            title, brand, category, price, stock, image
        })
        res.json({ message: "Product create successfully", product })
        // console.log(products);
    } catch (error) {
        res.json({ error: error.message })
    }
}


//<---------------------All products--------------------->
export const allproducts = async (req, res) => {
    try {
        const { search, category, sort } = req.query
        let query = {}

        if (search) {
            query.$or = [
                {
                    title: {
                        $regex: search,
                        $options: "i"
                    }
                },
                {
                    category: {
                        $regex: search,
                        $options: "i"

                    }
                },
                {
                    brand: {
                        $regex: search,
                        $options: "i"
                    }
                }
            ]
        }
        if (category) {
            query.category = category
        }
        let products =  productModel.find(query)

        if (sort === "lowtohigh") {
            products = products.sort({ price: 1 })
        }
        if (sort === "hightolow") {
            products = products.sort({ price: - 1 })
        }
        const result = await products
        res.json({ products: result })
    } catch (error) {
        res.json({ error: error.message })
    }
}

//<-------------------Products update-------------------->
export const productUpdate = async (req, res) => {
    try {
        const updateId = req.params.id
        const update = await productModel.findByIdAndUpdate(
            updateId,
            req.body,
            { returnDocument: 'after' }
        )
        res.json({ message: "update successfully", update })
    } catch (error) {
        res.json({ error: error.message })
    }
}


//<---------------product delete----------------->
export const productDelete = async (req, res) => {
    try {
        const deleteId = req.params.id
        await productModel.findByIdAndDelete(deleteId)
        res.json({ message: "Product deleted successfuly" })
    } catch (error) {
        res.json({ error: error.message })
    }
}
