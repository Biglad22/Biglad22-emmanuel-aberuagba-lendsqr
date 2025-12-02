import api from "../api";


export const loginService =async(formData:{
    email:string,
    password:string
})=>{
    return api.post("/login",formData, {headers:{
        "No-Auth":true
    }});
}