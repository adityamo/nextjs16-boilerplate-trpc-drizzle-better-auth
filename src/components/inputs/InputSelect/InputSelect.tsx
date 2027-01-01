import React from "react";
import { Control, FieldValues, Path, useController } from "react-hook-form";

type Props<T extends FieldValues> = {
  label?: string;
  name: Path<T>;
  placeholder?: string;
  control: Control<T>;
  options: any[];
  readOnly?: boolean;
};

function InputSelect<T extends FieldValues>({
  label,
  name,
  placeholder,
  control,
  options = [],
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

  const handleChange = (event: React.ChangeEvent<HTMLSelectElement>) => {
    const value = event.target.value;
    const targetClass = event.target.classList;
    targetClass.remove("text-gray-400");
    onChange(value);
  };

  return (
    <div className="space-y-4">
      <div>
        {label && (
          <label className="block text-sm text-slate-700 font-medium mb-2 dark:text-white">
            {label}
          </label>
        )}
        <div className="relative">
          <select
            id={name}
            name={name}
            onChange={handleChange}
            value={value}
            ref={ref}
            onBlur={onBlur}
            className={`py-3 px-3 pe-9 block  ${readOnly ? "bg-gray-50" : "bg-white"} ${value ? "text-black" : "text-gray-400"} w-full ${invalid ? "border-red-500" : "border-gray-200"} rounded-lg text-sm border focus:border-blue-500 focus:ring-blue-500 disabled:opacity-50 disabled:pointer-events-none dark:bg-neutral-900 dark:border-neutral-700 dark:text-neutral-400 dark:placeholder-neutral-500 dark:focus:ring-neutral-600`}
            disabled={readOnly}
          >
            <option disabled={true} value={""} className="font-sans">
              {placeholder}
            </option>
            {options.map((val: any, key: any) => (
              <option
                key={key}
                value={val.code}
                className="text-black font-sans"
              >
                {val.display}
              </option>
            ))}
          </select>
          {invalid ? (
            <div className="absolute inset-y-0 end-0 flex items-center pointer-events-none pe-3">
              <svg
                className="flex-shrink-0 size-4 text-red-500"
                xmlns="http://www.w3.org/2000/svg"
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <circle cx="12" cy="12" r="10"></circle>
                <line x1="12" x2="12" y1="8" y2="12"></line>
                <line x1="12" x2="12.01" y1="16" y2="16"></line>
              </svg>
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

export default InputSelect;
