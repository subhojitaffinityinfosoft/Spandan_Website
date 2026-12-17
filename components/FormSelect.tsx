"use client";

import dynamic from "next/dynamic";
import { ErrorMessage } from "formik";
import { selectStyles } from "@/data/selectStyles";

const ReactSelect = dynamic(() => import("react-select"), { ssr: false });

type Props = {
  name?: string;
  value?: any;
  onChange?: (val: any) => void;
  options: any[];
  placeholder?: string;
  formik?: boolean;
  isClearable?:boolean;
  disabled?:boolean;
  setFieldValue?: (field: string, value: any) => void;
  getOptionLabel?: (option: any) => string;
  getOptionValue?: (option: any) => string;
};

export default function FormSelect({
  name,
  value,
  onChange,
  options,
  placeholder,
  formik = false,
  setFieldValue,
  isClearable=false,
  getOptionLabel,
  getOptionValue,
  disabled=false
}: Props) {
  return (
    <div>
      <ReactSelect
        options={options}
        value={value}
        onChange={(val: any) => {
          if (formik && name && setFieldValue) {
            setFieldValue(name, val);
            onChange?.(val);

          } else {
            onChange?.(val);
          }
        }}
        isDisabled={disabled}
        isClearable={isClearable}
        getOptionLabel={getOptionLabel}
        getOptionValue={getOptionValue}  
        placeholder={placeholder}
        // styles={selectStyles}
        classNamePrefix="rs"
        menuPortalTarget={typeof window !== "undefined" ? document.body : null}
        menuPosition="fixed"
        menuPlacement="auto"
         styles={{
           ...selectStyles,
          menuPortal: (base) => ({
            ...base,
            zIndex: 99999999,
          }),
          menu: (base) => ({
            ...base,
            zIndex: 99999999,
          }),
        }}
      />

      {formik && name && (
        <ErrorMessage
          name={name}
          component="div"
          className="text-destructive text-xs mt-1"
        />
      )}
    </div>
  );
}