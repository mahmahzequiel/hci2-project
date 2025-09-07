import React from 'react';

interface CheckboxProps extends React.InputHTMLAttributes<HTMLInputElement> {
  className?: string;
}

export const Checkbox: React.FC<CheckboxProps> = ({ className = '', ...props }) => {
  return (
    <input
      type="checkbox"
      className={`h-4 w-4 text-purple-600 focus:ring-purple-500 border-gray-300 rounded ${className}`}
      {...props}
    />
  );
};
