import api from "../api";


export const getUserDataService =async(userId:string)=>{
    return api.get(`/users/${userId}`);
}