import User from "../../models/modelUser.js";

async function useDeletedUser(req, res) {

    try{

        const deleted = await User.destroy({where: {id_user:req.params.id_user}})

        if(!deleted){
            res.status(400).json({message: 'erro ao deletar usuario'})
        }

        res.status(200).json({ message: "usuario deletado com sucesso..." });

    }
    catch(error){
        console.error('usuario nao encontrado', error)
        res.status(400).json({message: 'usuario nao encontrado'})

    }
    
}

export default useDeletedUser