import jwt from "jsonwebtoken";
import User from "../models/modelUser.js";

async function Auth(req, res, next) {
  try {
    const authHeader = req.headers.authorization;

    if (!authHeader) {
      return res.status(401).json({ message: "Token não fornecido" });
    }

    // AQUI ESTÁ O SEGREDO:
    // .split(' ') divide "Bearer eyJ..." em ["Bearer", "eyJ..."]
    // O [1] pega apenas a segunda parte (o código)
    const token = authHeader.split(" ")[1];

    if (!token) {
      return res.status(401).json({ message: "Formato do token inválido" });
    }

    
    const decoded = jwt.verify(token, process.env.API_KEY);

    // Agora que o token foi verificado, buscamos o 'ID' (que definimos no Login)
    const user = await User.findByPk(decoded.ID);

    if (!user) {
      return res.status(401).json({ message: "Usuário não encontrado" });
    }

    req.user = {
      ID: user.id_user,
      Email: user.email_user,
      Nome: user.name_user,
      Categoria: user.category_user,
    };

    next();
  } catch (error) {
    console.error("Erro JWT:", error.message);
    return res.status(401).json({ message: "Token inválido ou expirado" });
  }
}
export default Auth;