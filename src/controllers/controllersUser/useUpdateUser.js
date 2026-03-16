import User from "../../models/modelUser.js";
import bcrypt from "bcryptjs";

async function useUpdateUser(req, res) {

try{
    const { id_user } = req.params;
    const { name_user, email_user, category_user, password_user } = req.body;
    
const user = await User.findByPk(id_user)
if(!user){
    res.status(400).json({message: 'usuario nao encontrado!...'})
}

let passwordhash
if(password_user){
    passwordhash = await bcrypt.hash(password_user, 10);
}

await user.update({
    name_user:name_user || user.name_user,
    email_user:email_user || user.email_user,
    category_user:category_user|| user.category_user,
    password_user:passwordhash|| user.password_user
})
res.status(200).json({
  message: "Usuário atualizado com sucesso",
  Nome: user.name_user,
  Email: user.email_user,
  Categoria: user.category_user,
});


}
catch(error){
    console.error(error)
    res.status(400).json({
      message: "erro ao atualizar usuário",
      error
    });

}
    
}
export default useUpdateUser