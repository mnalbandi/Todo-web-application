import "dotenv/config";
import { plus } from "./plus.js";
import { plus_path } from "./plus.js";
import path from "path";

import { fileURLToPath, URL } from "url";

import Http from "http";
import express from "express";
import mongoose from "mongoose";
import { type } from "os";

const fileurl = fileURLToPath(import.meta.url);
const dirname = path.dirname(fileurl);

const data1 = new mongoose.Schema({
  task: { type: String, require: true },
  information: { type: String, require: true },
  time: { type:String, require: true },
  completed: { type: Boolean, require: true },
});
const data = mongoose.model("Data", data1);
const checkconection = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    const serv1 = express();
    serv1.set("view engine", "ejs");
    serv1.use(express.json());
    serv1.use(express.urlencoded({ extended: true }));

    serv1.get("/form", async (req, res) => {
      const alldata = await data.find({});
      res.render("index", { data: alldata });
    });

    serv1.post("/form", async (req, res) => {
      const time = new Date(req.body.date);
      const mywork = {
        task: req.body.task,
        completed: req.body.completed === "on" ? true : false,
        information: req.body.information,
        time: `تاریخ:${time.getUTCFullYear()}/${time.getMonth()}/${time.getDay()}`,
      };
      await data.create(mywork);
 console.log(mywork)
      res.redirect("/form");
    });
    serv1.delete("/form/delete/:id", async (req, res) => {
      const id = req.params.id;
      await data.findByIdAndDelete(id);
      res.status(200).json({ Message: "deleted" });
    });
    serv1.put("/form/check/:id", async (req, res) => {
      const todo = await data.findById(req.params.id);
      todo.completed = !todo.completed;
      await todo.save();
      res.status(200).json({ Message: "updated" });
    });
    serv1.listen(3000, () => {
      console.log("Successfully connected to MongoDB Atlas!");
    });
  } catch (err) {
    console.error("failed to connect to MongoDB", err);
  }
};
checkconection();
