import React from 'react';
import { cn } from '@/lib/utils';

interface SliderProps {
  value: number;
  onValueChange: (value: number) => void;
  min?: number;
  max?: number;
  step?: number;
  disabled?: boolean;
  className?: string;
  label?: string;
  showValue?: boolean;
}

export function Slider({ 
  value, 
  onValueChange, 
  min = 0,
  max = 100,
  step = 1,
  disabled = false,
  className,
  label,
  showValue = false
}: SliderProps) {
  const percentage = ((value - min) / (max - min)) * 100;

  return (
    <div className={cn('w-full', className)}>
      {label && (
        <div className="flex justify-between items-center mb-2">
          <label className="text-sm font-medium text-gray-700">
            {label}
          </label>
          {showValue && (
            <span className="text-sm text-gray-500">
              {value}
            </span>
          )}
        </div>
      )}
      
      <div className="relative">
        <div className="h-2 bg-gray-200 rounded-full">
          <div
            className="h-full bg-blue-600 rounded-full transition-all duration-200"
            style={{ width: `${percentage}%` }}
          />
        </div>
        
        <input
          type="range"
          min={min}
          max={max}
          step={step}
          value={value}
          onChange={(e) => onValueChange(Number(e.target.value))}
          disabled={disabled}
          className={cn(
            'absolute top-0 left-0 w-full h-2 opacity-0 cursor-pointer',
            disabled && 'cursor-not-allowed'
          )}
        />
        
        <div
          className={cn(
            'absolute top-1/2 w-4 h-4 bg-blue-600 rounded-full border-2 border-white shadow transform -translate-y-1/2 -translate-x-1/2',
            disabled && 'opacity-50'
          )}
          style={{ left: `${percentage}%` }}
        />
      </div>
    </div>
  );
} 