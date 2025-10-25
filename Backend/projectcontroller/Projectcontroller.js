const mern=require("../Router/Models/ProjectModel")


//add project





exports.addprojectdetails=async(req,res)=>{
    try{
        const{projectname,projectmanager, tmembers,status}=req.body

        const existingproject=await mern.findOne({projectname})
        if(existingproject){
            res.status==406("project already exist")
        }
        else{
           const newproject=new mern({projectname,projectmanager, tmembers,status})
           await newproject.save()
           res.status(200).json(newproject)
        }
        }catch(err){
            res.status(404).json(err)
        }
        
    }



//display all project

exports.displayproject=async(req,res)=>{

    try{
        const displayproject=await mern.find()
        res.status(200).json(displayproject)

    }
    catch(err){
        res.status(404).json(err)

    }
}

//edit project



exports.editproject = async (req, res) => {
  const { id } = req.params
  const { projectname,projectmanager, tmembers,status} = req.body

  try {
    const editproject = await mern.findByIdAndUpdate({ _id: id }, {projectname,projectmanager, tmembers,status }, { new: true })
    res.status(200).json(editproject)
  }
  catch (err) {
    res.status(401).json(err)




  }
}


//delete project

exports.deleteproject = async (req, res) => {

  const { id } = req.params
  console.log(req.params);

  try {
    const deleteproject = await mern.findByIdAndDelete({ _id: id })
    res.status(200).json(deleteproject)
  }
  catch (err) {
    res.status(401).json(err)
  }
}