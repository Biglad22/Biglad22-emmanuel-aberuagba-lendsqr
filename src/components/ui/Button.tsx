import React, { forwardRef } from "react";
import styles from "../../styles/componentsStyles/Button.module.scss";
import clsx from "clsx";

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "fill" | "outline" | "link";
  size?: "sm" | "md" | "lg";
  color?: "primary" | "secondary" | "danger" | "success";
  loading?: boolean;
  rounded?: boolean;
}

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  (
    {
      variant = "fill",
      color = "primary",
      size = "md",
      loading = false,
      className,
      children,
      rounded,
      ...props
    },
    ref
  ) => {
    return (
      <button
        ref={ref ?? undefined} // optional ref
        className={clsx(
          styles.button,
          styles[variant],
          styles[size],
          styles[color],
          rounded ? "rounded-md" : "rounded-sm",
          loading && styles.loading,
          className
        )}
        disabled={loading || props.disabled}
        {...props}
      >
        {loading ? "Loading..." : children}
      </button>
    );
  }
);

Button.displayName = "Button";
