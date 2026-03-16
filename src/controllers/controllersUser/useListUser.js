import User from "../../models/modelUser.js";

async function useListUsers(req, res) {
    try{
const users = await User.findAll({
    attributes: ['id_user','name_user', 'email_user', 'category_user', 'createdAt', 'updatedAt']
})
res.status(200).json({list_users: users})
 } catch(error){
        console.error('erro ao listar users', error)
        res.status(400).json({message: 'erro ao listar usuarios', error})
    }
    
}

export default useListUsers