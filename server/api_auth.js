const jwt=require('jsonwebtoken')

const verifyToken=(req,res,next)=>{
    const authorization=req.headers.authorization
    const token=authorization?.split(' ')[1]
    if(!token) return res.status(401).send({message:'unauthorized access'})
        try{
            const decode=jwt.verify(token,process.env.secret_key)
            req.user=decode
            next()
        }catch(err){
            res.status(401).send({message:'unauthorized access'})
        }
}

const userRole=(req,res,next)=>{
    console.log(req.user)
    if(!req.user || req.user.role!=='admin') return res.status(403).send({message:'forbidden access'})
    next()
}

module.exports={verifyToken,userRole}