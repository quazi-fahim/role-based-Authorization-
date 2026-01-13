// const checkaccess=(acceptedrole)=>{
// return(req,res,next)=>{
//     if(req.role===acceptedrole){
//         next();
//     }
//     else{
//         res.status(400).json({message:"not authorized"})
//     }
// }
// }

// module.exports=checkaccess




const AccessRole = (...roles) => {
  return (req, res, next) => {
    if (!req.user || !roles.includes(req.user.role)) {
      return res.status(403).json({
        success: false,
        message: "Access denied"
      });
    }
    next();
  };
};

module.exports = AccessRole;
