import React from 'react';
import style from "./usersStatsCard.module.scss";
import clsx from 'clsx';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';

type Props = {
    theme : "purple" | "lavender" | "orange" | "pink";
    title:string;
    value: string | number;
    icon:any;
    className?:string
}

export default function UsersStatsCard({theme, icon, title, value, className}: Props) {

    const wrapperStyle = clsx(
        style["card-wrapper"],
        className,
        "space-y-s4"
    )

    const iconStyle = clsx(
        style["card-icon"],
        style[theme],
        "rounded-full block p-s5 w-fit text-nowrap"
    )

    return (
        <div className={wrapperStyle}>
            <span className={iconStyle}>
                <FontAwesomeIcon icon={icon} size='lg' />
            </span>
            <p className='high-emphasis-text uppercase text-text text-xs sm:text-sm'>{title}</p>
            <h3 className='text-xl sm:text-2xl text-secondary font-bold block capitalize'>
                {value.toLocaleString()}
            </h3>
        </div>
    )
}