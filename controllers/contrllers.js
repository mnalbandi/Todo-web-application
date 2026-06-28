import data from "../models/dataschema.js";
import asyncHandler from 'express-async-handler'
import { validationResult } from "express-validator";
export const alldata = async (req, res) => {
  const alldata = await data.find({user:req.user._id});
  res.render("index", { data: alldata, usr:req.user });
};

export const postdata = async (req, res) => {
  const time = new Date(req.body.date);
  const mywork = {
    task: req.body.task,
    completed: req.body.completed === "on" ? true : false,
    information: req.body.information,
    time: `تاریخ:${time.getUTCFullYear()}/${time.getMonth()}/${time.getDay()}`,
    user:req.user.id,
  };
  await data.create(mywork);
  console.log(mywork);
  res.redirect("/form");
};
export const deletedata = async (req, res) => {
  const todo=data.findOne({
    _id:req.user.id,
    user:req.user._id
  })
  if(!todo){
    return res.status(401).json({messag:"can`t delete this data"})
  }
  await data.findByIdAndDelete(req.params.id);
  res.status(200).json({ Message: "deleted" });
};
export const checkdata = async (req, res) => {
  const todo = await data.findOne({
    _id:req.params.id,
    user:req.user.id
  });
  todo.completed = !todo.completed;
  await todo.save();
  res.status(200).json({ Message: "updated" });
};

export const myapi = async (req, res) => {
  try {
    // ۱. تسک‌های کاربر رو پیدا کن (مثل قبل)
    const userTodos = await data.find({ user: req.user._id });

    // ۲. یک آبجکت جدید بساز که هم شامل تسک‌ها باشه و هم اطلاعات کاربر
    const responseData = {
      todos: userTodos,
      user: req.user // req.user رو هم به پاسخ اضافه کن
    };

    // ۳. این آبجکت کامل رو به صورت JSON بفرست
    res.json(responseData);

  } catch (error) {
    console.error("Error fetching data for user:", error);
    res.status(500).send("Error fetching todos");
  }
};
export const postdata_frontend =asyncHandler (async (req, res) => {
   const err=validationResult(req);
   if(!err.isEmpty()){
    res.status(401);
    throw new Error(err.array()[0].msg)
   }

  
    // ۱. تمام منطق شما در بلوک try قرار می‌گیرد
    const time = new Date(req.body.date);
    const mywork = {
      task: req.body.task,
      information: req.body.information,
      time: `تاریخ:${time.getFullYear()}/${time.getMonth() + 1}/${time.getDate()}`,
      user:req.user._id, // این را بعداً با  جایگزین می‌کنیم
      poilit:req.body.poilit
    };

    const newto = await data.create(mywork);
    res.status(201).json(newto);


});
export const deletapi = async (req, res) => {
  try{
    const myid=req.params.id
    const mytodo=data.findOne({user:req.user.id
      ,_id:myid,
    })
    if(!mytodo){
      res.status(404).json({messag:"اعتبار سنجی درست انجام نشده و نمیتوانید حذف کنید"})
      return
    }
    await data.findByIdAndDelete(myid)
    res.status(201).json({message:"حذف شد"})
  }
  catch(err){
    
  }
};

export const updatedinfo =asyncHandler (async (req, res) => {
   const err=validationResult(req);
   if(!err.isEmpty()){
   res.status(401);
   throw new Error(err.array()[0].msg)
   }
  
     const newinfo=req.body.information
     const mid=req.params.id
     const tof=await data.findOne({_id:mid,user:req.user.id})
     if (!tof) {
  res.status(404)
  throw new Error("سک پیدا نشد یا اجازه دسترسی ندارید")
}
      tof.information = newinfo
      await tof.save()
      res.status(200).json(tof)
  
 
});

