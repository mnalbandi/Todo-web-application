import express from "express";
import user from "../models/user.js";
import bcrypt from "bcrypt";
import Jwt from "jsonwebtoken";
import { validationResult } from "express-validator";
import asyncHandler from "express-async-handler";

export const rigister = async (req, res) => {
  try {
    const { email, password } = req.body;
    const emailww = await user.findOne({ email: email });
    if (emailww) {
      res.status(500).json({ mesaage: "ایمیل تکراری ست" });
    }

    const salt = await bcrypt.genSalt(10);
    const huspas = await bcrypt.hash(password, salt);
    const newuser = {
      email: email,
      password: huspas,
    };
    await user.create(newuser);

    res.redirect("/login");
  } catch (err) {
    res.status(404).json({ message: "wtf" });
  }
};
export const logging = async (req, res) => {
  try {
    const { email, password } = req.body;
    const myuser = await user.findOne({ email: email });
    if (!myuser) {
      res.status(500).json({ message: "کاربری با این ایمیل وجود ندارد" });
    }
    const valipass = await bcrypt.compare(password, myuser.password);
    if (!valipass) {
      res.status(500).json({ mesaage: "پسورد اشتباه است" });
    } else if (valipass) {
      const token = Jwt.sign({ id: myuser._id }, process.env.Secret_key, {
        expiresIn: "1h",
      });
      res.cookie("jwt", token, {
        httpOnly: true, // باعث می‌شود کوکی فقط توسط سرور قابل دسترسی باشد (امنیت)
        maxAge: 60 * 60 * 1000,
      });
      res.redirect("/form");
    }
  } catch (err) {
    res.status(404).json({ mesaage: "عملیات ورود با خطا مواجه شد" });
  }
};
// ... (کنترلرهای registerUser و loginUser شما اینجا هستند)

// تابع برای نمایش صفحه ثبت نام
export const getRegisterPage = (req, res) => {
  res.render("register"); // فایل views/register.ejs را رندر می‌کند
};

export const getHomePage = (req, res) => {
  res.redirect("/register");
};

// تابع برای نمایش صفحه ورود
export const getLoginPage = (req, res) => {
  res.render("login"); // فایل views/login.ejs را رندر می‌کند
};

export const rigister_api = asyncHandler(async (req, res, next) => {
  // <-- ۲. از asyncHandler استفاده کنید
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    res.status(400); // فقط کد وضعیت را تنظیم کنید
    throw new Error(errors.array()[0].msg); // <-- ۳. خطا را throw کنید
  }

  const { email, password } = req.body;

  const existingUser = await user.findOne({ email: email });
  if (existingUser) {
    res.status(400);
    throw new Error("این ایمیل قبلا استفاده شده است"); // <-- خطا را throw کنید
  }

  const salt = await bcrypt.genSalt(10);
  const hashedPassword = await bcrypt.hash(password, salt);

  const newUser = await user.create({
    email: email,
    password: hashedPassword,
  });

  if (newUser) {
    res.redirect("/login");
  } else {
    res.status(400);
    throw new Error("اطلاعات کاربر نامعتبر است"); // <-- خطا را throw کنید
  }
});

export const loggingapi = asyncHandler(async (req, res) => {
  const myerorr = validationResult(req);
  if (!myerorr.isEmpty()) {
    res.status(400); // 400 برای خطای ورودی بهتره
    throw new Error(myerorr.array()[0].msg);
  }

  const { email, password } = req.body;
  const myuser = await user.findOne({ email: email });
  if (!myuser) {
    res.status(401); // کاربر ناموجود -> Unauthorized
    throw new Error("کاربری با ایمیل وجود ندارد😑");
  }

  const valipass = await bcrypt.compare(password, myuser.password);
  if (!valipass) {
    res.status(401); // پسورد غلط -> Unauthorized
    throw new Error("پسورد غلطهه🔙");
  }

  // اگر کد به اینجا رسید یعنی همه چیز درسته
  const token = Jwt.sign(
    { id: myuser._id },
    process.env.Secret_key,
    // { expiresIn: '1h' } // اضافه کردن تاریخ انقضا خیلی خوبه!
  );
  res.status(200).json({ message: "موفقیت آمیز بود", token: token }); // کد وضعیت 200
});
