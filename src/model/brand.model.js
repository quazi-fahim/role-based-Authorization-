
const mongoose=require('mongoose')

const brandSchema=new mongoose.Schema(
    [{
    name:{
        type:String,
        require:true,
        unique:true,
    },
    description:{
        type:String,
        trim:true
    },
    logo:{
        type:String,
        trim:true,
    }
    
}])
module.exports=mongoose.model("brand",brandSchema)