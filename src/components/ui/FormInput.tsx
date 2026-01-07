"use client";

import { ChevronDownIcon, DownloadIcon, IconWrapper } from "@/data/Icons";
import React, { useState } from "react";

// ---------- TYPES ----------
interface LabelProps {
  exist?: boolean;
  id?: string;
  text?: string;
  className?: string;
}

interface IconProps {
  exist?: boolean;
  action?: () => void;
  element?: React.ElementType;
}

interface FloatElementProps {
  exist?: boolean;
  position?: "left" | "right" | "l" | "r";
  children?: React.ReactNode;
  className?: string;
}

interface FormControlProps extends React.InputHTMLAttributes<HTMLInputElement> {
  type?: string;
  label?: LabelProps;
  className?: string;
  icon?: IconProps;
  floatEle?: FloatElementProps;
}

interface RadioInputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  className?: string;
}

interface SwitchInputProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  className?: string;
  isOn: boolean;
}

interface CheckBoxProps extends React.InputHTMLAttributes<HTMLInputElement> {
  className?: string;
}

interface FileUploadProps {
  id: string;
  label: string;
}

interface SelectBoxProps {
  label: string;
  placeholder: string;
  options: string[];
}

// ------- Components -------
export const FormControl: React.FC<FormControlProps> = ({
  type = "text",
  label = {},
  className = "",
  icon = {},
  floatEle,
  ...others
}) => {
  const floatPos = floatEle?.position?.toLowerCase?.();

  return (
    <div className="relative">
      {label?.exist && (
        <label
          htmlFor={label.id ?? ""}
          className={`${label.className ?? ""} text-[.94rem]`}
        >
          {label.text ?? ""}
        </label>
      )}
      <div className="relative mt-1">
        <input
          type={type}
          {...others}
          id={label.id ?? ""}
          className={`${className} ${
            floatEle?.exist &&
            (floatPos === "right" || floatPos === "r" ? "pr-28" : "pl-10")
          } ${icon?.exist ? "pr-12" : ""} placeholder:text-sm text-base px-3.5 py-4 min-h-[3.2rem] transition-all duration-300 ease-in-out border rounded-lg w-full`}
        />
        {icon?.exist && icon.element && (
          <button
            onClick={icon.action}
            type="button"
            className="flex items-center justify-center absolute right-2.5 top-1/2 -translate-y-1/2 p-2 transition-all hover:bg-slate-200 bg-transparent rounded-full text-slate-500"
          >
            <IconWrapper className="pointer-events-none">
              {React.createElement(icon.element, { className: "w-5 h-5" })}
            </IconWrapper>
          </button>
        )}
        {floatEle?.exist && (
          <div
            className={`absolute top-1/2 -translate-y-1/2 flex items-center justify-center text-slate-500 ${
              floatPos === "right" || floatPos === "r" ? "right-3" : "left-3"
            } text-sm ${floatEle.className || ""}`}
          >
            {floatEle.children}
          </div>
        )}
      </div>
    </div>
  );
};

export const RadioInput: React.FC<RadioInputProps> = ({
  className = "",
  ...others
}) => (
  <input
    type="radio"
    className={`${className} accent-main w-4 h-4 border cursor-pointer transition ease-in-out duration-300 focus:!shadow-none`}
    {...others}
  />
);

export const SwitchInput: React.FC<SwitchInputProps> = ({
  className = "",
  isOn,
  ...others
}) => (
  <button
    type="button"
    {...others}
    className={`relative disabled:cursor-not-allowed disabled:opacity-60 inline-flex items-center h-[20px] rounded-full w-[40px] cursor-pointer transition-all ${
      isOn ? "bg-green-600" : "bg-gray-300"
    } ${className}`}
  >
    <span
      className={`transform transition-transform inline-block translate-y-[-0.25px] w-[16px] h-[16px] bg-white rounded-full shadow-md ${
        isOn ? "translate-x-[22px]" : "translate-x-[2px]"
      }`}
    />
  </button>
);

export const CheckBox: React.FC<CheckBoxProps> = ({
  className = "",
  ...others
}) => (
  <input
    type="checkbox"
    className={`${className} border-2 border-solid border-stone-400 checked:accent-green-700 transition-all duration-300 ease-in-out cursor-pointer rounded-md overflow-hidden w-[1.15rem] h-[1.15rem]`}
    {...others}
  />
);

export const FileUpload: React.FC<FileUploadProps> = ({ id, label }) => (
  <label htmlFor={id} className="block w-full cursor-pointer">
    <div className="bg-[#F8F9FD] border-2 border-dashed border-gray-300 rounded-lg p-3 hover:bg-[#eff1f7] transition-colors">
      <div className="flex items-center space-x-3">
        <IconWrapper>
          <DownloadIcon className="w-5 h-5 text-gray-700" />
        </IconWrapper>
        <span className="text-base text-gray-700">{label}</span>
      </div>
    </div>
    <input type="file" id={id} className="hidden" />
  </label>
);

export const SelectBox: React.FC<SelectBoxProps> = ({
  label,
  placeholder,
  options,
}) => {
  const [selectedOption, setSelectedOption] = useState<string>(placeholder);
  const [isOpen, setIsOpen] = useState<boolean>(false);

  const handleSelect = (option: string) => {
    setSelectedOption(option);
    setIsOpen(false);
  };

  return (
    <div className="w-full">
      <label className="block text-[.94rem] font-normal text-gray-900 mb-1.5">
        {label}
      </label>
      <div className="relative">
        <div
          className="flex items-center justify-between w-full px-3.5 py-4 min-h-[3rem] border text-left rounded-lg cursor-pointer"
          onClick={() => setIsOpen((prev) => !prev)}
        >
          <span className="block truncate text-gray-400 text-base">
            {selectedOption}
          </span>
          <IconWrapper>
            <ChevronDownIcon className="w-5 h-5 text-gray-400" />
          </IconWrapper>
        </div>

        {isOpen && (
          <div className="absolute w-full mt-1 bg-white border border-gray-300 rounded-lg shadow-lg z-10">
            {options.map((option) => (
              <div
                key={option}
                onClick={() => handleSelect(option)}
                className="px-3 py-2 hover:bg-[#eff1f7] text-[.94rem] cursor-pointer"
              >
                {option}
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};
