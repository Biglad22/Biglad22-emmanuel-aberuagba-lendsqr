import React from 'react'
import type { UserStatus } from '../../../../types/userType'
import style from "./userStatus.module.scss"
import clsx from 'clsx';

type Props = {
  className?:String;
  status: UserStatus;
}

export default function UserStatusBadge({status, className=""}: Props) {
  const classes = clsx(
    style["badge"],
    style[status],
    className,
    "py-s15 px-s3 text-xs sm:text-sm rounded-round block w-fit capitalize"
  )
  return (
    <small className={classes}>
      {status}
    </small>
  )
}