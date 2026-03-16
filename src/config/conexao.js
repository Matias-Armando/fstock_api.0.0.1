import { Sequelize } from "sequelize";

const conexao = new Sequelize('E_Book','root', '',{
host:'localhost',
dialect:'mysql',
define:{
    timestamps: true
}

    
})

export default conexao;