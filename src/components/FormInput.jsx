import React from 'react';
import { classNames } from '../utils/helpers';

const FormInput = ({
  label,
  type = 'text',
  error,
  icon: Icon,
  className,
  ...props
}) => {
  return (
    <div className={classNames("w-full", className)}>
      {label && (
        <label className="block mb-2 text-sm font-medium text-slate-900 dark:text-white">
          {label}
        </label>
      )}
      <div className="relative">
        {Icon && (
          <div className="absolute inset-y-0 start-0 flex items-center ps-3.5 pointer-events-none">
            <Icon className="w-4 h-4 text-slate-500 dark:text-slate-400" />
          </div>
        )}
        <input
          type={type}
          className={classNames(
            "bg-slate-50 border text-slate-900 text-sm rounded-lg focus:ring-primary focus:border-primary block w-full p-2.5 dark:bg-slate-700 dark:border-slate-600 dark:placeholder-slate-400 dark:text-white dark:focus:ring-primary dark:focus:border-primary transition-colors duration-200",
            Icon ? "ps-10" : "",
            error ? "border-red-500 focus:ring-red-500 focus:border-red-500" : "border-slate-300"
          )}
          {...props}
        />
      </div>
      {error && (
        <p className="mt-2 text-sm text-red-600 dark:text-red-500">
          {error}
        </p>
      )}
    </div>
  );
};

export default FormInput;
