import User from "../../models/modelUser.js";
import bcrypt from "bcryptjs"; // Não esqueça de importar!

async function useResetPassword(req, res) {
  try {
    const { email_user, otp, new_password } = req.body;

    // 1. Verificar se o usuário existe
    const user = await User.findOne({ where: { email_user } });
    if (!user) {
      return res.status(404).json({ message: "Usuário não encontrado" });
    }

    // 2. Verificar se o OTP é válido
    if (user.password_reset_token !== otp) {
      return res.status(400).json({ message: "Código inválido" });
    }

    // 3. Verificar expiração (Correção do New Date)
    const now = new Date();
    if (now > new Date(user.password_reset_expires)) {
      return res.status(400).json({ message: "Código expirado" });
    }

    // 4. Hashear a nova senha
    const saltRounds = 10;
    const passwordHash = await bcrypt.hash(new_password, saltRounds);

    // 5. Atualizar o usuário e limpar os campos de reset
    await user.update({
      password_user: passwordHash,
      password_reset_expires: null,
      password_reset_token: null,
    });

    // 6. Resposta única de sucesso
    return res.status(200).json({ message: "Senha redefinida com sucesso!" });
  } catch (error) {
    console.error("Erro no Reset Password:", error);
    return res.status(500).json({ message: "Erro interno no servidor" });
  }
}

export default useResetPassword;
