import React from 'react';
import { cn } from '@/lib/utils';

interface RadioButtonProps {
  checked: boolean;
  onCheckedChange: (checked: boolean) => void;
  disabled?: boolean;
  className?: string;
  label?: string;
  name?: string;
  value?: string;
}

export function RadioButton({ 
  checked, 
  onCheckedChange, 
  disabled = false,
  className,
  label,
  name,
  value 
}: RadioButtonProps) {
  return (
    <div className={cn('flex items-center space-x-2', className)}>
      <button
        type="button"
        role="radio"
        aria-checked={checked}
        disabled={disabled}
        onClick={() => !disabled && onCheckedChange(!checked)}
        className={cn(
          'flex h-4 w-4 items-center justify-center rounded-full border-2 transition-colors focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2',
          checked 
            ? 'border-blue-600' 
            : 'border-gray-300',
          disabled && 'opacity-50 cursor-not-allowed',
          !disabled && 'cursor-pointer hover:border-blue-500'
        )}
      >
        {checked && (
          <div className="h-2 w-2 rounded-full bg-blue-600" />
        )}
      </button>
      {label && (
        <label className="text-sm font-medium text-gray-700 cursor-pointer">
          {label}
        </label>
      )}
    </div>
  );
} 