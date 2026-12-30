import React from "react";

interface DropdownProps {
  id: string;
  value: string;
  onChange: (val: string) => void;
  options: string[];
}

/** Native select: works with labels, keyboards, screen readers and phone pickers. */
export default function Dropdown({ id, value, onChange, options }: DropdownProps) {
  return (
    <select id={id} value={value} onChange={(e) => onChange(e.target.value)} className={fieldClass}>
      {options.map((option) => (
        <option key={option} value={option}>
          {option}
        </option>
      ))}
    </select>
  );
}

export const fieldClass =
  "w-full min-h-12 rounded-xl border border-field bg-white px-4 py-3 text-base text-ink placeholder:text-body";
