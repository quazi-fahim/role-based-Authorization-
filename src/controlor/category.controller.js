const express=require('express');
const category=require('../model/category.model')



//get all category
exports.getAll=async(req,res)=>{
    try{
       
        if(!category)return res.status(200).json({success:false,message:"category not found"})
        const Category=await category.find();
    
    res.status(200).json({success:true,Category})
    }
    catch(err){
        res.status(400).json({success:false,message:err.message})
    }
}

//create category
exports.CreateCategory=async(req,res)=>{
    try{
        const{name,description}=req.body
        if(!name)return res.status(200).json({success:false,message:"name notfound"})
            
       const existingCategory=await category.findOne({name});
       if(existingCategory)return res.status(200).json({success:false,message:"category not found"})
        const Category=new category({name,description})
        const saveCategory=await Category.save(); 
        res.status(201).json({success:true,saveCategory})
       }
       catch(err){
        res.status(400).json({success:false,message:err.message})
       }
}

//get single category

exports.SingleCategory=async(req,res)=>{
    try{
        const singleCategory=await category.findById(req.param.id);
        if(!singleCategory)return res.status(409).json({success:false,message:"SingleCategory not found"})
        res.status(200).json({success:true,singleCategory})
    }
    catch(err){
        res.status(400).json({success:false,message:err.message})
    }
}



//update category

exports.UpdateCategory=async(req,res)=>{

    try{
       
        const {name,description}=req.body;
        
        const updateCategory=await category.findByIdAndUpdate(
            req.params.id,
            {name,description},{new:true,runValidators:true}
        );
       if(!updateCategory)return res.status(404).json({success:true,message:"not found updated category"})
       res.status(200).json({success:true,updateCategory})
    }
    catch(err){
        res.status(400).json({success:false,message:err.message})
    }
}

//delete category

exports.DeleteCategory=async(req,res)=>{
    try{
        const deletedCategory=await category.findByIdAndDelete(req.params.id);
        if(!deletedCategory)return res.status(409).json({success:false,message:"category not found"})
        res.status(201).json({success:true,deletedCategory})
    }
    catch(err){
        res.status(400).json({success:false,message:err.message})
    }
}