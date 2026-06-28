import user from "../models/user.js";
import Jwt from "jsonwebtoken";

const protect = async (req,res, next) => {
  let token;
  if(req.cookies.jwt){
    token=req.cookies.jwt
  }
  let authorization = req.headers.authorization;
  if(authorization && authorization.startsWith("Bearer")) {
    token = await authorization.split(" ")[1];}
    if(token){
try {
      
      const decode = Jwt.verify(token, process.env.Secret_key);
       req.user=await user.findById(decode.id).select("-password")
       next()
    } catch (err) {
            console.error('Token verification failed:', err.message); // لاگ کردن خطا برای دیباگ
            res.status(401).json({ message: "توکن نامعتبر یا منقضی شده است" });
    }
    }
  else{
    res.status(401).json({message:"token invalid"})
  }  
  
  
};
export default protect;