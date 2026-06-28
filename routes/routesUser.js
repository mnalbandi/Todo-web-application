import express from "express";
// کنترلرهای جدید را هم import کنید
import {
  rigister,
  logging,
  getRegisterPage,
  getLoginPage,
  rigister_api,
  loggingapi,
  getHomePage,
} from "../controllers/usercontroler.js";
import { body } from "express-validator";
const routerUser = express.Router();

// مسیر برای نمایش صفحه ثبت نام
routerUser.get("/register", getRegisterPage);

// مسیر برای نمایش صفحه ورود
routerUser.get("/login", getLoginPage);
routerUser.get("/",getHomePage)
// مسیرهای POST شما (که از قبل وجود داشتند)
routerUser.post("/register", rigister);
routerUser.post("/login", logging);
routerUser.post(
  "/api/sign",
  body("email", "ایمیل معتبر نیست").isEmail().normalizeEmail(),
  body("password", "حداقل 6 کاراکتر الزامی است").isLength({ min: 6 }),
  rigister_api
);
routerUser.post("/api/login",body('email',"ایمیل معتبر نیست").isEmail(),
body('password',"پسورد نباید خالی باشد😐").notEmpty(), loggingapi);

export default routerUser;
