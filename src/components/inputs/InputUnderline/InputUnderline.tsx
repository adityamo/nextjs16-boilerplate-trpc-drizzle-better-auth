import React from "react";
import { Control, FieldValues, Path, useController } from "react-hook-form";

type Props<T extends FieldValues> = {
  label?: string;
  name: Path<T>;
  placeholder: string;
  control: Control<T>;
  icon?: React.ReactNode;
  mask?: string;
  required?: boolean;
  readOnly?: boolean;
  minLength?: number;
  maxLength?: number;
  autoComplete?: string;
  mandatory?: any;
};

function InputUnderline<T extends FieldValues>({
  label,
  name,
  placeholder,
  control,
  icon,
  required,
  minLength,
  maxLength,
  autoComplete,
  readOnly,
  ...rest
}: Props<T>) {
  const {
    field: { onChange, onBlur, value, ref },
    fieldState: { invalid, error },
  } = useController({
    name,
    control,
  });

  return (
    <div className="space-y-4">
      <div>
        {label && (
          <label className="block text-sm text-slate-700 font-medium mb-2 dark:text-white">
            {label}
          </label>
        )}
        <div className="relative">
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
            type="text"
            className={`peer py-2.5 sm:py-3 pe-0 ${icon ? "ps-8" : "ps-0"} block w-full bg-transparent border-t-transparent border-x-transparent border-b-2 ${invalid ? "border-b-red-500" : "border-b-line-2"} sm:text-sm text-foreground placeholder:text-muted-foreground-1 focus:border-t-transparent focus:border-x-transparent ${invalid ? "focus:border-b-red-500" : "focus:border-b-primary-focus"} focus:ring-0 disabled:opacity-50 disabled:pointer-events-none`}
          />
          {icon ? (
            <div className="absolute inset-y-0 start-0 flex items-center pointer-events-none ps-2 peer-disabled:opacity-50 peer-disabled:pointer-events-none">
              {icon}
            </div>
          ) : (
            ""
          )}
        </div>
        {invalid ? (
          <p
            className="text-sm text-red-600 mt-2"
            id="hs-validation-name-error-helper"
          >
            {error?.message}
          </p>
        ) : (
          ""
        )}
      </div>
    </div>
  );
}

export default InputUnderline;
