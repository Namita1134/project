import axios from "axios"



const commonAPI = async (httpMethod, reqBody) => {
    const reqConfig = {
        method: httpMethod,

        data: reqBody,
    }
    return await axios(reqConfig).then(res => {
        return res
    }).catch(err => {
        return err
    })

}
export default commonAPI



