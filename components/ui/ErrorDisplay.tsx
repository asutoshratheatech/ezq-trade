import React from 'react';
import { AlertTriangle } from 'lucide-react';

interface ErrorDisplayProps {
  message: string;
}

const ErrorDisplay: React.FC<ErrorDisplayProps> = ({ message }) => {
  return (
    <div className="bg-destructive-soft border border-destructive/50 text-destructive p-4 rounded-md flex items-center">
      <AlertTriangle className="h-5 w-5 mr-3" />
      <div>
        <p className="font-semibold">An Error Occurred</p>
        <p className="text-sm">{message}</p>
      </div>
    </div>
  );
};

export default ErrorDisplay;
