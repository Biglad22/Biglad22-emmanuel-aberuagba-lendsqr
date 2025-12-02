import clsx from "clsx";
import { NavLink } from "react-router-dom";

export type TabItem = {
  label: string;
  to: string;
};

type TabsProps = {
  tabs: TabItem[];
  className?: string;
};

export function Tabs({ tabs, className = "" }: TabsProps) {

    const wrapper = clsx(
        "flex overflow-x-auto gap-s4 hide-scroller",
        className
    )

    const tabButtonStyle = ({isActive}: any) => clsx(
        "px-s4 sm:px-s6 py-s25 border-b-s05 text-nowrap rounded-t-sm",
        isActive ? "border-primary text-primary"
        : "border-transparent inverse-text hover:bg-primary-hover"
    ) 
  return (
    <div className={wrapper}>
      {tabs.map((tab) => (
        <NavLink
          key={tab.to}
          to={tab.to}
          className={tabButtonStyle}
        >
          {tab.label}
        </NavLink>
      ))}
    </div>
  );
}
