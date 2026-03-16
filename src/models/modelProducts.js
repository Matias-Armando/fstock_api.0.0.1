import { DataTypes, UniqueConstraintError } from "sequelize";
import conexao from "../config/conexao.js";

const Products = conexao.define(
    "Products",
    {
       id_product: {
        type: DataTypes.UUID,
        defaultValue: DataTypes.UUIDV4,
        primaryKey: true
        },
        name_product:{
            type: DataTypes.STRING,
            allowNull: false
        },
        description_product:{
            type: DataTypes.TEXT
        },
        price_product:{
            type: DataTypes.DECIMAL(10, 2),
            allowNull: false
        },
    stock_product:{
        type: DataTypes.INTEGER
    },
    sku:{
        type: DataTypes.STRING,
        unique:true

    },
    is_active:{
        type: DataTypes.BOOLEAN
    },
    avatar_product:{
        type: DataTypes.STRING,
        allowNull:true
    },
},
    {
    timestamps:true,
    tableName:"products"
    }
)

export default Products;