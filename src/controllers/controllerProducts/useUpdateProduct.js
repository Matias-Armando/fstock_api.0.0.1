import Products from "../../models/modelProducts.js";

async function useUpdateProducts(req, res) {

    try{
        const { id_product } = req.params;
        const { name_product, description_product, price_product } = req.body;

        const product = await Products.findByPk(id_product)
        if(!product){
            return res.status(400).json({message: 'produto nao encontrado!...'})
        }
        await product.update({
            name_product:name_product || product.name_product,
            description_product:description_product || product.description_product,
            price_product:price_product || product.price_product
        })
        return res.status(200).json({message: 'produto atualizado com sucesso...'})

    }
    catch(error){
        console.error('erro ao atualizar produto', error)
        return res.status(400).json({message: 'erro ao atualizar produto', error})
    }
    
}

export default useUpdateProducts;