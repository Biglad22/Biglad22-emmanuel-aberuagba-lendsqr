import clsx from 'clsx';
import React from 'react'

type Props = {
    title:string;
    value:string;
    className?:string;
}

export default function SingleInformation({className="", title,value}: Props) {
    
    const wrapper = clsx(
        className, 
        "space-y-s1 max-w-full"
    )

    return (
        <div className={wrapper}>
            <small className='uppercase block w-fit text-xxs sm:text-xs medium-emphasis-text'>
                {title}
            </small>
            <p title={value} className='text-sm sm:text-base block text-wrap max-w-full high-emphasis-text  capitalize'>{value}</p>
        </div>
    )
}