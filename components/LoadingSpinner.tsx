
import React from 'react';

interface LoadingSpinnerProps {
  size?: number;
}

export const LoadingSpinner: React.FC<LoadingSpinnerProps> = ({ size = 5 }) => {
  const sizeClasses = `h-${size} w-${size}`;
  return (
    <div
      className={`animate-spin rounded-full ${sizeClasses} border-t-2 border-b-2 border-sky-400`}
    ></div>
  );
};
