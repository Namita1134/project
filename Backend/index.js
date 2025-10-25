require('dotenv').config()
const express= require("express")
const cors=require("cors")
require("./DB/Db")
const router=require("./Router/Routes")

const studentServer=express()  
studentServer.use(cors())
studentServer.use(express.json())
studentServer.use(router)


PORT=process.env.PORT||3000

studentServer.listen(PORT,()=>{
    console.log(`Server running at port =${PORT}`);
    
})

studentServer.get('/',(req,res)=>{
    res.status(200).send("server running at port 3000 and waiting for client request !!!")
})