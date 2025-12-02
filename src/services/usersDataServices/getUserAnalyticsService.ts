import api from "../api";


export const getUsersAnalyticsService =async()=>{
    return api.get("/users/analytics");
}