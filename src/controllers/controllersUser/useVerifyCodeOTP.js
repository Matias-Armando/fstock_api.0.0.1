import User from "../../models/modelUser.js";

async function useVerifyCodeOTP(req, res) {
    try{
        const {email_user, otp} = req.body;
        const user = await User.findOne({where: {email_user}})
        if(!user){
            return res.status(400).json({
                message:'usuario nao encontrado'
            })
        }
        if(user.password_reset_token !== otp){
             return res.status(400).json({
               message: "codigo invalido",
             });


        }
        if(new Date() > Date(user.password_reset_expires)){
          return res.status(400).json({ message: "Código expirado" });   
        }
        
    res.status(200).json({ message: "Código válido" });

    }
    catch(error){

    }
    
}

export default useVerifyCodeOTP;