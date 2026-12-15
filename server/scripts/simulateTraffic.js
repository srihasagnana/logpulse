const axios=require('axios')
require('dotenv').config({path:'../.env'})

const simulateTraffic=async (res,req)=>{
   const details = {
    serviceName: "payment-service",
    endpoint: "/api/pay",
    method: "POST",
    statusCode: 500,
    latencyMs: 3000,
    errorMessage: "Database connection failed"
  };
    try{
        const fake_data=await axios.post('http://localhost:4000/log_api/add/log_details', details,
            {headers:{
                'x-api-key':process.env.secret_key
            }}
        );
        if(fake_data.status==201) console.log("fake data sent to logpulse")
            else console.log("error in sending fake data to logpulse")
    }catch(err) {
        console.log("error in sending fake data to logpulse",err.message)
    }
}

simulateTraffic()
module.exports=simulateTraffic