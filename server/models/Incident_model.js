const mongoose = require('mongoose');

const IncidentSchema=mongoose.Schema({
    serviceName:{
        type:String,
        required:true
    },
    //How urgent an incident is
    severity:{
        type:String,
        required:true
    },
    status:{
        type:String,
        enum:['open', 'resolved'],
        required:true
    },
    // explanation of your Python RAG service writes later
    aiRootCause:{
        type:String
    },
    // What the human engineer types after fixing the bug so LogPulse remembers the fix next time.
    resolutionNotes:{
        type:String
    },
    createdAt:{
        type:Date,
        default:Date.now
    }
})

module.exports=mongoose.model('Incident',IncidentSchema)