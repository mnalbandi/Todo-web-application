import "dotenv/config";
import express from "express";
import mongoose from "mongoose";
import router from "./routes/todoroutes.js";
import routerUser from "./routes/routesUser.js";
import cookieParser from "cookie-parser";
import Errorhandler from "./middleware/errorhandler.js";
import cors from 'cors';
import helmet from "helmet";
import rateLimit from "express-rate-limit";


const limiter=rateLimit({
  windowMs:1000*60*30,
  max:40,
  standardHeaders:true,
  legacyHeaders:false
})
const serv1 = express();
serv1.use(cors())
serv1.use(helmet())
serv1.use(limiter)
serv1.set("view engine", "ejs");
serv1.use(express.json());
serv1.use(express.urlencoded({ extended: true }));
serv1.use(cookieParser())
serv1.use("/",router)
serv1.use("/",routerUser)
serv1.use(Errorhandler)

export const checkconection = async () => {
    try {
        await mongoose.connect(process.env.MONGO_URI);
        console.log("Successfully connected to MongoDB Atlas!");
    } catch (err) {
        console.error("failed to connect to MongoDB", err);
        process.exit(1);
    }
}

// فقط زمانی سرور رو اجرا کن که در حال تست نیستیم
if (process.env.NODE_ENV !== 'test') {
    checkconection().then(() => {
        serv1.listen(3000, () => { // <-- listen رو به اینجا منتقل کن
            console.log("Server is running on port 3000");
        });
    });
}


export default serv1;