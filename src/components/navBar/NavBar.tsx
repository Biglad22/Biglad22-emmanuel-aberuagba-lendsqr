import React from 'react'
import { Link } from 'react-router-dom'
import CurrentUserBadge from './CurrentUserBadge'
import { Input } from '../ui/Input'
import clsx from 'clsx'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faBell } from '@fortawesome/free-regular-svg-icons'
import { faMagnifyingGlass } from '@fortawesome/free-solid-svg-icons'
import { useSelector, useDispatch } from 'react-redux'
import type { RootState, AppDispatch } from '../../store/store'
import { toggleSidebar } from '../../store/Slices/uiSlice'
import { faBars } from '@fortawesome/free-solid-svg-icons'
import { Button } from '../ui/Button'

type Props = {className?:string}

export default function NavBar({className=""}: Props) {

    const wrapperClass = clsx(
        'flex flex-wrap gap-s4 pl-page pr-page py-s6 sm:pl-s6 bg-surface items-center shadow-y justify-between',
        className
    )
    const {userName, profilePicture} = useSelector((state:RootState)=>state.userSession)
    const dispatch = useDispatch<AppDispatch>();

  return (
    <nav className={wrapperClass}>
        <div className='gap-s4 flex items-center'>
            <button type="button" className='p-s1 lg:hidden text-primary' onClick={() => dispatch(toggleSidebar())} >
                <FontAwesomeIcon icon={faBars} size='xl' />
            </button>
            <img src="/logo.svg" className='h-s6 sm:h-s8 w-auto' />
        </div>
        <div className='order-3 w-full md:order-2 md:w-third min-w-fit'>
            <Input type='search' containerSize='md' containerClass='border-transparent'
                placeholder='Search for anything' 
                className='border-s025 rounded-md border-border border-r-s0 rounded-r-none placeholder:text-sm sm:placeholder:text-base' 
                suffix={<Button size='md' className='rounded-l-none rounded-r-md'>
                    <FontAwesomeIcon icon={faMagnifyingGlass}/>
                </Button>}
            />
        </div>

        <div className='flex w-fit order-2 md:order-3 items-center p-s0  gap-s4 '>
            <Link  to="/docs" className='underline font-roboto font-normal text-secondary normal-case text-sm sm:text-base'>
                Docs
            </Link>
            <Link to="/notifications" className='p-s05 text-secondary'>
                <FontAwesomeIcon icon={faBell}/>
            </Link>
            <CurrentUserBadge name={userName} img={profilePicture} />
        </div>
        
    </nav>
  )
}