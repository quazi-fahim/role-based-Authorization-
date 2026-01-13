const mongoose=require('mongoose')

const categorySchema=new mongoose.Schema(
    [{
        name:{
            type:String,
            require:true,
            unique:true
        },
        description:{
            type:String,
            trim:true
        }
    }]
)
module.exports=mongoose.model("category",categorySchema)