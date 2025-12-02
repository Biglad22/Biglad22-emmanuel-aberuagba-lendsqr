import clsx from 'clsx';
import React, { type ReactNode } from 'react'

type Props = {
    className?:string;
    buttons: Array<{
        title:string | ReactNode;
        icon?:ReactNode;
        onClick?: (e?:React.MouseEvent<HTMLButtonElement, MouseEvent>)=>void
    }>
}

export default function Menu({buttons,className=""}: Props) {
    const classes = clsx(
        'h-fit rounded-md bg-surface border-s025 border-border-low overflow-hidden shadow-x p-s025',
        className
    )
  return (
    <div className={classes}>
        {
            buttons.map(({title, icon, onClick})=>(
                <button onClick={onClick} type='button' className='min-w-fit text-nowrap w-full bg-surface px-s4 py-s3 flex gap-s4 hover:bg-primary-hover text-xs sm:text-sm items-center justify-left gap-s25 text-text font-medium w-full capitalize'>
                    {icon && (
                        <span className='block'>
                            {icon}
                        </span>)
                    }
                    {title}
                </button>
            ))
        }
    </div>
  )
}