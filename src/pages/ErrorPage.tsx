import React from 'react'
import PageTitle from '../components/dashboard/ui/PageTitle'
import BackButton from '../components/dashboard/ui/BackButton'
import images from '../assets/images'


export default function ErrorPage() {
  return (
    <div className='p-page h-screen'>
      <div className='h-seven-tenth w-fit mx-auto'>
        <img src={images.MenAtWorkImage} alt="still under construction" className='h-full' />
      </div>
      <div className='text-center space-y-s2'>
        <PageTitle title='Opps' />
        <p className='medium-emphasis-text capitalize text-sm sm:text-base'>Page is still under construction</p>
        <div className='w-fit mx-auto py-s4'>
          <BackButton to='/users' label='go back home' />
        </div>
      </div>
    </div>
  )
}