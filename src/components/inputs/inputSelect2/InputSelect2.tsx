import React from "react";
import { Control, FieldValues, Path, useController } from "react-hook-form";
import Select from "react-select";

type Props<T extends FieldValues> = {
  label?: string;
  name: Path<T>;
  placeholder?: string;
  control: Control<T>;
  options: any[];
  readOnly?: boolean;
  isMulti?: boolean;
  maxSelected?: number;
  menuPlacement?: "auto" | "top" | "bottom"; // Tambahan untuk kontrol placement
  required?: boolean;
};

function InputSelect2<T extends FieldValues>({
  label,
  name,
  placeholder,
  control,
  options = [],
  readOnly,
  isMulti,
  maxSelected,
  menuPlacement = "auto",
}: Props<T>) {
  const {
    field: { onChange, onBlur, ref, value },
    fieldState: { invalid, error },
  } = useController({ name, control });

  const optionList = options.map((item: any) => ({
    value: item.code,
    label: item.display,
  }));

  const handleChange = (selected: any) => {
    // if (isMulti) {
    //    onChange(selected ? selected.map((s: any) => s.value) : []);
    // } else {
    //    onChange(selected ? selected.value : "");
    // }
    // };
    if (isMulti) {
      const values = selected ? selected.map((s: any) => s.value) : [];
      if (maxSelected && values.length > maxSelected) {
        return;
      }
      onChange(values);
    } else {
      onChange(selected ? selected.value : "");
    }
  };

  return (
    <div className="space-y-2">
      {label && (
        <label
          htmlFor={name}
          className="block text-sm text-slate-700 font-medium mb-2 dark:text-white"
        >
          {label}
        </label>
      )}

      <Select
        name={name}
        id={name}
        ref={ref}
        onBlur={onBlur}
        isMulti={isMulti}
        options={optionList}
        isDisabled={readOnly}
        placeholder={placeholder}
        value={
          isMulti
            ? optionList.filter((opt) => value?.includes(opt.value))
            : optionList.find((opt) => opt.value === value) || null
        }
        onChange={handleChange}
        // Props untuk modal compatibility
        menuPortalTarget={document.body}
        menuPosition="fixed"
        menuPlacement={menuPlacement}
        menuShouldBlockScroll={false}
        classNamePrefix="react-select"
        styles={{
          control: (base, state) => ({
            ...base,
            minHeight: "44px",
            height: isMulti ? "auto" : "44px",
            borderRadius: "0.5rem",
            borderColor: invalid
              ? "#EF4444"
              : state.isFocused
                ? "#3B82F6"
                : "#E5E7EB",
            boxShadow: state.isFocused ? "0 0 0 1px #3B82F6" : "none",
            backgroundColor: readOnly ? "#F9FAFB" : "#FFFFFF",

            "&:hover": {
              borderColor: state.isFocused
                ? "#3B82F6"
                : invalid
                  ? "#EF4444"
                  : "#D1D5DB",
            },

            fontSize: "0.775rem",
            paddingLeft: "0.55rem",
            paddingRight: "0.55rem",
          }),

          valueContainer: (base) => ({
            ...base,
            padding: isMulti ? "6px 0.5rem" : "0 0.5rem",

            // penting untuk multi select
            flexWrap: isMulti ? "wrap" : "nowrap",
            gap: isMulti ? "4px" : "0",
            overflow: "hidden",
          }),
          placeholder: (base) => ({
            ...base,
            color: "#9CA3AF", // gray-400
          }),
          singleValue: (base) => ({
            ...base,
            color: "#111827", // text-black
          }),
          // Style untuk menu yang di-portal ke body
          menuPortal: (base) => ({
            ...base,
            zIndex: 9999, // Pastikan di atas modal (biasanya modal z-index 1000-1050)
          }),
          menu: (base) => ({
            ...base,
            borderRadius: "0.5rem",
            boxShadow: "0 4px 8px rgba(0, 0, 0, 0.1)",
          }),
          option: (base, state) => ({
            ...base,
            padding: "10px 15px",
            backgroundColor: state.isSelected
              ? "#3B82F6"
              : state.isFocused
                ? "#E5E7EB"
                : "#FFFFFF",
            color: state.isSelected ? "#FFFFFF" : "#374151",
            fontSize: "11px",
            cursor: "pointer",
          }),
          dropdownIndicator: (base) => ({
            ...base,
            paddingRight: "0.75rem",
          }),
          indicatorSeparator: () => ({
            display: "none",
          }),
        }}
        /*
            styles={{
               control: (base, state) => ({
                  ...base,
                  minHeight: "44px",
                  height: "44px",
                  borderRadius: "0.5rem",
                  borderColor: invalid
                     ? "#EF4444" // red-500
                     : state.isFocused
                       ? "#3B82F6" // blue-500
                       : "#E5E7EB", // gray-200
                  boxShadow: state.isFocused ? "0 0 0 1px #3B82F6" : "none",
                  backgroundColor: readOnly ? "#F9FAFB" : "#FFFFFF",
                  "&:hover": {
                     borderColor: state.isFocused ? "#3B82F6" : invalid ? "#EF4444" : "#D1D5DB",
                  },
                  fontSize: "0.775rem",
                  paddingLeft: "0.55rem",
                  paddingRight: "0.55rem",
               }),
               valueContainer: (base) => ({
                  ...base,
                  padding: "0 0.5rem",
               }),
               placeholder: (base) => ({
                  ...base,
                  color: "#9CA3AF", // gray-400
               }),
               singleValue: (base) => ({
                  ...base,
                  color: "#111827", // text-black
               }),
               // Style untuk menu yang di-portal ke body
               menuPortal: (base) => ({
                  ...base,
                  zIndex: 9999, // Pastikan di atas modal (biasanya modal z-index 1000-1050)
               }),
               menu: (base) => ({
                  ...base,
                  borderRadius: "0.5rem",
                  boxShadow: "0 4px 8px rgba(0, 0, 0, 0.1)",
               }),
               option: (base, state) => ({
                  ...base,
                  padding: "10px 15px",
                  backgroundColor: state.isSelected
                     ? "#3B82F6"
                     : state.isFocused
                       ? "#E5E7EB"
                       : "#FFFFFF",
                  color: state.isSelected ? "#FFFFFF" : "#374151",
                  fontSize: "11px",
                  cursor: "pointer",
               }),
               dropdownIndicator: (base) => ({
                  ...base,
                  paddingRight: "0.75rem",
               }),
               indicatorSeparator: () => ({
                  display: "none",
               }),
            }}
            */
      />

      {invalid && <p className="text-sm text-red-600 mt-2">{error?.message}</p>}
    </div>
  );
}

export default InputSelect2;
