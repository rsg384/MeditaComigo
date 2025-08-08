import React from 'react';
import { Minus, Plus } from 'lucide-react';
import { cn } from '@/lib/utils';

interface CounterProps {
  value: number;
  onValueChange: (value: number) => void;
  min?: number;
  max?: number;
  step?: number;
  disabled?: boolean;
  size?: 'sm' | 'md' | 'lg';
  className?: string;
  showLabel?: boolean;
  label?: string;
}

const sizeClasses = {
  sm: 'w-8 h-8 text-sm',
  md: 'w-10 h-10 text-base',
  lg: 'w-12 h-12 text-lg',
};

export function Counter({ 
  value, 
  onValueChange, 
  min = 0,
  max = 999,
  step = 1,
  disabled = false,
  size = 'md',
  className,
  showLabel = false,
  label = 'Quantidade'
}: CounterProps) {
  const handleIncrement = () => {
    if (!disabled && value < max) {
      onValueChange(value + step);
    }
  };

  const handleDecrement = () => {
    if (!disabled && value > min) {
      onValueChange(value - step);
    }
  };

  return (
    <div className={cn('flex items-center space-x-2', className)}>
      {showLabel && (
        <label className="text-sm font-medium text-gray-700">
          {label}
        </label>
      )}
      
      <div className="flex items-center border border-gray-300 rounded-md">
        <button
          type="button"
          onClick={handleDecrement}
          disabled={disabled || value <= min}
          className={cn(
            'flex items-center justify-center border-r border-gray-300 hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed',
            sizeClasses[size]
          )}
        >
          <Minus className="w-4 h-4" />
        </button>
        
        <input
          type="number"
          value={value}
          onChange={(e) => {
            const newValue = parseInt(e.target.value) || min;
            if (newValue >= min && newValue <= max) {
              onValueChange(newValue);
            }
          }}
          min={min}
          max={max}
          step={step}
          disabled={disabled}
          className={cn(
            'text-center border-none focus:outline-none focus:ring-0',
            sizeClasses[size]
          )}
        />
        
        <button
          type="button"
          onClick={handleIncrement}
          disabled={disabled || value >= max}
          className={cn(
            'flex items-center justify-center border-l border-gray-300 hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed',
            sizeClasses[size]
          )}
        >
          <Plus className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
} 