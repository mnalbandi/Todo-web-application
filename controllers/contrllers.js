import data from "../models/dataschema.js";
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
