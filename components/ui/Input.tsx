import React from 'react';

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  required?: boolean;
  icon?: React.ReactNode;
  error?: boolean;
}

const Input: React.FC<InputProps> = ({ label, required, id, icon, error, ...props }) => {
  const inputId = id || (label ? label.replace(/\s+/g, '-').toLowerCase() : undefined);
  
  const errorClasses = error 
    ? 'border-destructive focus:ring-destructive'
    : 'border-input focus:ring-ring';

  return (
    <div className="w-full">
      {label && (
        <label htmlFor={inputId} className="block text-sm font-medium text-foreground mb-1">
          {label} {required && <span className="text-destructive">*</span>}
        </label>
      )}
      <div className="relative rounded-md shadow-sm">
        {icon && <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3 text-muted-foreground">{icon}</div>}
        <input
          id={inputId}
          className={`block w-full px-3 py-2 border rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-offset-2 bg-transparent sm:text-sm ${errorClasses} ${icon ? 'pl-10' : ''}`}
          {...props}
        />
      </div>
    </div>
  );
};

export default Input;