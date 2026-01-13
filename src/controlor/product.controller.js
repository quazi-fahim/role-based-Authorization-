
const Product=require('../model/product.model');

//get all product

exports.getproduct=async(req,res)=>{
    try{
        const allProduct=await Product.find();
        if(allProduct.length===0){res.status(200).json({success:true,message:"product is empty in initial data"})}
        if(!allProduct)return res.status(200).json({success:false,message:"Product not found"})
        res.status(200).json({success:true,message:allProduct})
    }
    catch(err){
        res.status(400).json({success:false,message:err.message})
    }
}

//get single product 
exports.getSingle=async(req,res)=>{
try{
    const single=await Product.findById(req.params.id);
    if(!single)return res.status(401).json({success:false,message:"Data not found"})
        res.status(200).json({success:true,single})
}
catch(err){
res.status(400).json({success:false,message:err.message})
}
}

//create product 
 exports.createProduct=async(req,res)=>{
   try{
    const{title,price,discountedPrice,description,image,category,brand,stock,rating,numberOfReview,createdBy}=req.body;
     const existProduct=await Product.find({title});
     if(existProduct)return res.status(409).json({success:false,message:"Product is already created "})
      
        const newProduct=new Product({title,price,discountedPrice,description,image,category,brand,stock,rating,numberOfReview,createdBy});
        const product=newProduct.save();
        res.status(201).json({success:true,message:product})
    }
    catch(err){
        res.status(400).json({success:false,message:err.message})
    }
 }

 //update product 
 exports.update=async(req,res)=>{
    try{
        const {title,price,discountedPrice,description,image,category,brand,stock,rating,numberOfReview,createdBy}=req.body;
        const updateProduct=await Product.findByIdAndUpdate(
           req.params.id,{
            new:true,runValidators:true
           }
        )
        if(!updateProduct)return res.status(401).json({success:false,message:"product not updated"})
            res.status(201).json({success:true,message:updateProduct})
    }
    catch(err){
             res.status(400).json({success:false,message:err.message})
    }
}

//delete product

exports.Delete=async(req,res)=>{
    try{
        const deleteData=await Product.findByIdAndUpdate(req.params.id);
        if(!deleteData)return res.status(401).json({success:false,message:"Product not deleted"});
         res.status(200).json({success:true,deleteData})
    }
    catch(err){
             res.status(400).json({success:false,message:err.message})
    }
};
const { getproduct, getSingle, createProduct, Delete } = ("../");
