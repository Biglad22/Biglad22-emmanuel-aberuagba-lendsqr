export type UserStatus = "active" | "inactive" | "blacklisted" | "pending";

export type UserType = {
    id:string;
    organization:string;
    userName:string;
    email:string;
    phoneNumber?:string;
    date_joined:string;
    status: UserStatus
}