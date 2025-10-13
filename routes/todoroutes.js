import express from "express";
import protect from "../middleware/authmiddleware.js";
import {alldata,postdata,deletedata,checkdata} from "../controllers/contrllers.js"
const router=express.Router()

router.get("/form",protect,alldata);
router.post("/form",protect,postdata);
router.delete("/form/delete/:id",protect,deletedata);
router.put("/form/check/:id",protect,checkdata);
export default router;