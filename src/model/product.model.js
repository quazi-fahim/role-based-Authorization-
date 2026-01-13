const mongoose=require('mongoose');
const { applyTimestamps } = require('./usermodel');

const ProductSchema=new mongoose.Schema(
    {
        title:{
            type:String,
            required:true,
            trim:true
        },
        price:{
          type:Number,
          unique:true
        },
        discountPrice:{
            type:Number
        },
        description:{
            type:String,
            required:true,

        },
        images:[{type:String}],
        category:[{
            type:mongoose.Schema.Types.ObjectId,
            ref:"category",
            require:true
        }],
        brand:[{
            type:mongoose.Schema.Types.ObjectId,
            ref:"brand",
           require:true 
        }],
        stock:{
            type:Number,
            default:0
        },
        ratings:{
            type:Number,
            default:0
        },
        numberOfReview:{
            type:Number,
            default:0
        },
        createdBy:[{
            type:mongoose.Schema.Types.ObjectId,
            ref:"User"
        }]},
        {timestamps:true}
    
)
module.exports=mongoose.model("Product",ProductSchema)