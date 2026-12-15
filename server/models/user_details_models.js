const mongoose=require('mongoose')
// login account details of the user stored in the database
const userDetailsSchema=mongoose.Schema({
    name:{
        type:String,
        required:true
    },
    email:{
        type:String,
        required:true,
        unique: true
    },
    password:{
        type:String,
        required:true
    },
    role:{
        type:String
    }
})

module.exports=mongoose.model('userDetails',userDetailsSchema)