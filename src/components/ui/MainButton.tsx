'use client'; // Only if this button will have client-side interactivity in Next 13+ app router

import React, { ButtonHTMLAttributes } from 'react';

interface MainButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  text?: string;
  className?: string;
}

export const MainButton: React.FC<MainButtonProps> = ({ text = "", className = "", ...others }) => {
  return (
    <button
      type="button"
      {...others}
      className={`${className} transition-all w-fit duration-300 ease-in-out rounded-full disabled:cursor-not-allowed text-sm disabled:bg-gray-300 disabled:text-gray-500 py-2 px-8 bg-[#EB8207] text-white`}
    >
      {text}
    </button>
  );
};
