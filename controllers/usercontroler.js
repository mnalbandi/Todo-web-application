import express from "express";
import user from "../models/user.js";
import bcrypt from "bcrypt";
import Jwt from "jsonwebtoken";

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
    res.status(200).json({ message: "کاربر ساخته شد", newuser });
  } catch (err) {
    res.status(404).json({ message: "sfafsfs😂😂" });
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
    }
    
    else if(valipass){
      const token =Jwt.sign(
      { id: myuser._id },
      process.env.Secret_key,
       { expiresIn: '1h' }
    );
    res.cookie("jwt",token,{
      httpOnly: true, // باعث می‌شود کوکی فقط توسط سرور قابل دسترسی باشد (امنیت)
      maxAge: 60 * 60 * 1000,
    })
      res.redirect('/form');
    }
    
  } catch (err) {
    res.status(404).json({ mesaage: "عملیات ورود با خطا مواجه شد" });
  }
};
// ... (کنترلرهای registerUser و loginUser شما اینجا هستند)

// تابع برای نمایش صفحه ثبت نام
export const getRegisterPage = (req, res) => {
    res.render('register'); // فایل views/register.ejs را رندر می‌کند
};

// تابع برای نمایش صفحه ورود
export const getLoginPage = (req, res) => {
    res.render('login'); // فایل views/login.ejs را رندر می‌کند
};