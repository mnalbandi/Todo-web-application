import data from "../models/dataschema";
export const alldata = async (req, res) => {
  const alldata = await data.find({});
  res.render("index", { data: alldata });
};

export const postdata = async (req, res) => {
  const time = new Date(req.body.date);
  const mywork = {
    task: req.body.task,
    completed: req.body.completed === "on" ? true : false,
    information: req.body.information,
    time: `تاریخ:${time.getUTCFullYear()}/${time.getMonth()}/${time.getDay()}`,
  };
  await data.create(mywork);
  console.log(mywork);
  res.redirect("/form");
};
export const deletedata = async (req, res) => {
  const id = req.params.id;
  await data.findByIdAndDelete(id);
  res.status(200).json({ Message: "deleted" });
};
export const checkdata = async (req, res) => {
  const todo = await data.findById(req.params.id);
  todo.completed = !todo.completed;
  await todo.save();
  res.status(200).json({ Message: "updated" });
};
