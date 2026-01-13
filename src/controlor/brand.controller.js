const express=require("express")
const Brand=require("../model/brand.model")

//get all brand
exports.GetAllBrand=async(req,res)=>{
try{
    const brands=await Brand.find();
    res.status(200).json({success:true,brands,message:"Got all brands"})
}
catch(err){
    res.status(404).json({success:false,message:err.message})
}
 }


//post brand routes
exports.CreateBrand=async(req,res)=>{
   try{
    const {name,description,logo}=req.body;
    if(!name)return res.status(200).json({success:false,message:"Name is  required"})
   
        const ExistingBrand=await Brand.findOne({name});
      if(ExistingBrand)return res.status(200).json({success:false,message:"Brand already exist"});
      const brand=new Brand({name,description,logo});
      const saveBrand=await brand.save();

      res.status(201).json({success:true,message:"brand saved",brand:saveBrand})
   
    }
    catch(err){
        res.status(400).json({success:false,message:err.message})
    }

}
//get single brand
exports.GetSingleBrand=async(req,res)=>{
    try{
        const brand=await Brand.findById(req.params.id);
        if(!brand)return res.status(200).json({success:false,message:"brand not found"})
   res.status(200).json({success:true,brand})
        }
        catch(err){
            res.status(401).json({success:false,message:err.message})
        }

}


 //update 

exports.UpdateBrand=async(req,res)=>{
try{
    const{name,description,logo}=req.body;
    const UpdatedBrand=await Brand.findByIdAndUpdate(
       req.params.id,
       {name,description,logo},
       {new:true,runValidators:true} 
    )
  if(!UpdatedBrand)return res.json(404).json({success:false,message:"Brand not found"})
    res.status(201).json({success:true,UpdatedBrand})
}
catch(err){
    res.status(400).json({success:false,message:err.message})
}
}

//delete date
exports.DeleteBrand=async(req,res)=>{
   try{
    const DeletedBrand=await Brand.findByIdAndDelete(req.params.id)
    if(!DeletedBrand)return res.status(404).json({success:false,message:"Brand not deleted"})
        res.status(201).json({success:true,DeletedBrand})
   }
   catch(err){
    res.status(400).json({success:false,message:err.message})
   }
}