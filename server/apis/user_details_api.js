const UserApp=require('express').Router()
const UserSchema=require('../models/user_details_models')
const bcrypt=require('bcrypt')
const {verifyToken,userRole}=require('../api_auth')
const jwt=require('jsonwebtoken')

UserApp.post('/add/user_details',async(req,res)=>{
    try{
        const hashed_passwword=await bcrypt.hash(req.body.password,10)
        const user_detail=await UserSchema.create({...req.body,password:hashed_passwword})
        res.status(201).send({message:'user details saved',user_detail})
    }catch(err){
        console.log({message:'error in saving user details',error:err.message})
        res.status(500).send({message:'error in saving user details',error:err.message})
    }
})

UserApp.get('/userdetails',verifyToken,userRole,async(req,res)=>{
    try{
        const user_details=await UserSchema.find()
        res.status(200).send({message:'user details:',user_details})
    }catch(err){
        console.log({message:'error in fetching user details',error:err.message})
        res.status(500).send({message:'error in fetching user details',error:err.message})
    }
})

UserApp.post('/login',async(req,res)=>{
    try{
        const user=await UserSchema.findOne({email:req.body.email})
        if(!user) res.status(401).send({message:'invalid email or password'})
        const hashed_pw=await bcrypt.compare(req.body.password,user.password)
        if(!hashed_pw) res.status(401).send({message:'invalid email or password'})
        const token=jwt.sign({email:user.email,role:user.role},process.env.jwt_key)
        res.status(200).send({message:'login successful',token})
    }catch(err){
        console.log({message:'error in login',error:err.message})
        res.status(500).send({message:'error in login',error:err.message})
    }
})

module.exports=UserApp