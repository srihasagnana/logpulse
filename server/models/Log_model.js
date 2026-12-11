const mongoose = require('mongoose');

const LogSchema=mongoose.Schema({
    serviceName:{
        type:String,
        required:true
    },
    endpoint:{
        type:String,
        required:true
    },
    method:{
        type:String,
        required:true
    },
    statusCode:{
        type:Number,
        required:true
    },
    //milliseconds the API took to respond
    latencyMs:{
        type:Number,
        required:true
    },
    errorMessage:{
        type:String
    },
    timestamp:{
        type:Date,
        default:Date.now
    }
})

module.exports=mongoose.model('Log',LogSchema)