import Products from "../../models/modelProducts.js";


async function useListProducts(req, res) {

    try{
        const products = await Products.findAll({
            attributes: ['id_product', 'name_product', 'description_product', 'price_product', 'createdAt', 'updatedAt', 'avatar_product']
        })
        return res.status(200).json({list_products: products
        })

    }
    catch(error){
        console.error('erro ao listar produtos', error)
        return res.status(400).json({message: 'erro ao listar produtos', error})
    }
    
}
export default useListProducts