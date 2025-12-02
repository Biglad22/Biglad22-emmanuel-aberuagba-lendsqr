import { faArrowLeftLong } from '@fortawesome/free-solid-svg-icons';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import React from 'react'
import { Link } from 'react-router-dom';

type Props = {
    to: string;
    label:string;
}

export default function BackButton({label, to}: Props) {
  return (
    <Link className='flex gap-s2 items-center w-fit text-sm sm:text-base text-accent capitalize' to={to}>
        <FontAwesomeIcon icon={faArrowLeftLong} />
        <span>
            {label}
        </span>
    </Link>
  )
}