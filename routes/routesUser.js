import express from 'express';
// کنترلرهای جدید را هم import کنید
import {rigister,logging,getRegisterPage,getLoginPage } from '../controllers/usercontroler.js';

const router = express.Router();

// مسیر برای نمایش صفحه ثبت نام
router.get('/register', getRegisterPage);

// مسیر برای نمایش صفحه ورود
router.get('/login', getLoginPage);

// مسیرهای POST شما (که از قبل وجود داشتند)
router.post('/register', rigister);
router.post('/login', logging);

export default router;