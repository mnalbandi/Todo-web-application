import express from "express";
import {alldata,postdata,deletedata,checkdata} from "../controllers/contrllers.js"
const router=express.Router()

router.get("/form",alldata);
router.post("/form",postdata);
router.delete("/form/delete/:id",deletedata);
router.delete("/form/check/:id",checkdata);
export default router;