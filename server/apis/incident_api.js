const IncidentApp=require('express').Router()
const { verifyToken } = require('../api_auth')
const IncidentSchema=require('../models/Incident_model')

IncidentApp.post('/add/incident_details',verifyToken,async(req,res)=>{
    try{
        const incident_detail=await IncidentSchema.create(req.body)
        res.status(201).send({message:'incident details saved',incident_detail})
    }catch(err){
        res.status(400).send({message:'error saving incident details',error:err.message})
    }
})

IncidentApp.get('/incident_details',verifyToken,async(req,res)=>{
    try{
        const incident_details=await IncidentSchema.find()
        res.status(200).send({message:'incident details:',incident_details})
    }catch(err){
        res.status(400).send({message:'error fetching incident details',error:err.message})
    }
})

IncidentApp.get('/incident_detail/service_name',verifyToken,async (req,res)=>{
    try{
        const incident_detail=await IncidentSchema.find({servicename:req.body.servicename})
        if(!incident_detail){
            return res.status(404).send({message:'incident details not found'})
        }res.status(200).send({message:'incident details:',incident_detail})
    }catch(err){
        res.status(400).send({message:'error fetching incident details',error:err.message})
    }
})

IncidentApp.patch('/update/incident_details/:_id',verifyToken,async(req,res)=>{
    try{
        const incident_detail=await IncidentSchema.findByIdAndUpdate(req.params._id,req.body,{new:true,runValidators:true})
        if(!incident_detail){
            return res.status(404).send({message:'incident details not found'})
        }
        if(incident_detail.status=='resolved' && !incident_detail.resolutionNotes){
            return res.status(400).send({message:'resolution notes are required when status is resolved'})
        }
        res.status(200).send({message:'incident details updated',incident_detail})
    }catch(err){
        res.status(400).send({message:'error updating incident details',error:err.message})
    }
})

module.exports=IncidentApp