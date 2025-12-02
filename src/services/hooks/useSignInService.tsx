import React from 'react'
import { usePageLoader } from '../../context/PageLoader'
import {useForm} from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { loginSchema, type LoginInput } from '../../schema/loginSchema';
import { loginService } from '../authServices/loginService';
import { useDispatch } from 'react-redux';
import { type AppDispatch } from '../../store/store';
import { setUserSession } from '../../store/Slices/UserSession';
import { useNavigate } from 'react-router-dom';


export default function useSignInService() {
    const {setLoading} = usePageLoader();
    const navigate = useNavigate()
    const dispatch = useDispatch<AppDispatch>()
    const formMethod = useForm<LoginInput>({
        resolver: zodResolver(loginSchema)
    })
    const handleSubmission = formMethod.handleSubmit(async (formData)=>{
        try {
            setLoading(true)
            const res =  await loginService(formData);
            const newUserSession = res.data.data;
            dispatch(setUserSession(newUserSession));
            navigate("/", {replace:true}); 
        } catch (error) {
            console.log(error);
        }finally{
            setLoading(false)
        }
    })
    return{
        handleSubmission,
        ...formMethod
    }
}