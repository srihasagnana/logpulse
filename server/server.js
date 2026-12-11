const express=require('express')
const app=express()
require('dotenv').config()
const mongoose=require('mongoose')
const userDetails=require('./models/user_details_models')
const Log=require('./models/Log_model')
const Incident=require('./models/Incident_model')
const LogApp=require('./apis/log_api')

port=process.env.port || 3000

app.use(express.json())
app.use('/log_api',LogApp)

app.listen(port,()=>{
    console.log(`server port: ${port}`)
})

mongoose.connect(process.env.mongo_url)
    console.log('mongodb connected')

app.use(userDetails)
app.use(Log)
app.use(Incident)

module.exports=app