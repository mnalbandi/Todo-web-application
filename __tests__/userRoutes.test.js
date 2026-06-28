import request from "supertest";
import mongoose from "mongoose"; // mongoose رو import کن
import serv1, { checkconection } from "../index.js"; // app و تابع اتصال رو import کن
import user from "../models/user.js"; // مدل User رو import کن (مسیر رو چک کن)
const time=new Date(); 

// قبل از شروع همه تست‌ها، به دیتابیس وصل شو
beforeAll(async () => {
    await checkconection();
    // هر کاربری با این ایمیل رو پاک کن تا تست تکراری نشه
    await user.deleteMany({ email: "mmosfs@gmail.com" });
});

// بعد از پایان همه تست‌ها، اتصال رو قطع کن
afterAll(async () => {
    await mongoose.connection.close();
});

describe("تست های کاربر ساخته شده جدید", () => {
    it("باید کاربر جدید با موفقیت ساخته شود", async () => {
        const respon = await request(serv1)
            .post("/api/sign") // <-- مطمئن شو آدرس درسته
            .send({
                email: "mmosfs@gmail.com", // <-- ایمیل تست
                password: "123ddjdj",
                // confirmPassword: "123ddjdj" // <-- اگر فیلد تایید رمز عبور اجباریه، اینم بفرست
            });

        expect(respon.statusCode).toBe(201);
        expect(respon.body.message).toBe("کاربر با موفقیت ساخته شد");
    });

    // (می‌تونی تست بعدی رو برای ایمیل تکراری اینجا اضافه کنی)
    it("باید برای ایمیل تکراری خطای 400 برگرداند", async () => {
        const respon = await request(serv1)
            .post("/api/sign") // <-- آدرس ثبت نام
            .send({
                email: "mmosfs@gmail.com", // <-- استفاده دوباره از همان ایمیل
                password: "password456",
            });

        expect(respon.statusCode).toBe(400); // انتظار خطای 400 (Bad Request)
        expect(respon.body.message).toBe("این ایمیل قبلا استفاده شده است"); // <-- پیام خطای خودت رو بذار
    });

    it("the poilit must act good",async()=>{
        const respon=request(serv1).post('/api/add').send({task:"sfsdf",information:"sdfssfs",date:time.getTime,poilit:"low"})

        expect(respon.statusCode).toBe(201)
    })
});