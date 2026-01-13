
const user=require('../model/usermodel');


//get all user
 exports.getUser=async(req,res)=>{

try{
    const existingUser=user.find();
    if(!existingUser)return res.status(200).json({success:false,message:"usernot found"});
    res.status(200).json({success:true,existingUser})
}
catch(err){
    res.status(400).json({success:false,message:err.message})
}
 }

 //delete user only access by itself

//  exports.delete=async(req,res)=>{
//     try{
     

//         const deleteUser=await findByIdAndDelete(req.user.id);
//         if(!deleteUser)return res.status(409).json({success:false,message:"account not deleted"})
//        res.status(201).json({success:true,message:"User deleted succefully"})
//         }
//         catch{
//             res.status(400).json({success:false,message:err.message})
//         }
    
//  }

 //deleteuser by admin /user
  
 exports.deleteUser=async(req,res)=>{
    try{
        let userId
          //admin
          if(req.user.role===admin &&req.param.id){
            userId=req.params.id
          }  
          //user
        else {
            userId=req.user.id
          }
          const deletedUser=await user.findByIdAndDelete(userId);
          if(!deletedUser)return res.status(400).json({success:false,message:"User not found"})
           res.status(201).json({success:true,deletedUser}) 
    }
    catch(err){
       res.status(400).json({success:false,message:err.message}) 
    }
 }


 ///forgot or reset password 
 //   update or change  password 