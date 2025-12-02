import React from "react";
import { useForm, Controller } from "react-hook-form";
import clsx from "clsx";
import { Input } from "../../../ui/Input";
import { Button } from "../../../ui/Button";
import Select from "../../../ui/SelectInput";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faX } from "@fortawesome/free-solid-svg-icons";
import style from "./FilterForm.module.scss";
import type { UsersFilters } from "../../../../services/hooks/useUsersServices";

type Props = {
  className?: string;
  onClose?: () => void;
  onApply?: (filters?: UsersFilters) => void;
  initialValues?: UsersFilters;
};

export default function FilterForm({
  className,
  onClose,
  onApply,
  initialValues,
}: Props) {
  const wrapperClass = clsx(className, style["wrapper"]);

  const { control, handleSubmit, reset } = useForm<UsersFilters>({
    defaultValues: {
      userName: initialValues?.userName ?? "",
      email: initialValues?.email ?? "",
      role: initialValues?.role ?? "",
      phoneNumber: initialValues?.phoneNumber ?? "",
      dateJoined: initialValues?.dateJoined ?? "",
      status: initialValues?.status ?? "",
    },
  });

  const apply = (data: UsersFilters) => {
    // remove empty strings
    const cleaned: Partial<UsersFilters> = {};
    Object.entries(data).forEach(([k, v]) => {
      if (v !== undefined && v !== null && String(v).trim() !== "") {
        // @ts-ignore
        cleaned[k] = v;
      }
    });

    onApply?.(Object.keys(cleaned).length ? (cleaned as UsersFilters) : undefined);
  };

  const handleReset = () => {
    reset({
      userName: initialValues?.userName ?? "",
      email: initialValues?.email ?? "",
      role: initialValues?.role ?? "",
      phoneNumber: initialValues?.phoneNumber ?? "",
      dateJoined: initialValues?.dateJoined ?? "",
      status: initialValues?.status ?? "",
    });
    // propagate cleared filters upstream
    onApply?.(undefined);
  };

  return (
    <div className={wrapperClass}>
      <form
        onSubmit={handleSubmit(apply)}
        className="w-full space-y-s4"
        noValidate
      >
        <div className="py-s1 flex items-center justify-between sm:hidden">
          <h6 className="text-sm sm:text-base high-emphasis-text">Filters</h6>
          <Button type="button" variant="link" onClick={onClose}>
            <FontAwesomeIcon icon={faX} />
          </Button>
        </div>

        <Controller
          control={control}
          name="userName"
          render={({ field }) => (
            <Input
              rounded
              label="Username"
              placeholder="Username"
              {...field}
            />
          )}
        />

        <Controller
          control={control}
          name="email"
          render={({ field }) => (
            <Input rounded label="Email" placeholder="email" {...field} />
          )}
        />

        <Controller
          control={control}
          name="role"
          render={({ field }) => (
            <Select
              label="Role"
              placeholder="Choose role"
              className="capitalize medium-emphasis-text"
              rounded
              containerSize="md"
              options={[
                { label: "Any", value: "" },
                { label: "Admin", value: "admin" },
                { label: "Editor", value: "editor" },
                { label: "Viewer", value: "viewer" },
              ]}
              value={field.value ?? ""}
              onChange={(v: string) => field.onChange(v)}
            />
          )}
        />

        <Controller
          control={control}
          name="phoneNumber"
          render={({ field }) => (
            <Input
              rounded
              label="Phone number"
              placeholder="Phone number"
              className="placeholder:capitalize"
              {...field}
            />
          )}
        />

        <Controller
          control={control}
          name="dateJoined"
          render={({ field }) => (
            <Input
              rounded
              label="Date joined"
              placeholder="Date"
              type="date"
              className="placeholder:capitalize"
              {...field}
            />
          )}
        />

        <Controller
          control={control}
          name="status"
          render={({ field }) => (
            <Select
              label="Status"
              placeholder="Choose status"
              className="capitalize medium-emphasis-text"
              rounded
              containerSize="md"
              options={[
                { label: "Any", value: "" },
                { label: "Active", value: "active" },
                { label: "Inactive", value: "inactive" },
                { label: "Pending", value: "pending" },
                { label: "Blacklisted", value: "blacklisted" },
              ]}
              value={field.value ?? ""}
              onChange={(v: string) => field.onChange(v)}
            />
          )}
        />

        <div className="flex items-center gap-s4">
          <Button type="button" variant="outline" className="flex-1" onClick={handleReset}>
            Reset
          </Button>
          <Button type="submit" className="flex-1">
            Filter
          </Button>
        </div>
      </form>
    </div>
  );
}