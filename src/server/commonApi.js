import axios from "axios";

const commonApi = async(httpMethod,url,reqBody,)=>{
    const reqConfig ={
        method:httpMethod,
        url,
        data:reqBody,
       
    }
    return await axios(reqConfig).then(res=>{
        return res
    }).catch(error=>{
        return error
    })
}
export default commonApi