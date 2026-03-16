import express from "express";
import useCreateProducts from "../controllers/controllerProducts/useCreateProducts.js";
import multer from "multer";
import useListProducts from "../controllers/controllerProducts/useListProducts.js";
import useDeleteProducts from "../controllers/controllerProducts/useDeleteProducts.js";
import useUpdateProducts from "../controllers/controllerProducts/useUpdateProduct.js";

const upload = multer({ dest: "uploads/" });
const userRouterProducts = express.Router();

userRouterProducts.post("/", upload.single("avatar_product"), useCreateProducts);
userRouterProducts.get("/list_products", useListProducts);
userRouterProducts.delete("/:id_product", useDeleteProducts);
userRouterProducts.put("/:id_product", useUpdateProducts);
export default userRouterProducts;