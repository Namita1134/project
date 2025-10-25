const mongoose=require("mongoose")
const CONNECTION_STRING=process.env.CONNECTION_STRING
mongoose.connect(CONNECTION_STRING).then(res=>{
    console.log("server conncted to mongodb")
    
}).catch(err=>{
    console.log("failed to connect");
    console.log(err);
    
    
})