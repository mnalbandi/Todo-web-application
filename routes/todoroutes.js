import express from "express";
import protect from "../middleware/authmiddleware.js";
import {alldata,postdata,deletedata,checkdata,myapi, postdata_frontend,deletapi,updatedinfo} from "../controllers/contrllers.js"
import { body } from "express-validator";
const router=express.Router()

router.get("/form",protect,alldata);
router.post("/form",protect,postdata);
router.delete("/form/delete/:id",protect,deletedata);
router.put("/form/check/:id",protect,checkdata);
router.get("/api/form",protect,myapi)
router.post("/api/add",protect,
    body('task','تسک خالی نباشد').trim().notEmpty().escape(),
    body("information").optional().escape().trim(),
    body('date','تاریخ درست وارد کنید').optional().isISO8601().toDate(),
    body("poilit","وضعیت اهمیت را درست انخاب کنید").optional().isIn(["high","medium","low"]).trim().escape(),
    postdata_frontend)
    
router.delete("/api/delete/:id",protect,deletapi)
router.put("/api/update/info/:id",protect,body('information').optional().trim().escape(),updatedinfo)
export default router;