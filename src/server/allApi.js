import commonApi from "./commonApi";
import SERVERURL from "./serverURL";

export const addUser =async(reqBody)=>{
    return await commonApi("POST",`${SERVERURL}/add-details`,reqBody)
}
export const getAllUser =async (searchKey)=>{
    return await commonApi("GET",`${SERVERURL}/all-users?search=${searchKey}`,{})
}
export const deleteUser =async (id)=>{
    return await commonApi("DELETE",`${SERVERURL}/delete-user/${id}`,{})
}
export const editUser =async (id,reqBody)=>{
    return await commonApi("PUT",`${SERVERURL}/edit-user/${id}`,reqBody)
}
