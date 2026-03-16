import express from "express";
import useCreateUser from "../controllers/controllersUser/useCreateUser.js";
import useListUsers from "../controllers/controllersUser/useListUser.js";
import useDeletedUser from "../controllers/controllersUser/useDeleteUser.js";
import useUpdateUser from "../controllers/controllersUser/useUpdateUser.js";
import useLoginUser from "../controllers/controllersUser/useLoginUser.js";
import useProtected from "../controllers/controllersUser/useProtected.js";
import Auth from "../middlware/auth.js";
import { authorize } from "../middlware/roleAuth.js";
import useProtectedCustomer from "../controllers/controllersUser/useProtectedCustomer.js";
import useForgotPassword from "../controllers/controllersUser/useForgotPassword.js";
import useVerifyCodeOTP from "../controllers/controllersUser/useVerifyCodeOTP.js";
import useResetPassword from "../controllers/controllersUser/useResetPassword.js";
import multer from "multer";

const useRouterUser = express.Router();
const upload = multer({ dest: "uploads_user/" });

useRouterUser.post("/", upload.single("avatar_user"), useCreateUser);
useRouterUser.get("/list_users", useListUsers);
useRouterUser.delete('/:id_user', useDeletedUser);
useRouterUser.put('/:id_user', useUpdateUser);
useRouterUser.post('/login', useLoginUser);
useRouterUser.get('/admin_only',Auth, authorize('admin'), useProtected);
useRouterUser.get("/customer_only", Auth, authorize("customer"), useProtectedCustomer);
// =========== endpoint de redefinicao de senha google ==============
useRouterUser.post("/forgot-password", useForgotPassword);
useRouterUser.post("/verify-code-otp", useVerifyCodeOTP);
useRouterUser.post("/reset-password", useResetPassword);


export default useRouterUser
