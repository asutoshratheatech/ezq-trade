import React, { useEffect } from 'react';
import { X, ArrowLeft } from 'lucide-react';

interface ModalProps {
  isOpen: boolean;
  onClose: () => void;
  title: string;
  children: React.ReactNode;
  footer?: React.ReactNode;
  size?: 'sm' | 'md' | 'lg' | 'xl' | '2xl' | '3xl';
  level?: number;
  onBack?: () => void;
}

const Modal: React.FC<ModalProps> = ({ isOpen, onClose, title, children, footer, size = 'lg', level = 1, onBack }) => {
  useEffect(() => {
    const handleEsc = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', handleEsc);
    return () => document.removeEventListener('keydown', handleEsc);
  }, [onClose]);

  if (!isOpen) return null;

  const sizeClasses = {
    sm: 'max-w-sm',
    md: 'max-w-md',
    lg: 'max-w-lg',
    xl: 'max-w-2xl',
    '2xl': 'max-w-4xl',
    '3xl': 'max-w-5xl',
  };

  const zIndex = 40 + level * 10;

  return (
    <div
      className={`fixed inset-0 bg-black bg-opacity-60 backdrop-blur-sm flex justify-center items-start sm:items-center p-4 overflow-y-auto`}
      style={{ zIndex }}
      onClick={onClose}
      aria-modal="true"
      role="dialog"
    >
      <div
        className={`bg-card text-card-foreground rounded-lg shadow-2xl w-full ${sizeClasses[size]} flex flex-col max-h-[95vh] transform transition-transform duration-300 scale-100 my-auto`}
        onClick={(e) => e.stopPropagation()}
      >
        <header className="flex items-center justify-between p-4 border-b border-border rounded-t-lg sticky top-0 bg-card z-10">
          <div className="flex items-center">
            {onBack && (
              <button onClick={onBack} className="p-1 rounded-full text-muted-foreground hover:bg-accent hover:text-foreground mr-3" aria-label="Go back">
                <ArrowLeft size={20} />
              </button>
            )}
            <h2 className="text-lg font-semibold text-foreground">{title}</h2>
          </div>
          <button onClick={onClose} className="p-1 rounded-full text-muted-foreground hover:bg-accent hover:text-foreground" aria-label="Close">
            <X size={20} />
          </button>
        </header>
        <main className="p-6 overflow-y-auto flex-grow relative overflow-x-hidden">
          {children}
        </main>
        {footer && (
          <footer className="flex justify-end items-center p-4 border-t border-border rounded-b-lg space-x-3 sticky bottom-0 bg-card">
            {footer}
          </footer>
        )}
      </div>
    </div>
  );
};

export default Modal;