import React from 'react';
import { Clock } from 'lucide-react';
import { cn } from '@/lib/utils';

interface TimePickerProps {
  value: string;
  onValueChange: (value: string) => void;
  disabled?: boolean;
  className?: string;
  showLabel?: boolean;
  label?: string;
  step?: number;
  placeholder?: string;
}

export function TimePicker({ 
  value, 
  onValueChange, 
  disabled = false,
  className,
  showLabel = false,
  label = 'Hora',
  step = 900, // 15 minutes in seconds
  placeholder = 'Selecione uma hora'
}: TimePickerProps) {
  return (
    <div className={cn('space-y-2', className)}>
      {showLabel && (
        <label className="text-sm font-medium text-gray-700">
          {label}
        </label>
      )}
      
      <div className="relative">
        <input
          type="time"
          value={value}
          onChange={(e) => onValueChange(e.target.value)}
          disabled={disabled}
          step={step}
          placeholder={placeholder}
          className={cn(
            'w-full px-3 py-2 pl-10 border border-gray-300 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500',
            disabled && 'opacity-50 cursor-not-allowed'
          )}
        />
        
        <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
          <Clock className="h-5 w-5 text-gray-400" />
        </div>
      </div>
    </div>
  );
} 