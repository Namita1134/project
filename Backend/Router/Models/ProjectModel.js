const mongoose=require("mongoose")
const projectSchema=new mongoose.Schema({

    projectname:{
        type:String,
        require:true
    },
    projectmanager:{
        type:String,
        require:true

    },
    tmembers:{
        type:String,
         require:true
    },
   
    status:{
        type:String,
        require:true
    },
    
   

   

})

const mern=mongoose.model("mern",projectSchema)

module.exports=mern