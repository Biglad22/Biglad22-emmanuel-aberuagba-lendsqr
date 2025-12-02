import React, { type ComponentProps } from 'react'
import SideBarLink from './sideBarLink/SideBarLink';

type Props = {
    header:string;
    links: Array<ComponentProps<typeof SideBarLink>>
}

export default function GroupedLinks({
    header,
    links
}: Props) {
  return (
    <div className='space-y-s1'>
        <small className='text-xs text-text font-medium sm:hidden md:block  px-s6 py-s2 sm:text-sm uppercase block'>
            {header}
        </small>
        <>
            {
                links.map((props, idx)=>(
                    <SideBarLink {...props} key={idx} />
                ))
            }
        </>
    </div>
  )
}