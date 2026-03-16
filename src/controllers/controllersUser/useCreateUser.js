import User from '../../models/modelUser.js'
import bcrypt from "bcryptjs";


async function useCreateUser(req, res) {
  try{
    const { name_user, email_user, category_user, password_user } = req.body;
    const passwordhash = await bcrypt.hash(password_user, 10);
    const avatar_user = req.file ? req.file.path : null;

    const newUser = await User.create({
      name_user,
      email_user,
      category_user,
      password_user: passwordhash,
      avatar_user,
      
    });

    res.status(201).json({
      message: "Usuário criado com sucesso",
      user: {
        ID: newUser.id_user,
        Nome: newUser.name_user,
        Email: newUser.email_user,
        Categoria: newUser.category_user,
        Avatar: newUser.avatar_user,
      },
    });
  } catch(erro){
    console.error("Erro ao criar usuário:", erro);
    res.status(400).json({ message: "Erro ao criar usuário", error: erro.message });
  }
}

export default useCreateUser;
