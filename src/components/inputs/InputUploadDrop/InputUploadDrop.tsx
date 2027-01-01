/* eslint-disable @next/next/no-img-element */
"use client";
// Example
{
  /* <InputUploadDrop
   name="document_file"
   control={control}
   label="Upload Document"
   accept={[
      "image/png",
      "image/jpeg",
      "image/jpg",
      "application/pdf", // 
   ]}
   maxSize: {5 * 1024 * 1024}
/>; */
}

import React, { useState } from "react";
import Dropzone from "react-dropzone";
import { Controller } from "react-hook-form";
import { FiTrash2 } from "react-icons/fi";

interface InputUploadDropProps {
  name: string;
  control: any;
  defaultFile?: string; // URL file saat edit
  label?: string;
  multiple?: boolean;
  fileType?: string[];
  maxSize?: number;
}

const InputUploadDrop: React.FC<InputUploadDropProps> = ({
  name,
  control,
  defaultFile,
  label,
  multiple = false,
  fileType = [
    "image/png",
    "image/jpeg",
    "image/jpg",
    "image/svg+xml",
    "application/pdf",
  ],
  maxSize = 5 * 1024 * 1024,
}) => {
  const [error, setError] = useState("");

  return (
    <Controller
      name={name}
      control={control}
      defaultValue={defaultFile || null}
      render={({ field }) => (
        <div className="space-y-2">
          {label && (
            <label className="block text-sm font-medium">{label}</label>
          )}

          <Dropzone
            multiple={multiple}
            maxSize={maxSize}
            accept={fileType.reduce(
              (acc, type) => {
                acc[type] = [];
                return acc;
              },
              {} as Record<string, string[]>
            )}
            onDrop={(acceptedFiles) => {
              setError("");
              field.onChange(
                multiple ? acceptedFiles : (acceptedFiles[0] ?? null)
              );
            }}
            onDropRejected={(fileRejections) => {
              const rejection = fileRejections[0];

              if (rejection?.errors[0]?.code === "file-too-large") {
                setError(
                  `File is to large. Max. Size ${maxSize / 1024 / 1024} MB.`
                );
              } else {
                setError("File is not supported with input request");
              }
            }}
          >
            {({ getRootProps, getInputProps }) => (
              <div
                {...getRootProps()}
                className="border-2 border-dashed p-4 rounded-md cursor-pointer text-center relative"
              >
                <input {...getInputProps()} />
                {/* === Jika ada file yang diupload === */}

                {field.value &&
                  (Array.isArray(field.value) && field.value.length > 0 ? (
                    <div className="relative">
                      <img
                        src={URL.createObjectURL(field.value[0])}
                        alt="Preview"
                        className="max-h-40 mx-auto rounded-md"
                      />
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation(); // biar tidak trigger dropzone
                          field.onChange(null);
                        }}
                        className="absolute top-2 right-2 bg-gray-500 text-white p-1 rounded-full hover:bg-red-600"
                      >
                        <FiTrash2 className="w-4 h-4" />
                      </button>
                    </div>
                  ) : field.value instanceof File ? (
                    <div className="relative">
                      <img
                        src={URL.createObjectURL(field.value)}
                        alt="Preview"
                        className="max-h-40 mx-auto rounded-md"
                      />
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          field.onChange(null);
                        }}
                        className="absolute top-2 right-2 bg-gray-500 text-white p-1 rounded-full hover:bg-red-600"
                      >
                        <FiTrash2 className="w-4 h-4" />
                      </button>
                    </div>
                  ) : typeof field.value === "string" && field.value !== "" ? (
                    <div className="relative">
                      <p className="text-sm text-gray-500 mb-2">
                        Your previous upload:
                      </p>
                      <img
                        src={field.value}
                        alt="Preview"
                        className="max-h-40 mx-auto rounded-md"
                      />
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          field.onChange(null);
                        }}
                        className="absolute top-2 right-2 bg-red-500 text-white p-1 rounded-full hover:bg-red-600"
                      >
                        <FiTrash2 className="w-4 h-4" />
                      </button>
                    </div>
                  ) : null)}
                {/* === Empty State === */}
                {(!field.value ||
                  (Array.isArray(field.value) && field.value.length === 0)) && (
                  <>
                    <div className="flex w-full justify-center">
                      <svg
                        className="w-10 h-10 mb-3 text-gray-400"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                        xmlns="http://www.w3.org/2000/svg"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth="2"
                          d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12"
                        ></path>
                      </svg>
                    </div>
                    <p className="mb-2 text-sm text-gray-500 dark:text-gray-400">
                      <span className="font-semibold">Click to upload</span> or
                      drag and drop
                    </p>
                    <p className="text-xs text-gray-500 dark:text-gray-400">
                      SVG, PNG, JPG (MAX. 800x400px)
                    </p>
                  </>
                )}
              </div>
            )}
          </Dropzone>
          {error && <p className="text-xs text-danger">{error}</p>}
        </div>
      )}
    />
  );
};

export default InputUploadDrop;
