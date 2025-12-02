import React from 'react'
import { useDispatch } from 'react-redux'
import { clearUserSession } from '../../store/Slices/UserSession';


export default function useSignOutService() {
    const dispatch = useDispatch();

    const requestSignOut = () =>{
        dispatch(clearUserSession());
    }

    return{requestSignOut}
}