import React, { useState, useRef, useEffect } from 'react';
import { ChevronDown, PlusCircle } from 'lucide-react';

interface Option {
  value: string | number;
  label: string;
}

interface SearchableSelectProps {
  options: Option[];
  value?: string | number | null;
  onChange: (value: string | number | null) => void;
  onAddNew?: (query: string) => void;
  placeholder?: string;
  label?: string;
  required?: boolean;
  error?: boolean;
  disabled?: boolean;
}

const SearchableSelect: React.FC<SearchableSelectProps> = ({
  options,
  value,
  onChange,
  onAddNew,
  placeholder = "Select...",
  label,
  required,
  error,
  disabled = false,
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const containerRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const selectedOption = options.find(opt => opt.value === value);
    setSearchTerm(selectedOption?.label || '');
  }, [value, options]);
  
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
        setIsOpen(false);
        const selectedOption = options.find(opt => opt.value === value);
        setSearchTerm(selectedOption?.label || '');
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [value, options]);

  const filteredOptions = options.filter(option =>
    option.label.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleSelect = (option: Option) => {
    onChange(option.value);
    setSearchTerm(option.label);
    setIsOpen(false);
  };
  
  const handleAddNew = () => {
      if (onAddNew) {
          onAddNew(searchTerm);
          setIsOpen(false);
      }
  }

  const errorClasses = error 
    ? 'border-destructive focus:ring-destructive'
    : 'border-input focus:ring-ring';

  const disabledClasses = disabled ? 'bg-muted cursor-not-allowed opacity-70' : 'bg-transparent';

  return (
    <div className="w-full relative" ref={containerRef}>
      {label && (
        <label className="block text-sm font-medium text-foreground mb-1">
          {label} {required && <span className="text-destructive">*</span>}
        </label>
      )}
      <div className="relative">
        <input
          ref={inputRef}
          type="text"
          value={searchTerm}
          onChange={(e) => {
            if (disabled) return;
            setSearchTerm(e.target.value);
            if (!isOpen) setIsOpen(true);
            onChange(null); // Clear selection when typing
          }}
          onFocus={() => { if (!disabled) setIsOpen(true); }}
          placeholder={placeholder}
          disabled={disabled}
          className={`block w-full px-3 py-2 border rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-offset-2 sm:text-sm ${errorClasses} ${disabledClasses}`}
        />
        <ChevronDown size={20} className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
      </div>

      {isOpen && !disabled && (
        <ul className="absolute z-10 w-full bg-popover border border-border rounded-md mt-1 max-h-60 overflow-y-auto shadow-lg">
          {filteredOptions.length > 0 ? (
            filteredOptions.map(option => (
              <li
                key={option.value}
                onClick={() => handleSelect(option)}
                className="px-3 py-2 cursor-pointer hover:bg-accent text-sm text-popover-foreground"
              >
                {option.label}
              </li>
            ))
          ) : (
            <li className="px-3 py-2 text-sm text-muted-foreground">No results found</li>
          )}
          {onAddNew && searchTerm && !filteredOptions.some(o => o.label.toLowerCase() === searchTerm.toLowerCase()) && (
              <li 
                onClick={handleAddNew}
                className="px-3 py-2 cursor-pointer hover:bg-accent text-sm text-primary font-semibold flex items-center"
              >
                <PlusCircle size={16} className="mr-2"/>
                Add "{searchTerm}"
              </li>
          )}
        </ul>
      )}
    </div>
  );
};

export default SearchableSelect;