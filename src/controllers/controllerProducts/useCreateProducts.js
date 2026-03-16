import Products from "../../models/modelProducts.js";

async function useCreateProducts(req, res) {
    try{
        const { name_product, price_product, description_product, stock_product, sku, is_active } = req.body;
        const avatar_product = req.file ? req.file.path : null;

        const newProduct = await Products.create({
            name_product,
            price_product,
            description_product,
            stock_product,
            sku,
            is_active,
            avatar_product
        });
        res.status(201).json({ message: "Produto criado com sucesso", product: newProduct });
    }
    
    catch(erro){
        console.error("Erro ao criar produto:", erro);
        res.status(400).json({ message: "Erro ao criar produto", error: erro.message });
    }
}

export default useCreateProducts;