import clsx from 'clsx'
import React, { type PropsWithChildren } from 'react'

type Props = {className?:string} & PropsWithChildren

export default function PageContentWrapper({className="", children}: Props) {
    const classes = clsx(
        "bg-surface p-s6 border-s025 shadow-y space-y-s6 border-border-low rounded-sm",
        className
    )

  return (
    <div className={classes}>{children}</div>
  )
}