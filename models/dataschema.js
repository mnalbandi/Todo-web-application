const data1 = new mongoose.Schema({
  task: { type: String, required: true },
  information: { type: String, required: true },
  time: { type:String, required: true },
  completed: { type: Boolean},
});
const data = mongoose.model("Data", data1); 

export default data;