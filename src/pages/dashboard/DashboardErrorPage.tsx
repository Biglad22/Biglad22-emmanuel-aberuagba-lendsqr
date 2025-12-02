import React from 'react'
import images from '../../assets/images'
import BackButton from '../../components/dashboard/ui/BackButton'
import PageTitle from '../../components/dashboard/ui/PageTitle'


export default function DashboardErrorPage() {
  return (
    <div className='p-page h-full'>
      <div className='h-half w-fit mx-auto'>
        <img src={images.MenAtWorkImage} alt="still under construction" className='h-full' />
      </div>
      <div className='text-center space-y-s2'>
        <PageTitle title='Opps' />
        <p className='medium-emphasis-text capitalize text-sm sm:text-base'>Page is still under construction</p>
        <div className='w-fit mx-auto py-s4'>
          <BackButton to='/users' label='go home' />
        </div>
      </div>
    </div>
  )
}