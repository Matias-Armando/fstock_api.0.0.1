import jwt from "jsonwebtoken"
import User from "../../models/modelUser.js"
import bcrypt from "bcryptjs"

async function useLoginUser(req, res) {

    try{

        const {email_user, password_user} = req.body
        const user = await User.findOne({where: {email_user}})
        if(!user){
           return res.status(400).json({
                message: 'Email ou Senha Invalida'
            })
        }
        const isValidPassword = await bcrypt.compare(password_user, user.password_user)
        if(!isValidPassword){
            return res.status(400).json({
              message: "Email ou Senha Invalida",
            }); 
        }
        const token = jwt.sign({
            ID: user.id_user, Categoria: user.category_user },
            process.env.API_KEY,
        
        {expiresIn:'1h'});

        res.status(200).json({
          message: "seja bem vindo",
          users: {
            Nome: user.name_user,
            Email: user.email_user,
            Categoria: user.category_user,
          },
          token
        });

    }


    catch(error){
        console.error(error)
        res.status(400).json({
            message: 'erro ao fazer login', error
        })

    }
}

export default useLoginUser