async function useProtectedCustomer(req, res) {
  try {
    // O middleware Auth já buscou o usuário e salvou em req.user
    // Basta retornar esses dados
    const usuarioLogado = req.user;

    res.status(200).json({
      message: "Dados do seu perfil",
      user: usuarioLogado,
    });
  } catch (error) {
    console.error("Erro ao obter dados do perfil", error);
    res.status(400).json({ message: "Erro ao processar requisição" });
  }
}

export default useProtectedCustomer;
