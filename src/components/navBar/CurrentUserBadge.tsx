import React, { useState } from 'react'
import images from '../../assets/images'
import Menu from '../ui/Menu';
import { useClickOutside } from '../../hooks/useClickOutside';
import useSignOutService from '../../services/hooks/useSignOutService';

type Props = {
    name:string;
    img?:string; 
}

export default function CurrentUserBadge({name, img}: Props) {
    const [isOpen, setIsOpen] = useState<boolean>(false);
    const {ref, triggerRef} = useClickOutside(()=>{
        if(isOpen)setIsOpen(false);
    })
    const {requestSignOut} = useSignOutService()
    const handleMenu =()=>setIsOpen(prev=>!prev);
  return (
    <div className='relative'>
        <button ref={triggerRef} onClick={handleMenu} className='bg-transparent border-s0 p-s025 flex items-center justify-center gap-s25 w-full'>
            <img src={img || images.AuthenticationLayoutArt} alt={`${name} profile picture`} className=' border-025 border-border w-s12 h-s12  rounded-full'  />
            <p className=' hidden sm:block font-medium text-secondary text-sm sm:text-base capitalize truncate'>
                {name}
            </p>
        </button>
        {isOpen && (
            <div ref={ref} className='absolute w-full top-full left-s0 min-w-fit'>
                <Menu 
                    buttons={[
                        {title:"log out", onClick() {
                            requestSignOut();
                        },}
                    ]}
                />
            </div>
           
        )}
    </div>
  )
}