import React from "react";
import { Control, useController } from "react-hook-form";
import clsx from "clsx";

type Props = {
  label?: string;
  name: string;
  placeholder: string;
  control: Control<any>;
  leadingIcon?: React.ReactNode;
  trailingIcon?: React.ReactNode;
  required?: boolean;
  readOnly?: boolean;
  minLength?: number;
  maxLength?: number;
  autoComplete?: string;
};

function InputGroup({
  label,
  name,
  placeholder,
  control,
  leadingIcon,
  trailingIcon,
  required = false,
  minLength,
  maxLength,
  autoComplete,
  readOnly,
  ...rest
}: Props) {
  const {
    field: { onChange, onBlur, value, ref },
    fieldState: { invalid, error },
  } = useController({
    name,
    control,
  });

  return (
    <div>
      {label && (
        <label
          htmlFor={name}
          className="block mb-2 text-sm font-medium text-slate-700 dark:text-white"
        >
          {label}
        </label>
      )}

      <div className="relative">
        {/* Leading Icon */}
        {leadingIcon && (
          <div className="absolute inset-y-0 left-0 flex items-center pl-4 pointer-events-none z-10">
            {leadingIcon}
          </div>
        )}

        <input
          ref={ref}
          id={name}
          value={value ?? ""}
          onChange={onChange}
          onBlur={onBlur}
          placeholder={placeholder}
          minLength={minLength}
          maxLength={maxLength}
          disabled={readOnly}
          autoComplete={autoComplete}
          required={required}
          type="text"
          className={clsx(
            "py-3 px-3 block w-full rounded-lg text-sm border focus:outline-none focus:ring focus:border-blue-500 disabled:opacity-50 disabled:pointer-events-none",
            invalid ? "border-red-500" : "border-gray-200",
            leadingIcon && "pl-11",
            (trailingIcon || invalid) && "pr-11"
          )}
          {...rest}
        />

        {/* Error Icon */}
        {invalid ? (
          <div className="absolute inset-y-0 right-0 flex items-center pr-3 pointer-events-none">
            <svg
              className="size-4 text-red-500"
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={2}
            >
              <circle cx="12" cy="12" r="10" />
              <line x1="12" x2="12" y1="8" y2="12" />
              <line x1="12" x2="12.01" y1="16" y2="16" />
            </svg>
          </div>
        ) : (
          trailingIcon && (
            <div className="absolute inset-y-0 right-0 flex items-center pr-4">
              {trailingIcon}
            </div>
          )
        )}
      </div>

      {error?.message && (
        <p className="mt-2 text-sm text-red-600">{error.message}</p>
      )}
    </div>
  );
}

export default InputGroup;
