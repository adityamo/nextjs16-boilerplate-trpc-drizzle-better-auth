import React, { useState } from "react";
import { Control, FieldValues, Path, useController } from "react-hook-form";

/*

Example use:

<InputUploadFile
  control={control}
  name="file"
  fileType=".xlsx,.pdf"
  label="Upload File"
  multiple={false}
/>

*/

type Props<T extends FieldValues> = {
  name: Path<T>;
  control: Control<T>;
  fileType?: string;
  label?: string;
  placeholder?: string;
  multiple?: boolean;
  maxSize?: number;
  maxFiles?: number;
  disabled?: boolean;
  className?: string;
};

function InputUploadFile<T extends FieldValues>({
  name,
  control,
  fileType = ".xlsx,.pdf,.doc,.docx,.png,.img",
  label = "Choose File",
  placeholder = "No Files Selected",
  multiple = false,
  maxSize = 10,
  maxFiles = 2,
  disabled = false,
  className = "",
}: Props<T>) {
  const [localError, setLocalError] = useState<string>("");

  const {
    field: { onChange, ref, value: fieldValue },
    fieldState: { error },
  } = useController<T, Path<T>>({
    name,
    control,
  });

  // Explicitly define value as File[]
  const value: File[] = Array.isArray(fieldValue) ? (fieldValue as File[]) : [];

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setLocalError("");

    if (e.target.files && e.target.files.length > 0) {
      const selectedFiles = Array.from(e.target.files);

      // Validate file size
      const invalidFiles = selectedFiles.filter(
        (file) => file.size > maxSize * 1024 * 1024
      );

      if (invalidFiles.length > 0) {
        setLocalError(`File too big. Max ${maxSize}MB per file`);
        e.target.value = "";
        return;
      }

      // Handle single or multiple files
      const newFiles = multiple ? [...value, ...selectedFiles] : selectedFiles;

      // Validate maximum files
      if (newFiles.length > maxFiles) {
        setLocalError(`Maximal only ${maxFiles} file who can be uploaded`);
        e.target.value = "";
        return;
      }

      onChange(newFiles);
    } else {
      onChange([]);
    }

    e.target.value = "";
  };

  const handleRemoveSingle = (index: number) => {
    const filtered = value.filter((_: File, i: number) => i !== index);

    onChange(filtered);
    setLocalError("");
  };

  const getFileDisplay = () => {
    if (value.length === 0) return placeholder;
    if (value.length === 1) return value[0].name;

    return `${value.length} files selected`;
  };

  const formatFileSize = (bytes: number) => {
    if (bytes === 0) return "0 Bytes";

    const k = 1024;
    const sizes = ["Bytes", "KB", "MB", "GB"];
    const i = Math.floor(Math.log(bytes) / Math.log(k));

    return Math.round((bytes / Math.pow(k, i)) * 100) / 100 + " " + sizes[i];
  };

  const errorMessage = error?.message || localError;
  const hasFiles = value.length > 0;

  return (
    <div className={`flex flex-col space-y-2 ${className}`}>
      <div className="flex items-center relative">
        {/* Label */}
        <label
          htmlFor={String(name)}
          className={`
            w-[120px] cursor-pointer px-4 py-3 bg-slate-100 rounded-l-md
            text-sm border-t border-b border-l text-center font-medium
            transition-colors duration-200
            ${disabled ? "opacity-50 cursor-not-allowed" : "hover:bg-slate-200"}
            ${errorMessage ? "border-red-300" : "border-gray-300"}
          `}
        >
          {label}
        </label>

        {/* File input */}
        <input
          ref={ref}
          type="file"
          id={String(name)}
          name={String(name)}
          accept={fileType}
          multiple={multiple}
          onChange={handleFileChange}
          disabled={disabled}
          className="hidden"
        />

        {/* Display selected file(s) */}
        <div
          className={`
            flex-1 flex items-center justify-between px-4 py-3
            rounded-r-md text-sm border-t border-r border-b
            overflow-hidden min-w-0
            ${disabled ? "bg-gray-100 cursor-not-allowed" : "bg-white dark:bg-neutral-900"}
            ${errorMessage ? "border-red-300" : "border-gray-300 dark:border-neutral-700"}
            ${hasFiles ? "text-gray-900 font-medium" : "text-gray-500"}
          `}
        >
          <span className="truncate block">{getFileDisplay()}</span>
        </div>
      </div>

      {/* List of uploaded files */}
      {hasFiles && (
        <div className="text-xs text-gray-600 space-y-1">
          {value.map((file: File, index: number) => (
            <div
              key={index}
              className="flex justify-between items-center bg-gray-50 border border-gray-200 rounded-md px-2 py-1"
            >
              <div className="flex-1 min-w-0">
                <span className="truncate block">{file.name}</span>

                <span className="text-gray-500 text-[11px]">
                  {formatFileSize(file.size)}
                </span>
              </div>

              <button
                type="button"
                onClick={() => handleRemoveSingle(index)}
                disabled={disabled}
                className="ml-2 text-red-500 hover:text-red-700 transition-colors disabled:opacity-50"
              >
                <svg
                  className="w-4 h-4"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M6 18L18 6M6 6l12 12"
                  />
                </svg>
              </button>
            </div>
          ))}
        </div>
      )}

      {/* Error message */}
      {errorMessage && (
        <p className="text-sm text-red-600 flex items-center gap-1">
          <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
            <path
              fillRule="evenodd"
              d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 00-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z"
              clipRule="evenodd"
            />
          </svg>

          {errorMessage}
        </p>
      )}
    </div>
  );
}

export default InputUploadFile;
