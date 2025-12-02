import React from 'react'
import NavBar from '../../components/navBar/NavBar'
import SideBarWrapper from '../../components/sidebar/SideBarWrapper'
import { Outlet } from 'react-router-dom'
import { useSelector } from 'react-redux';
import type { RootState } from '../../store/store';
import clsx from 'clsx';

export default function Layout() {
  const isOpen = useSelector((state: RootState) => state.ui?.isSidebarOpen);
  const sideBarStyle = clsx(
    'absolute lg:static z-50 w-fit sm:w-s67  xl:w-fifth transition-smooth',
    isOpen? "left-s0" : "-left-full"
  );

  return (
    <section className='bg-background flex  flex-col  h-screen'>
      <NavBar className='z-top' />
      <main className='flex-1 overflow-y-auto'>
        <div className='flex relative flex-row h-full max-h-full'>
            <SideBarWrapper className={sideBarStyle} />
            <div className='flex-1 p-page overflow-y-auto h-full '>
              <div className='min-h-fit h-full w-full'>
                <Outlet />
              </div>
            </div>
        </div>
      </main>
    </section>
  )
}