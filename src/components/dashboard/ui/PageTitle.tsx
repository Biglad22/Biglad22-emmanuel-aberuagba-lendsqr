import React from 'react'

type Props = {title:string}

export default function PageTitle({title}: Props) {
  return (
    <h3 className='text-xl sm:text-2xl text-secondary font-medium block capitalize'>
        {title}
    </h3>
  )
}