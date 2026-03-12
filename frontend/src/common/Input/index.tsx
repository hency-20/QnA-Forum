import React from "react";
import clsx from "clsx";
import type { InputHTMLAttributes } from "react";
import type {
  FieldError,
  FieldValues,
  Path,
  UseFormRegister,
} from "react-hook-form";

export interface InputProps<TFormValues extends FieldValues>
  extends InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  name: Path<TFormValues>;
  register: UseFormRegister<TFormValues>;
  error?: FieldError;
  placeholder?: string;
  icon?: string;
  onIconClick?: () => void;
  iconClassName?: string;
}

const Input = <TFormValues extends FieldValues>({
  label,
  name,
  register,
  error,
  className,
  onIconClick,
  icon,
  iconClassName,
  ...props
}: InputProps<TFormValues>) => {
  return (
    <div className="mb-4">
      {label && (
        <label
          htmlFor={name}
          className="block mb-1 font-medium text-sm text-gray-700"
        >
          {label}
        </label>
      )}

      <div className="relative">
        <input
          id={name}
          {...register(name)}
          {...props}
          className={clsx(
            "bg-gray-100 border text-sm rounded-lg block w-full p-2.5 pr-10",
            error
              ? "border-red-500 text-red-600"
              : "border-gray-300 text-gray-900",
            className
          )}
        />

        {icon && (
          <img
            className={clsx(
              "absolute right-3 top-1/2 transform -translate-y-1/2 w-5 h-5",
              iconClassName
            )}
            onClick={onIconClick}
            src={icon}
            alt="icon"
          />
        )}
      </div>

      {error && <p className="mt-1 text-sm text-red-500">{error.message}</p>}
    </div>
  );
};

export default Input;
