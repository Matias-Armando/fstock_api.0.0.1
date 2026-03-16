import Products from "../../models/modelProducts.js"

async function useDeleteProducts(req, res) {

    
    try{
        const deletedProduct= await Products.destroy({where:{id_product:req.params.id_product}})
        if(!deletedProduct){
           return  res.status(400).json({message: 'erro ao deletar produto'});
        }
       return res.status(200).json({ message: "produto deletado com sucesso..." });

    }
    catch(error){
        console.error('produto nao encontrado', error)
      return res.status(400).json({message: 'produto nao encontrado'})   
    }
    
}
export default useDeleteProducts