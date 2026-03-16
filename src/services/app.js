import express from "express";
import cors from "cors";
import useRouterUser from "../router/useRouterUser.js";
import userRouterProducts from "../router/useRouterProducts.js";

const app = express();
app.use(express.json());
app.use(cors());
app.use("/users", useRouterUser);
app.use("/products", userRouterProducts);

export default app;
