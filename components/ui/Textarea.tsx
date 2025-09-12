import React from 'react';

interface TextareaProps extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {
  label?: string;
  required?: boolean;
  error?: boolean;
}

const Textarea: React.FC<TextareaProps> = ({ label, required, id, error, ...props }) => {
  const textareaId = id || (label ? label.replace(/\s+/g, '-').toLowerCase() : undefined);
  
  const errorClasses = error 
    ? 'border-destructive focus:ring-destructive'
    : 'border-input focus:ring-ring';

  return (
    <div className="w-full">
      {label && (
        <label htmlFor={textareaId} className="block text-sm font-medium text-foreground mb-1">
          {label} {required && <span className="text-destructive">*</span>}
        </label>
      )}
      <textarea
        id={textareaId}
        className={`block w-full px-3 py-2 border rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-offset-2 bg-transparent sm:text-sm ${errorClasses}`}
        {...props}
      />
    </div>
  );
};

export default Textarea;