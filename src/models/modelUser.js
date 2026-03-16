import { DataTypes } from "sequelize";
import conexao from "../config/conexao.js";

const User = conexao.define(
  "User",
  {
    id_user: {
      type: DataTypes.UUID,
      defaultValue: DataTypes.UUIDV4,
      primaryKey: true,
    },
    name_user: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    email_user: {
      type: DataTypes.STRING,
      allowNull: false,
      unique: true,
      validate: { isEmail: true },
    },
    password_user: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    category_user: {
      type: DataTypes.ENUM("admin", "manager", "customer"),
      defaultValue: "customer",
    },
    avatar_user: {
      type: DataTypes.STRING,
      allowNull: true,
    },
    // campos de recuperacao de senha
    password_reset_token: {
      type: DataTypes.STRING,
      allowNull: true,
    },
    password_reset_expires: {
      type: DataTypes.DATE,
      allowNull: true,
    },
  },
  {
    timestamps: true,
    tableName: "users",
  },
);

export default User;
