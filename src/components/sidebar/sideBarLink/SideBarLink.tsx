import React, { type ElementType } from 'react'
import { NavLink } from 'react-router-dom'
import style from "./sideBarLinkStyle.module.scss"
import clsx from 'clsx';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';

type Props = {
  to?:string;
  title:string;
  icon?: any;
  onClick?:()=>void;
}

export default function SideBarLink({title, to, icon: Icon,  onClick}: Props) {
  const generalClass = "flex  capitalize gap-s4 items-center w-full px-s6 text-sm sm:text-base py-s2";
  const classes = (isActive : boolean) => clsx(
    isActive && style["isActive"], 
    (isActive || !to)? "" : style["hoverable"],
    style["wrapper"],
    generalClass
  )

  if(to){
    return (
      <NavLink className={({ isActive }) => classes(isActive)} to={to}>
          {Icon && (<FontAwesomeIcon icon={Icon} />)}
          <span>{title}</span>
      </NavLink>
    )
  }
  else if(onClick){
    return (<button onClick={onClick} className={`text-secondary ${style["hoverable"]} ${generalClass} ${style["wrapper"]}`}>
      {Icon && (<FontAwesomeIcon icon={Icon} />)}
      <span>{title}</span>
    </button>)
  }

  return (
    <p className={classes(false)}>
        {Icon && (<FontAwesomeIcon icon={Icon} />)}
        <span>{title}</span>
    </p>
  )
}