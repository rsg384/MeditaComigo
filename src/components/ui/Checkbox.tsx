import React from 'react';
import { Check } from 'lucide-react';
import { cn } from '@/lib/utils';

interface CheckboxProps {
  checked: boolean;
  onCheckedChange: (checked: boolean) => void;
  disabled?: boolean;
  className?: string;
  label?: string;
  id?: string;
}

export function Checkbox({ 
  checked, 
  onCheckedChange, 
  disabled = false,
  className,
  label,
  id 
}: CheckboxProps) {
  return (
    <div className={cn('flex items-center space-x-2', className)}>
      <button
        type="button"
        role="checkbox"
        aria-checked={checked}
        disabled={disabled}
        onClick={() => !disabled && onCheckedChange(!checked)}
        className={cn(
          'flex h-4 w-4 items-center justify-center rounded border-2 transition-colors focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2',
          checked 
            ? 'border-blue-600 bg-blue-600 text-white' 
            : 'border-gray-300 bg-white',
          disabled && 'opacity-50 cursor-not-allowed',
          !disabled && 'cursor-pointer hover:border-blue-500'
        )}
      >
        {checked && <Check className="h-3 w-3" />}
      </button>
      {label && (
        <label 
          htmlFor={id}
          className="text-sm font-medium text-gray-700 cursor-pointer"
        >
          {label}
        </label>
      )}
    </div>
  );
} 