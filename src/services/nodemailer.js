import nodemailer from "nodemailer";
import "dotenv/config";

const transporter = nodemailer.createTransport({
  host: "smtp.gmail.com",
  port: 465,
  secure: true,
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASS,
  },
});

/**
 * @param {string} userEmail - E-mail do destinatário
 * @param {string} otp - O código gerado no controller
 */
export const sendOTP = async (userEmail, otp) => {
  // <-- Recebe o OTP aqui
  try {
    const info = await transporter.sendMail({
      from: `"Suporte E-Book" <${process.env.EMAIL_USER}>`,
      to: userEmail,
      subject: "Recuperação de Senha - Código OTP",
      html: `
        <div style="font-family: sans-serif; max-width: 400px; margin: auto; border: 1px solid #eee; padding: 20px; border-radius: 10px;">
          <h2 style="color: #2c3e50; text-align: center;">Recuperação de Senha</h2>
          <p>Você solicitou a alteração de sua senha. Use o código abaixo:</p>
          <div style="background: #e74c3c; color: white; padding: 15px; font-size: 28px; font-weight: bold; text-align: center; letter-spacing: 5px; border-radius: 5px;">
            ${otp}
          </div>
          <p style="color: #7f8c8d; font-size: 12px; margin-top: 20px; text-align: center;">
            Este código expira em 15 minutos. Se não foi você quem solicitou, ignore este e-mail.
          </p>
        </div>
      `,
    });

    console.log("E-mail enviado: %s", info.messageId);
    return true;
  } catch (error) {
    console.error("Erro ao enviar e-mail:", error);
    return false;
  }
};
export default transporter;