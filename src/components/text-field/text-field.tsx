import { ChangeEventHandler, useState } from "react";
import styles from "./text-field.module.scss";
import classNames from "classnames";
import { resizeIcon } from "@/constants/SVG";
const TextField = ({
  value,
  row,
  placeholder,
  onChange,
  reTool,
  reResize,
  disabled,
  label,
  htmlFor,
  required,
}: {
  value?: string;
  disabled?: boolean;
  row?: number;
  label?: string;
  placeholder?: string;
  reTool?: boolean;
  reResize?: boolean;
  onChange?: ChangeEventHandler<HTMLTextAreaElement> | undefined;
  htmlFor?: string;
  required?: boolean;
}) => {
  const [more, setMore] = useState(false);
  const [focused, setFocused] = useState(false);
  return (
    <div className={styles["input__outer"]}>
      {label && (
        <label htmlFor={htmlFor ? htmlFor : ""}>
          {label} {required && <span>*</span>}
        </label>
      )}
      <div
        className={classNames(styles["input"], {
          [styles.focused]: focused,
        })}
      >
        <textarea
          name=""
          id={htmlFor ? htmlFor : ""}
          rows={row ? row : more ? 10 : 5}
          placeholder={placeholder ? placeholder : ""}
          value={value}
          onChange={onChange}
          disabled={disabled}
          onFocus={() => setFocused(true)}
          onBlur={() => setFocused(false)}
        ></textarea>
        <span className={styles["resize"]}>{resizeIcon}</span>
      </div>
    </div>
  );
};
export { TextField };
