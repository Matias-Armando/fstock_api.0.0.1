import User from "../../models/modelUser.js";
import crypto from "crypto"; // Não esqueça de importar o crypto
import { sendOTP } from "../../services/nodemailer.js";


async function useForgotPassword(req, res) {
  try {
    const { email_user } = req.body;

    const user = await User.findOne({ where: { email_user } });

    if (!user) {
      return res.status(400).json({
        message: "Usuário não encontrado",
      });
    }

    // 1. Gerar o OTP
    const otp = crypto.randomInt(100000, 999999).toString();

    // 2. Definir expiração (Corrigido de Data para Date)
    const expires = new Date();
    expires.setMinutes(expires.getMinutes() + 10);

    // 3. Salvar no banco (Corrigido para usar a variável 'expires')
    await user.update({
      password_reset_token: otp,
      password_reset_expires: expires,
    });
    

    // 4. Enviar o e-mail
    await sendOTP(email_user, otp);

    return res.status(200).json({
      message: "Código de recuperação enviado com sucesso!",
    });
  } catch (error) {
    console.error("Erro no Controller:", error);
    return res.status(500).json({
      message: "Erro ao processar solicitação",
    });
  }
}

export default useForgotPassword;
