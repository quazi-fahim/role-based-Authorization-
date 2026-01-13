const jwt=require("jsonwebtoken")

const protect=(req,res,next)=>{
    const token=req.header("Authorization");
    if(!token)return res.json({message:"Not authorized"});
    try{
        const decode=jwt.verify(token,process.env.JWT_SECRET);
           req.body.user=decode.user;
           req.body.userid=decode.userid;
    next();
    }
    catch(error){
        res.status(404).json({error:error.message})
        
    }
}
module.exports=protect;