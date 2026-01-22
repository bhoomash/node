const jwt=require('jsonwebtoken')
exports.protect=(req,res,next)=>{
         let token=req.headers.authorization
         if(!token || !token.startsWith('Bearer ')){
            res.status(401).json({message:"Not authorized"})
         }
         try{
            token=token.split(' ')[1];
            const decoded=jwt.verify(token,process.env.JWT_SECRET)
            req.user={userid : decoded.id};
            next();
         }catch(err){
            res.status(500).json({msg:err})
         }
}