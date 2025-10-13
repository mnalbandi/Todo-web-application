import "dotenv/config";
import express from "express";
import mongoose from "mongoose";
import router from "./routes/todoroutes.js";
import routerUser from "./routes/routesUser.js";
import cookieParser from "cookie-parser";
const serv1 = express();
serv1.set("view engine", "ejs");
serv1.use(express.json());
serv1.use(express.urlencoded({ extended: true }));
serv1.use(cookieParser())
serv1.use("/",router)
serv1.use("/",routerUser)

const checkconection = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    serv1.listen(3000, () => {
      console.log("Successfully connected to MongoDB Atlas!");
    });
  } catch (err) {
    console.error("failed to connect to MongoDB", err);
  }
};
checkconection();
