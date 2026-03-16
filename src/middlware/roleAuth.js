// Este middleware recebe as categorias permitidas como argumento
export const authorize = (...categoriasPermitidas) => {
  return (req, res, next) => {
    // O req.user foi preenchido pelo seu middleware Auth
    if (!req.user) {
      return res.status(401).json({ message: "Usuário não autenticado" });
    }

    if (!categoriasPermitidas.includes(req.user.Categoria)) {
      return res.status(403).json({
        message: `Acesso proibido: sua categoria (${req.user.Categoria}) não tem permissão.`,
      });
    }

    next();
  };
};



