import { faArrowDownShortWide } from '@fortawesome/free-solid-svg-icons';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import React, { forwardRef } from 'react';

type Props = {
  title: string;
  onClick: (e: React.MouseEvent<HTMLButtonElement, MouseEvent>) => void;
};

// Correctly typing the ref for a button element
const TableColumnHeader = forwardRef<HTMLButtonElement, Props>(
  ({ title, onClick }, ref) => {
    return (
      <th className="uppercase space-x-s2 high-emphasis-text text-nowrap text-start">
        <span>{title}</span>
        <button ref={ref} className='high-emphasis-text' onClick={(e)=>onClick(e)}>
          <FontAwesomeIcon icon={faArrowDownShortWide} />
        </button>
      </th>
    );
  }
);

export default TableColumnHeader;
