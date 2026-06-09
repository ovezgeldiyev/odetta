"use client";
import React from "react";
import { useRouter } from "next/navigation";
import classNames from "classnames";
import styles from "./custom-button.module.scss";
type IButtonProps = {
  onClick?: () => void;
  href?: string;
  title: string;
  size?: string;
  ariaLabel?: string;
  styleType: string;
};

const CustomButton = ({
  onClick,
  href,
  title,
  size,
  ariaLabel,
  styleType,
}: IButtonProps) => {
  const router = useRouter();
  const handleRoute = () => {
    if (href) {
      router.push(href);
    }
  };
  return (
    <button
      type="button"
      className={classNames(styles["button"], {
        [styles.primary]: styleType === "primary",
        [styles.sm]: size === "sm",
      })}
      onClick={() => {
        if (href) {
          handleRoute();
          onClick && onClick();
        } else {
          onClick && onClick();
        }
      }}
      aria-label={ariaLabel ? ariaLabel : "Button"}
    >
      <span>{title}</span>
    </button>
  );
};

export { CustomButton };
