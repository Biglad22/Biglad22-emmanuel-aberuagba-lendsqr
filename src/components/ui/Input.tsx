import React, { useState, type ReactNode } from "react";
import styles from "../../styles/componentsStyles/Input.module.scss";
import clsx from "clsx";

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
  containerSize?: "sm" | "md" | "lg";
  containerClass?:string;
  suffix?:ReactNode;
  rounded?:boolean;
}

export const Input = React.forwardRef<HTMLInputElement, InputProps>(
  ({ label, error, className="", rounded, type, containerClass="", containerSize="md", suffix, ...props }, ref) => {

    const [inputType, setInputType] = useState<typeof type>(type);

    const inputClass = clsx(
      styles.input, 
        styles[containerSize],
      className,
      "flex-1 border-s0 min-w-auto box-content placeholder:capitalize  medium-emphasis-text text-xs sm:text-sm",
      rounded? "rounded-md" : "rounded-sm",
    )
    
    const typeSwitch = () =>{
      if (type !== "password") return;
      setInputType(prev => prev == "password"? "text" : "password");
    }

    return (
      <div className="space-y-s2 w-full">
        {label && (<label>
          <span className={`${error? "text-custom-red-foreground": "high-emphasis-text"} capitalize w-fit text-sm block sm:text-base`}>{label}</span>
        </label>)}

        <div className={
          clsx(
            containerClass,
            "border-s025 border-border flex w-full",
            rounded? "rounded-md" : "rounded-sm",
          )}>
          <input
            ref={ref}
            type={inputType}
            className={inputClass}
            {...props}
          />
          {
            suffix && (suffix)
          }
          {type == "password"  && (<button type="button" className="p-s2 bg-transparent text-primary font-medium" onClick={typeSwitch}>
            {inputType == "password"? "show" : "hide"}
          </button>)}
        </div>

        {error && <small className={`${error? "text-custom-red-foreground": "medium-emphasis-text"} block w-fit text-xs sm:text-sm`}>{error}</small>}
      </div>
    );
  }
);
