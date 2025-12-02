import React, { useState, useRef, useEffect, type ReactNode } from "react";
import Menu from "./Menu";
import styles from "../../styles/componentsStyles/Input.module.scss";
import clsx from "clsx";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faChevronDown } from "@fortawesome/free-solid-svg-icons";
import { useClickOutside } from "../../hooks/useClickOutside";

interface SelectOption {
  label: string | ReactNode;
  value: string;
}

interface SelectProps {
  label?: string;
  error?: string;
  options: SelectOption[];
  value?: string;
  onChange?: (v: string) => void;
  containerSize?: "sm" | "md" | "lg";
  containerClass?: string;
  rounded?: boolean;
  placeholder?: string;
  className?:string;
  prefix?: any;
  contained?:boolean
}

export default function Select({
  label,
  error,
  options,
  value,
  onChange,
  className="",
  placeholder = "Select…",
  containerClass = "",
  containerSize = "md",
  contained=true,
  rounded,
  prefix,
}: SelectProps) {
  const [open, setOpen] = useState(false);
  const selected = options.find(o => o.value === value);
  const {ref} = useClickOutside(()=>{
    setOpen(false)
  });

  const inputLikeClasses = clsx(
    styles.input,                // same base input style
    contained ? styles[containerSize] : "py-s2",       // sm, md, lg
    "flex-1 border-s0 min-w-auto box-content cursor-pointer",
    rounded ? "rounded-md" : "rounded-sm"
  );

  return (
    <div className="space-y-s05 w-full">
      {/* Label */}
      {label && (
        <label>
          <span
            className={clsx(
              error ? "text-custom-red-foreground" : "high-emphasis-text",
              "capitalize w-fit text-base block sm:text-base"
            )}
          >
            {label}
          </span>
        </label>
      )}

      {/* Container */}
      <div
        ref={ref}
        className={clsx(
          containerClass,
          "relative flex w-full",
          contained ? "border-s025 border-border" :"",
          rounded ? "rounded-md" : "rounded-sm"
        )}
      >
        {/* Display */}
        <button
          type="button"
          onClick={() => setOpen(prev => !prev)}
          className={clsx(
            inputLikeClasses,
            "text-left tex-sm text-nowrap sm:text-base flex items-center gap-s4 justify-between pr-s4",
            className
          )}
        >
          {
            prefix && (<span>
              {prefix}
          </span>)
          }
          <span className="flex-1" >
            {selected ? selected.label : placeholder}
          </span>

          <div className={`rotate ${open ? "open" : ""}`}>
            <FontAwesomeIcon icon={faChevronDown} size="sm" />
          </div>
        </button>

        {/* Dropdown */}
        {open && (
          <div className="absolute left-0 top-full w-full z-50 shadow-lg">
            <Menu
              className="w-full"
              buttons={options.map(option => ({
                title: option.label,
                onClick: (e?:React.MouseEvent<HTMLButtonElement, MouseEvent>) => {
                  e?.stopPropagation()
                  onChange?.(option.value);
                  setOpen(false);
                },
              }))}
            />
          </div>
        )}
      </div>

      {/* Error */}
      {error && (
        <small
          className={clsx(
            error ? "text-custom-red-foreground" : "medium-emphasis-text",
            "block w-fit text-xs sm:text-sm"
          )}
        >
          {error}
        </small>
      )}
    </div>
  );
}
