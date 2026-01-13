const mongoose=require("mongoose")
const UserSchema=new mongoose.Schema({

username:String,
email:{type:String,unique:true},
password:String,
role:{
type:String,
enum:['admin','guest','user'],
default:'guest'},




},{timestamps:true}
)

module.exports=mongoose.model("User",UserSchema)