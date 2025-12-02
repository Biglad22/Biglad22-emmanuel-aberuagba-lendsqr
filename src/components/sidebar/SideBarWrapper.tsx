import clsx from 'clsx';
import SideBarLink from './sideBarLink/SideBarLink';
import GroupedLinks from './GroupedLinks';
import { sidebarLinksData } from '../../constants/sideBarLinksData';
import { faArrowRightFromBracket, faBriefcase, faHouse } from '@fortawesome/free-solid-svg-icons';
import Select from '../ui/SelectInput';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import useSignOutService from '../../services/hooks/useSignOutService';

type Props = {
  className?:string;
}

export default function SideBarWrapper({className=""}: Props) {
  const {requestSignOut} = useSignOutService()
    const wrapperStyle = clsx(
        className,
        "py-s6  space-y-s4 h-full bg-surface overflow-y-auto shadow-y hide-scroller",
    )
  return (
    <nav className={wrapperStyle}>
      <div className='px-s6'>
        <Select 
          rounded
          value="switch-organization"
          options={[{
            value:"switch-organization",
            label:"switch organization"
          }]} 
          prefix={<FontAwesomeIcon icon={faBriefcase} />}
          contained={false}
          className='text-secondary px-s1 capitalize'
        />
      </div>
      <SideBarLink title='dashboard' icon={faHouse} />
      <div className='space-y-s2'>
        {
          sidebarLinksData.map(({header, links})=>(
            <GroupedLinks header={header} key={header} links={links} />
          ))
        }
      </div>
      <div className='px-s6'>
        <hr className='border-border border-s025'/>
      </div>
      <SideBarLink title='logout' icon={faArrowRightFromBracket} onClick={requestSignOut}/>
      <div className='px-s8 py-s2'>
        <small className='medium-emphasis-text text-xxs sm:text-xs'>V1.2.0</small>
      </div>
    </nav>
  )
}