import React, { useRef, useState } from 'react'
import type { UserType } from '../../../../types/userType'
import UserStatusBadge from '../userStatusBadge/UserStatusBadge';
import { Button } from '../../../ui/Button';
import Menu from '../../../ui/Menu';
import { useClickOutside } from '../../../../hooks/useClickOutside';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faEllipsisV, faEye, faUserCheck, faUserXmark } from '@fortawesome/free-solid-svg-icons';
import { useNavigate } from 'react-router-dom';
import type { RootState } from '../../../../store/store';

type Props = {} & UserType;

export default function UserRow({...user}: Props) {
    const [isOpen, setIsOpen] = useState<boolean>(false);
    const {ref, triggerRef} = useClickOutside(()=>{
        if(isOpen)setIsOpen(false)
    });
   
    const [openUpwards, setOpenUpwards] = useState(false);
    const toggleMenu = () => setIsOpen(prev => !prev);

    // Once the menu is open, measure its height and compute direction
    React.useLayoutEffect(() => {
        if (isOpen && triggerRef.current && ref.current) {
            const triggerRect = triggerRef.current.getBoundingClientRect();
            const menuRect = ref.current.getBoundingClientRect();
            const spaceBelow = window.innerHeight - triggerRect.bottom;
            setOpenUpwards(spaceBelow < menuRect.height);
        }
    }, [isOpen]);

    const navigate = useNavigate();
    
  return (
    <tr>
        <td>{user.organization}</td>
        <td className='truncate'>{user.userName}</td>
        <td className='truncate'>{user.email}</td>
        <td>{user.phoneNumber || "NULL"}</td>
        <td className='truncate'>{user.date_joined}</td>
        <td>
            <UserStatusBadge status={user.status} />
        </td>
         <td >
            <div className="relative">

                <Button
                    ref={triggerRef}
                    variant="link"
                    type="button"
                    className={isOpen? "bg-primary-hover":""}
                    rounded
                    onClick={toggleMenu}
                >
                    <FontAwesomeIcon icon={faEllipsisV} size="lg" className="text-text" />
                </Button>

                {isOpen && (
                    <div
                        ref={ref}
                        className={`absolute z-20 right-s0 ${
                            openUpwards ? "bottom-full" : "top-full"
                        }`}
                    >
                        <Menu
                            className="min-w-fit w-fit"
                            buttons={[
                                { title: "view details", 
                                    icon: <FontAwesomeIcon icon={faEye} />,
                                    onClick() {
                                        navigate(`/users/${user.id}`)
                                    },
                                },
                                { title: "blacklist user", icon: <FontAwesomeIcon icon={faUserXmark} /> },
                                { title: "activate user", icon: <FontAwesomeIcon icon={faUserCheck} /> },
                            ]}
                        />
                    </div>
                )}
            </div>
            </td>
    </tr>
  )
}