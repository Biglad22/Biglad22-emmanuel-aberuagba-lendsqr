import React from 'react'
import { Outlet } from 'react-router-dom'
import images from '../../assets/images'

function Layout() {
  return (
    <section className='flex bg-surface relative h-screen flex-col gap-s8 md:gap-s0 lg:flex-row  items-stretch'>
        <div className='p-page mx-auto lg:mx-0 lg:absolute lg:top-s8 lg:left-s8'>
          <img src="/logo.svg" alt="lendsqr logo" className='h-s8 sm:h-s10 w-auto pt-s04 box-content' />
        </div>
        <div className='p-page hidden md:flex justify-center flex-col md:flex-1 order-2 lg:order-1 items-start'>
          <div className='w-full'>
              <img className='w-full' src={images.AuthenticationLayoutArt} alt="Authentication layout image" />
          </div>
        </div>
        <div className='lg:shadow-y md:flex-1 order-1 px-page py-s0 lg:py-page  bg-surface flex items-center lg:order-2'>
          <div className='mx-auto text-center lg:text-left w-full sm:max-w-seven-tenth lg:max-w-full'>
            <Outlet />
          </div>  
        </div>
    </section>
  )
}

export default Layout;