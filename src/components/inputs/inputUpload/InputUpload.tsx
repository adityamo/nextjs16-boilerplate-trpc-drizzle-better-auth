import React, { useEffect, useState } from "react";
import { DropzoneOptions, useDropzone } from "react-dropzone";
import { Control, FieldValues, Path, useController } from "react-hook-form";
import { Container, thumb, thumbInner, thumbsContainer } from "./style";
import Image from "next/image";
import { FiUploadCloud } from "react-icons/fi";

type Props<T extends FieldValues> = {
  name: Path<T>;
  control: Control<T>;
  // onErrorCus: boolean;
} & Partial<DropzoneOptions>;

function InputUpload<T extends FieldValues>({
  name,
  control,
  multiple = false,
}: Props<T>) {
  const {
    field: { onChange, ref, value },
    fieldState: { invalid, error },
  } = useController({
    name,
    control,
  });

  const [uploadFiles, setUploadFiles] = useState<
    Array<File & { preview: string }>
  >([]);

  const { getInputProps, getRootProps, isFocused, isDragAccept, isDragReject } =
    useDropzone({
      multiple,
      onDrop: (acceptedFiles: File[]) => {
        const filesWithPreview = acceptedFiles.map((file) =>
          Object.assign(file, {
            preview: URL.createObjectURL(file),
          })
        );

        if (multiple) {
          setUploadFiles((prev) => [...prev, ...filesWithPreview]);
          const existing = Array.isArray(value) ? value : [];
          onChange([...existing, ...acceptedFiles]);
        } else {
          setUploadFiles(filesWithPreview);
          onChange(acceptedFiles[0] ?? null);
        }
      },
      accept: {
        "image/*": [".jpeg", ".jpg", ".png", ".svg", ".webp"],
      },
    });

  const existingPreviews: string[] = React.useMemo(() => {
    if (uploadFiles.length > 0 && !multiple) return [];
    if (typeof value === "string" && value) return [value];
    if (Array.isArray(value)) {
      return (value as unknown[])
        .map((item: unknown) => {
          if (typeof item === "string") return item;
          if (
            item &&
            typeof item === "object" &&
            "url" in item &&
            typeof (item as { url?: unknown }).url === "string"
          ) {
            return (item as { url: string }).url;
          }
          return null;
        })
        .filter((url: string | null): url is string => Boolean(url));
    }
    return [];
  }, [value, uploadFiles.length, multiple]);

  const previewImage = [
    ...existingPreviews.map((url, idx) => (
      <div style={thumb} key={`existing-${idx}`}>
        <div style={thumbInner}>
          <Image src={url} alt="Preview" width={200} height={200} unoptimized />
        </div>
      </div>
    )),
    ...uploadFiles.map((file, key) => (
      <div style={thumb} key={`upload-${key}`}>
        <div style={thumbInner}>
          <Image
            src={file.preview}
            alt="Preview"
            width={200}
            height={200}
            unoptimized // <== penting untuk blob URL
          />
        </div>
      </div>
    )),
  ];

  useEffect(() => {
    // Make sure to revoke the data uris to avoid memory leaks, will run on unmount
    return () =>
      uploadFiles.forEach((file) => URL.revokeObjectURL(file.preview));
  }, [uploadFiles]);

  return (
    <>
      <div className="flex flex-col">
        <Container
          $isInvalid={invalid}
          {...getRootProps({ isFocused, isDragAccept, isDragReject })}
          className=" dark:bg-strokedark"
        >
          {previewImage.length > 0 ? (
            <aside style={thumbsContainer}>{previewImage}</aside>
          ) : (
            // <svg
            //    className="w-10 h-10 mb-3 text-gray-400 dark:text-white"
            //    fill="none"
            //    stroke="currentColor"
            //    viewBox="0 0 24 24"
            //    xmlns="http://www.w3.org/2000/svg"
            // >
            //    <path
            //       strokeLinecap="round"
            //       strokeLinejoin="round"
            //       strokeWidth="2"
            //       d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12"
            //    ></path>
            // </svg>
            <FiUploadCloud className="w-10 h-10 mb-3 text-gray-400 dark:text-white" />
          )}

          <input
            id={name}
            name={name}
            ref={ref}
            {...getInputProps()}
            className=" dark:bg-strokedark"
          />
          <p className="mb-2 text-sm text-gray-500 dark:text-white ">
            <span className="font-semibold">Click to upload</span> or drag and
            drop
          </p>
          <p className="text-xs text-gray-500 dark:text-white">
            SVG, PNG, JPG or GIF (MAX. 800x400px)
          </p>
        </Container>
        {error?.message && (
          <div className="flex w-full justify-center pt-5 content-center">
            <div className="text-xs text-red-500">{error?.message}</div>
          </div>
        )}
      </div>
    </>
  );
}

export default InputUpload;
