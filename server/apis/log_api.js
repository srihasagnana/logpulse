const LogSchema=require('../models/Log_model')
const LogApp=require('express').Router()
const {verifyApiKey}=require('../api_auth')
const axios=require('axios')
const IncidentSchema=require('../models/Incident_model')

// post
LogApp.post('/add/log_details',verifyApiKey,async(req,res)=>{
    try{
        const log_detail=req.body
        await LogSchema.create(log_detail)
        const recent_logs=await LogSchema.find({serviceName:log_detail.serviceName}).sort({createdAt:-1}).limit(15)
        const py_response=await axios.post(process.env.ai_server_url,{logs:recent_logs})
        if(py_response.data.is_anomaly){
            const existing_open=IncidentSchema.findOne({
                serviceName:log_detail.serviceName ,
                status:"open"
            })
            if(!existing_open){
                await IncidentSchema.create({
                    serviceName:log_detail.serviceName ,
                    severity:py_response.data.severity,
                    status:"open",
                    aiRootCause:py_response.data.summary
                })
                console.log(`incident created ${log_detail.serviceName}`)
            }else{
                console.log(`existing incident ${log_detail.serviceName }`)
            }
        }
        console.log("response from ai server:",py_response.data)
        res.status(201).send({message:'log details saved'})
    }catch(err) {
        res.status(400).send({message:'error in saving log details',error:err.message})
    }
})

// get
LogApp.get('/log_details',verifyApiKey,async(req,res)=>{
    try{
        const log_details=await LogSchema.find({serviceName:req.query.serviceName})
        res.status(200).send({message:'log details:',log_details})
    }catch(err) {
        res.status(400).send({message:'error in fetching log details',error:err.message})
    }
})

module.exports=LogApp