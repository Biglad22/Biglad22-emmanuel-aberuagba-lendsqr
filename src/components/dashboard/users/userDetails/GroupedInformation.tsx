import React, { type ComponentProps } from 'react'
import SingleInformation from './SingleInformation';
import clsx from 'clsx';
import style from "./groupedInformation.module.scss"

type Props = {
    className?:string;
    header: string;
    data: Array<ComponentProps<typeof SingleInformation>>
}

export default function GroupedInformation({data, header, className=""}: Props) {
    const wrapper = clsx(
        className,
        "space-y-s6 xl:space-y-s10"
    )
    const contentWrapper = clsx(
        'w-full gap-s6 xl:gap-s10',
        style["info-grid"]
    )
return (
    <div className={wrapper}>
        <div>
           <div>
                <p className='text-secondary font-medium capitalize'>{header}</p>
            </div> 
        </div>
        <div className={contentWrapper}>
            {data.map((props, idx)=>(
                <div>
                    <SingleInformation className='max-w-full' {...props} key={idx} />
                </div>
            ))}
        </div>
    </div>
  )
}