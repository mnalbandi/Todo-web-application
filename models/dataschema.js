import mongoose from "mongoose";
const data1 =new mongoose.Schema({
  task: { type: String, required: false },
  information: { type: String, required: false },
  time: { type:String, required: false },
  completed: { type: Boolean,required:false},
   poilit:{type:String}
  ,user:{type:mongoose.Schema.Types.ObjectId,ref:"User"}
});
const data = mongoose.model("Data", data1); 

export default data;