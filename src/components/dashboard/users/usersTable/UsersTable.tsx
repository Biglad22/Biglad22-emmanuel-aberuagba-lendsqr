import React, { useState, type ComponentProps } from "react";
import UserRow from "./UserRow";
import TableColumnHeader from "./TableColumnHeader";
import style from "./table.module.scss";
import clsx from "clsx";
import FilterForm from "../filterForm/FilterForm";
import PageContentWrapper from "../../../ui/PageContentWrapper";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faPlus } from "@fortawesome/free-solid-svg-icons";
import { Button } from "../../../ui/Button";
import { useClickOutside } from "../../../../hooks/useClickOutside";
import type { UserType } from "../../../../types/userType";
import type { UsersFilters } from "../../../../services/hooks/useUsersServices";
import Pagination from "../../../ui/Paginator";

type Props = {
  users: UserType[];
  // callbacks/props to control filtering & pagination (provided by page container)
  onApplyFilters?: (filters?: UsersFilters) => void;
  currentFilters?: UsersFilters;
  page?: number;
  setPage?: (n: number) => void;
};

export default function UsersTable({
  users,
  onApplyFilters,
  currentFilters,
  setPage,
}: Props) {
  const tableStyle = clsx("min-w-full");
  const [addUser, setAddUser] = useState<boolean>(false);
  const { ref, triggerRef } = useClickOutside(() => {
    if (addUser) setAddUser(false);
  });
  const handleMenu = (e:React.MouseEvent<HTMLButtonElement, MouseEvent>) => {
    console.log("clicked");
    e.stopPropagation();
    setAddUser((prev) => !prev);
  }

  return (
    <PageContentWrapper className={style["table-wrapper"]}>
      <div className="sm:relative pb-s2">
        {addUser && (
          <div ref={ref} className="top-s0 sm:top-full left-s0 absolute z-40">
            <FilterForm
              onClose={() => setAddUser(false)}
              onApply={(filters?: UsersFilters) => {
                onApplyFilters?.(filters);
                setAddUser(false);
                setPage?.(1);
              }}
              className=" w-full sm:w-s67 min-h-full sm:min-h-fit  "
              initialValues={currentFilters}
            />
          </div>
        )}
      </div>

      <table className={tableStyle}>
        <thead>
          <tr>
            <TableColumnHeader ref={triggerRef} onClick={handleMenu} title="organization" />
            <TableColumnHeader ref={triggerRef} onClick={handleMenu} title="username" />
            <TableColumnHeader ref={triggerRef} onClick={handleMenu} title="email" />
            <TableColumnHeader ref={triggerRef} onClick={handleMenu} title="phone number" />
            <TableColumnHeader ref={triggerRef} onClick={handleMenu} title="date joined" />
            <TableColumnHeader ref={triggerRef} onClick={handleMenu} title="status" />
          </tr>
        </thead>
        <tbody>
          {users.map((userData, idx) => (
            <UserRow key={userData.id ?? idx} {...userData} />
          ))}
        </tbody>
      </table>
    </PageContentWrapper>
  );
}