const LogSchema=require('../models/Log_model')
const LogApp=require('express').Router()

// post
LogApp.post('/add/log_details',async(req,res)=>{
    try{
        const log_detail=req.body
        awaitLogSchema.create(log_detail)
        res.status(201).send({message:'log details saved'})
    }catch(err) {
        res.status(400).send({message:'error in saving log details',error:err.message})
    }
})

// get
LogApp.get('/log_details',async(req,res)=>{
    try{
        const log_details=await LogSchema.find()
        res.status(200).send({message:'log details:',log_details})
    }catch(err) {
        res.status(400).send({message:'error in fetching log details',error:err.message})
    }
})

module.exports=LogApp