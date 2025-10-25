import commonAPI from "./CommonAPI";
import SERVER_URL from "./SERVER_URL.JS";

//add project details
export const addProjectAPI=async(reqBody)=>{
    return await commonAPI("post",`${SERVER_URL}/add-projects`,reqBody)

}

//display all project
export const getEmployeeAPI=async()=>{
    return await commonAPI("get",`${SERVER_URL}/display-project`,{})
}

//delete student 
export const deleteEmployeeAPI=async(stdid)=>{
    return await commonAPI("DELETE",`${SERVER_URL}/delete-project/${stdid}`,"")
}

//edit student

export const EditEmployeeAPI=async(id,reqBody)=>{
    return await commonAPI("put",`${SERVER_URL}/edit-project/${id}`,reqBody)
}