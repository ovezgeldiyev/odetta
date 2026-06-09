import { ChangeEventHandler, useState } from "react";
import styles from "./form-field.module.scss";
import classNames from "classnames";
const FormField = ({
  error,
  errorText,
  value,
  type,
  label,
  required,
  placeholder,
  onChange,
  disabled,
  htmlFor,
}: {
  error?: boolean;
  errorText?: string;
  value?: string;
  label?: string;
  required?: string;
  placeholder?: string;
  type?: "text" | "email" | "number" | "name" | "password";
  onChange?: ChangeEventHandler<HTMLInputElement> | undefined;
  disabled?: boolean;
  htmlFor?: string;
}) => {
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
          [styles.error]: error,
          [styles.focused]: focused,
        })}
      >
        <input
          disabled={disabled}
          type={type ? type : "text"}
          id={htmlFor ? htmlFor : ""}
          placeholder={placeholder ? placeholder : ""}
          value={value}
          onChange={onChange}
          onFocus={() => setFocused(true)}
          onBlur={() => setFocused(false)}
        />
        {error && <p className={styles["error"]}>{errorText}</p>}
      </div>
    </div>
  );
};
export { FormField };
