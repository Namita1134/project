const express=require("express")
const router=express.Router()
const projectcontroller=require("../projectcontroller/Projectcontroller")


//to add project

router.post("/add-projects",projectcontroller.addprojectdetails)

//display all students

router.get("/diaplay-project",projectcontroller.displayproject)

//edit project

router.put("/edit-project/:id",projectcontroller.editproject)


//delete project
router.delete("/delete-project/:id",projectcontroller.deleteproject)







module.exports=router