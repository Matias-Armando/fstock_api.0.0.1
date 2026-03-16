import dotenv from "dotenv";
import conexao from "../config/conexao.js";
import app from "./app.js";
dotenv.config();

const Port = process.env.PORT || 3333;

async function ShowConexao() {
  try {
    await conexao.authenticate();
    console.log("Conexão com o banco de dados estabelecida com sucesso.");
    await conexao.sync({ alter: false});
  } catch (erro) {
    console.error("Não foi possível conectar ao banco de dados:", erro);
  }
}
ShowConexao();

app.listen(Port, () => {
  console.log(`Server is running on port ${Port}`);
});
