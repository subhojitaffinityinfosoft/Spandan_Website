"use client";

import { Field, ErrorMessage } from "formik";

type Props = {
  name?: string;
  value?: string;
  onChange?: (e: any) => void;
  placeholder?: string;
  formik?: boolean;
  disabled?: boolean;
};

export default function FormInput({
  name,
  value,
  onChange,
  placeholder,
  formik = false,
  disabled = false
}: Props) {
  const baseClass =
    "w-full px-4 py-2.5 rounded-lg bg-background border border-transparent focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none text-sm";

  if (formik && name) {
    return (
      <div>
        <Field name={name} placeholder={placeholder} className={baseClass}
          disabled={disabled}
        />
        <ErrorMessage
          name={name}
          component="div"
          className="text-destructive text-xs mt-1"
        />
      </div>
    );
  }

  return (
    <input disabled={disabled}
      value={value}
      onChange={onChange}
      placeholder={placeholder}
      className={baseClass}
    />
  );
}