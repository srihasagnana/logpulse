const axios=require('axios')
require('dotenv').config({path:'../.env'})

const simulateTraffic=async ()=>{
   const healthyLog = {
        serviceName: 'payment-service',
        endpoint: '/api/pay',
        method: 'POST',
        statusCode: 200,
        latencyMs: 120
    }

    const brokenLog = {
        serviceName: 'payment-service',
        endpoint: '/api/pay',
        method: 'POST',
        statusCode: 50,
        latencyMs: 320,
        errorMessage: 'Database connection failed'
    }

    const batch=[
        ...Array(8).fill(healthyLog),
        ...Array(3).fill(brokenLog)
    ]
    for(let i=0;i<batch.length;i++){
        try{
            const fake_data=await axios.post('http://localhost:4000/log_api/add/log_details', batch[i],
                {headers:{
                    'apikey':process.env.secret_key
                }}
            );
            if(fake_data.status==201) console.log("fake data sent to logpulse")
                else console.log("error in sending fake data to logpulse")
        }catch(err) {
            console.log("error in sending fake data to logpulse",err.message)
        }
    }
}

simulateTraffic()
module.exports=simulateTraffic